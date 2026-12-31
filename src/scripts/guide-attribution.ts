import { combineChoices } from './privacy-choices.mjs'
import { cowork, enableTransfers, readTransfer } from './arrival-transfer.mjs'
import { arrival, firstTouchFields, forgetArrival, lifetime, rememberArrival, savedArrival } from './first-touch.mjs'

declare global {
  interface Window {
    guideAttribution?: (fallback: string) => { source: string; firstTouch?: string }
  }
}

export function initGuideAttribution() {
  let transfer = readTransfer()
  const started = transfer?.at ?? Date.now()
  const token = transfer?.token ?? arrival(location.search, document.referrer, location.hostname)
  let internal = false
  try { internal = !!document.referrer && new URL(document.referrer).hostname === location.hostname }
  catch { /* No reliable referrer. */ }
  let declined = false
  // A choice made before Cowork was listed only covers the original pair.
  enableTransfers((destination: string) => !declined && !document.prerendering
    && (destination !== cowork || savedArrival()?.shareWithCowork === true))
  let timer: number | undefined
  const notice = document.createElement('aside')
  notice.className = 'arrival-choice'
  const fr = document.documentElement.lang.startsWith('fr')
  const description = document.createElement('span')
  const accept = document.createElement('button')
  const decline = document.createElement('button')
  accept.type = decline.type = 'button'
  accept.textContent = fr ? 'Autoriser' : 'Allow'
  notice.append(description, decline, accept)

  // Both inline card scripts and bundled Astro forms read at submission, including retries.
  window.guideAttribution = fallback => {
    const current = declined ? undefined : savedArrival()
    if (current) return { source: fallback, ...firstTouchFields(current.token) }
    // Preserve the single-page source without forwarding a raw URL or a free-form tag.
    if (!declined && !transfer && token && Date.now() >= started && Date.now() - started < lifetime) {
      if (token.startsWith('utm:')) return { source: token.slice(4) }
      if (fallback === 'direct') return { source: 'https://' + new URL(document.referrer).hostname + '/' }
    }
    if (internal && fallback === 'direct') return { source: 'navigation_interne' }
    return { source: fallback }
  }

  const panel = document.querySelector<HTMLElement>('#cc-audience-options')
  let restore: (() => void) | undefined
  function render() {
    restore?.()
    restore = undefined
    window.clearTimeout(timer)
    notice.remove()
    if (declined || document.prerendering) return
    const saved = savedArrival()
    const remaining = lifetime - (Date.now() - (saved?.at ?? started))
    if ((!saved && !token) || remaining <= 0 || remaining > lifetime) return
    accept.hidden = !!saved
    if (saved) {
      description.textContent = fr ? 'Source d’arrivée associée aux demandes de ressources.' : 'Arrival source linked to resource requests.'
      decline.textContent = fr ? 'Effacer la source' : 'Forget source'
      ;(document.querySelector('footer') ?? document.body).append(notice)
    } else if (panel && !panel.hidden && !panel.closest('[hidden]')) {
      restore = combineChoices(panel, chooseSource)
    } else {
      description.textContent = fr
        ? 'Conserver votre canal d’arrivée pendant 30 minutes maximum et l’associer à vos demandes de ressources ? Si vous passez par un lien entre les guides Claude Code, Cowork et le portfolio de Florian, le site suivant reçoit le canal, le site de départ et les horaires pour respecter ce délai.'
        : 'Remember how you arrived for up to 30 minutes and attach that source to resource requests? When you follow a link between the Claude Code guide, the Cowork guide and Florian’s portfolio, the next site receives the channel, referring site and timestamps to keep the same expiry.'
      decline.textContent = fr ? 'Refuser' : 'Decline'
      ;(document.querySelector('footer') ?? document.body).append(notice)
    }
    timer = window.setTimeout(render, remaining)
  }
  function chooseSource(allow: boolean) {
    if (allow) {
      if (!rememberArrival(token, Date.now(), started, true)) {
        notice.remove()
        return
      }
    } else {
      declined = true
      transfer = undefined
      forgetArrival()
    }
    render()
  }
  accept.onclick = () => chooseSource(true)
  decline.onclick = () => chooseSource(false)
  window.addEventListener('pageshow', event => { if (event.persisted) render() })
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === 'cc:audience:v1') render()
  })
  document.addEventListener('prerenderingchange', render)
  render()
}
