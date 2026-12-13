import { portfolioOfferAt, portfolioOrigin } from '../data/portfolio-offers.ts'

type AnalyticsWindow = { gtag?: (command: 'event', name: string, params: Record<string, string>) => void }

export function trackAudienceEvent(view: Window | null, name: string, params: Record<string, string> = {}) {
  try { (view as unknown as AnalyticsWindow | null)?.gtag?.('event', name, params) }
  catch { /* Analytics must not interrupt the action. */ }
}

export function initGuideOfferClicks(doc: Document = document) {
  function onClick(event: MouseEvent) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
    if (!link) return
    let target: URL
    try { target = new URL(link.href, doc.baseURI) }
    catch { return }
    const query = target.searchParams
    const placement = query.get('utm_content')
    const offer = portfolioOfferAt(target.pathname)
    if (target.origin !== portfolioOrigin || query.get('utm_source') !== 'cc-guide'
      || query.get('utm_medium') !== 'cta' || query.get('utm_campaign') !== 'consulting'
      || !offer || !placement || !/^[a-z0-9-]{1,48}$/.test(placement)) return
    trackAudienceEvent(doc.defaultView, 'guide_offer_click', { guide_placement: placement, offer_id: offer })
  }

  doc.addEventListener('click', onClick)
  doc.addEventListener('auxclick', onClick)
}
