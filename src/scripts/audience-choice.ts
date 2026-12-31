import { analyticsReferrer } from './analytics-referrer.mjs'
import { blockPendingMeasurements } from './audience-withdrawal.ts'

// Local to this guide. Permission to transfer an arrival is never permission to measure.
const settingsKey = 'cc:audience:v1'
const lifetime = 180 * 24 * 60 * 60 * 1000
const gaId = 'G-WH1C8CM79E'
const disableKey = `ga-disable-${gaId}` as const
const origin = 'https://cc.bruniaux.com'
type Decision = { choice: 'accepted' | 'declined'; at: number }
type AudienceWindow = Window & {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
  [key: `ga-disable-${string}`]: boolean
}
const instances = new WeakMap<Document, () => boolean>()

export function initAudienceChoice(doc: Document & { prerendering?: boolean } = document): () => boolean {
  const prior = instances.get(doc)
  if (prior) return prior
  const view = doc.defaultView as AudienceWindow | null
  if (!view || view.location.origin !== origin) return () => false
  const win = view
  const fr = doc.documentElement.lang.startsWith('fr')
  let pending: Decision | undefined
  let restoreTransport: (() => void) | undefined
  let active = false
  let loaded = false
  let managing = false
  let timer: number | undefined
  const root = doc.createElement('aside')
  root.className = 'cc-audience'
  const options = doc.createElement('div')
  options.className = 'cc-audience-options'
  options.id = 'cc-audience-options'
  options.setAttribute('role', 'group')
  options.setAttribute('aria-label', fr ? 'Confidentialité' : 'Privacy choices')
  function button(text: string) {
    const el = doc.createElement('button')
    el.type = 'button'
    el.className = 'btn btn-secondary'
    el.textContent = text
    return el
  }
  const settings = button('')
  settings.className = 'btn btn-quiet'
  settings.setAttribute('aria-controls', options.id)
  const description = doc.createElement('span')
  description.textContent = fr
    ? 'Autoriser Google Analytics à mesurer les visites, leur provenance et les interactions sur ce guide avec des cookies ? Votre choix vaut 180 jours. Vous pouvez le modifier en pied de page.'
    : 'Allow Google Analytics cookies to measure visits, traffic sources and interactions on this guide? Your choice lasts 180 days. You can change it in the footer.'
  const decline = button(fr ? 'Refuser' : 'Decline')
  const accept = button(fr ? 'Autoriser' : 'Allow')
  options.append(description, decline, accept)
  root.append(settings, options)
  ;(doc.querySelector('footer.site-footer-band') ?? doc.body).append(root)

  function read(): Decision | undefined {
    try {
      const item = pending ?? JSON.parse(win.localStorage.getItem(settingsKey) ?? 'null')
      if (item && ['accepted','declined'].includes(item.choice) && Number.isSafeInteger(item.at)
          && Date.now() >= item.at && Date.now() - item.at < lifetime) return item
    } catch { /* Missing or malformed preferences grant nothing. */ }
  }

  const allowed = () => active && !doc.prerendering && read()?.choice === 'accepted'
  function send(..._args: unknown[]) {
    if (!allowed()) return
    try { win.dataLayer?.push(arguments) }
    catch { /* A blocked tag cannot interrupt navigation. */ }
  }
  function start() {
    win.gtag = send
    if (!loaded) {
      win.dataLayer ??= []
      send('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      })
      send('js', new Date())
      send('config', gaId, {
        send_page_view: false, page_location: origin + win.location.pathname, page_referrer: analyticsReferrer(doc.referrer, origin),
        allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_domain: 'none', cookie_prefix: 'cc_guide', cookie_expires: lifetime / 1000, cookie_update: false,
      })
      const script = doc.createElement('script')
      script.async = true
      script.referrerPolicy = 'no-referrer'
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + gaId
      doc.head.append(script)
      loaded = true
    }
    send('event', 'page_view', {})
  }
  function stop() {
    win.gtag = undefined
    try {
      for (const pair of doc.cookie.split(';')) {
        const name = pair.split('=')[0].trim()
        if (/^cc_guide_ga(?:_[A-Z0-9]+)?$/.test(name)) {
          doc.cookie = name + '=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/; Secure; SameSite=Lax'
        }
      }
    } catch { /* Cookies may be unavailable. */ }
  }
  function sync() {
    win.clearTimeout(timer)
    const choice = read()
    const previous = active
    active = choice?.choice === 'accepted' && !doc.prerendering
    win[disableKey] = !active
    if (previous && !active) restoreTransport = blockPendingMeasurements(win, gaId)
    if (active && !previous) {
      restoreTransport?.()
      restoreTransport = undefined
    }
    if (active && !previous) start()
    if (!active) stop()
    settings.hidden = !choice
    settings.textContent = fr
      ? (active ? 'Mesure d’audience activée · Modifier' : 'Mesure d’audience désactivée · Modifier')
      : (active ? 'Analytics on · Change settings' : 'Analytics off · Change settings')
    options.hidden = !!choice && !managing
    options.classList.toggle('cc-prompt', !choice)
    settings.setAttribute('aria-expanded', String(!options.hidden))
    if (choice) timer = win.setTimeout(sync, Math.min(2147483647, choice.at + lifetime - Date.now()))
  }
  function choose(choice: Decision['choice']) {
    pending = { choice, at: Date.now() }
    try {
      win.localStorage.setItem(settingsKey, JSON.stringify(pending))
      pending = undefined
    } catch { /* An explicit choice can still apply to this document. */ }
    const restoreFocus = managing
    managing = false
    sync()
    if (restoreFocus) settings.focus({ preventScroll: true })
  }
  settings.onclick = () => {
    managing = !managing
    sync()
    if (managing) decline.focus()
  }
  accept.onclick = () => choose('accepted')
  decline.onclick = () => choose('declined')
  win.addEventListener('storage', e => {
    if (e.key === settingsKey || e.key === null) {
      pending = undefined
      sync()
    }
  })
  win.addEventListener('pageshow', e => {
    const wasActive = active
    sync()
    if (e.persisted && active && wasActive) send('event', 'page_view', {})
  })
  doc.addEventListener('prerenderingchange', sync)
  instances.set(doc, allowed)
  sync()
  return allowed
}
