import { firstTouchFields, lifetime, savedArrival } from './first-touch.mjs'

const portfolio = 'https://www.florian.bruniaux.com'
const guide = 'https://cc.bruniaux.com'
export const cowork = 'https://cowork.bruniaux.com'
const network = new Set([portfolio, guide, cowork])
const peers = (from, to) => from !== to && network.has(from) && network.has(to)

// The head script has already restored the original fragment. This is a
// candidate only. Neither permission nor an identifier travels between sites.
/** @param {{location:{origin:string}, document:{referrer:string}, __resourceArrival?:string}} view */
export function readTransfer(view = window, now = Date.now()) {
  const raw = view.__resourceArrival
  delete view.__resourceArrival
  if (typeof raw !== 'string' || !network.has(view.location.origin)) return
  const match = /^(utm:[a-z-]+|ref:[a-z-]+)\.(\d{10})\.(\d{10})$/.exec(raw)
  if (!match || !firstTouchFields(match[1]).firstTouch) return
  const at = Number(match[2]) * 1000
  const clicked = Number(match[3]) * 1000
  if (at > clicked || now < clicked || now - clicked >= 60000 || now - at >= lifetime) return
  try {
    const from = new URL(view.document.referrer)
    if (from.username || from.password || !peers(from.origin, view.location.origin)) return
  } catch { return }
  return { token: match[1], at }
}

export function linkForTransfer(origin, href, item, now = Date.now()) {
  if (!item || !firstTouchFields(item.token).firstTouch || !Number.isSafeInteger(item.at)
    || item.at > now || now - item.at >= lifetime) return
  let url
  try { url = new URL(href) } catch { return }
  if (!peers(origin, url.origin) || url.username || url.password || url.protocol !== 'https:'
    || !url.pathname.endsWith('/') || /^\/(?:api|_astro|_vercel|reports)(?:\/|$)/i.test(url.pathname)
    || url.hash.startsWith('#_arrival=')) return
  const start = Math.floor(item.at / 1000)
  const clicked = Math.floor(now / 1000)
  if (now - start * 1000 >= lifetime) return
  url.hash = '_arrival=' + item.token + '.' + start + '.' + clicked + '&' + url.hash.slice(1)
  return url.href
}

// Decorate only the actual navigation. Keep copied links, prefetch, analytics
// and all unrelated origins untouched. Never send a path as the referrer.
export function enableTransfers(allowed) {
  function activate(event) {
    if (!event.isTrusted || event.defaultPrevented || event.altKey
        || event.button !== (event.type === 'auxclick' ? 1 : 0)) return
    const link = event.target instanceof Element && event.target.closest('a[href]')
    if (!link || link.hasAttribute('download') || link.hasAttribute('ping')
        || !peers(location.origin, link.origin) || !allowed(link.origin)) return
    const target = linkForTransfer(location.origin, link.href, savedArrival())
    if (!target) return
    const attrs = ['href','rel','referrerpolicy'].map(name => [name, link.getAttribute(name)])
    link.relList.add('noopener')
    link.relList.remove('noreferrer')
    link.referrerPolicy = 'origin'
    link.href = target
    setTimeout(() => {
      for (const [name,value] of attrs) {
        if (value === null) link.removeAttribute(name)
        else link.setAttribute(name, value)
      }
    }, 0)
  }
  window.addEventListener('click', activate)
  window.addEventListener('auxclick', activate)
}
