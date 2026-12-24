import { arrival, firstTouchFields, forgetArrival, lifetime, rememberArrival, savedArrival } from './first-touch.mjs'

declare global {
  interface Window {
    guideAttribution?: (fallback: string) => { source: string; firstTouch?: string }
  }
}

export function initGuideAttribution() {
  const started = Date.now()
  const token = arrival(location.search, document.referrer, location.hostname)
  let internal = false
  try { internal = !!document.referrer && new URL(document.referrer).hostname === location.hostname }
  catch { /* No reliable referrer. */ }
  let declined = false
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
    if (!declined && token && Date.now() >= started && Date.now() - started < lifetime) {
      if (token.startsWith('utm:')) return { source: token.slice(4) }
      if (fallback === 'direct') return { source: 'https://' + new URL(document.referrer).hostname + '/' }
    }
    if (internal && fallback === 'direct') return { source: 'navigation_interne' }
    return { source: fallback }
  }

  function render() {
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
    } else {
      description.textContent = fr
        ? 'Conserver le canal d’arrivée dans cet onglet pendant 30 minutes pour l’associer à vos demandes de ressources ?'
        : 'Remember how you arrived in this tab for 30 minutes and attach that source to your resource requests?'
      decline.textContent = fr ? 'Refuser' : 'Decline'
      document.body.append(notice)
    }
    notice.classList.toggle('arrival-prompt', !saved)
    timer = window.setTimeout(render, remaining)
  }
  accept.onclick = () => {
    if (Date.now() - started < lifetime && rememberArrival(token, started)) render()
    else notice.remove()
  }
  decline.onclick = () => {
    declined = true
    forgetArrival()
    render()
  }
  window.addEventListener('pageshow', render)
  document.addEventListener('prerenderingchange', render)
  render()
}
