import { portfolioOfferAt, portfolioOrigin } from '../data/portfolio-offers.ts'

type AnalyticsWindow = { gtag?: (command: 'event', name: string, params: Record<string, string>) => void }

export function trackAudienceEvent(view: Window | null, name: string, params: Record<string, string> = {}) {
  try { (view as unknown as AnalyticsWindow | null)?.gtag?.('event', name, params) }
  catch { /* Analytics must not interrupt the action. */ }
}

const initialized = new WeakSet<Document>()

function resourcePlacement(doc: Document, link: HTMLAnchorElement, target: URL) {
  if (link.matches('[download], [data-ecosystem-project-id], [data-mcp-link-event]') ||
      target.username || target.password || /^\/(?:api|_astro|_vercel)(?:\/|$)/i.test(target.pathname)) return
  const onDownloads = doc.location.pathname === '/downloads/'
  if (onDownloads && link.closest('.download-collections') && target.origin === doc.location.origin
    && target.pathname === '/downloads/' && target.hash === '#language-fr') return 'cc_downloads_jump_fr'

  const downloads = onDownloads && link.closest('.more-resources')
  const related = onDownloads && link.closest('[data-after-guide]:not([hidden])') ? 'cc_after'
    : doc.location.pathname === '/resources/' && link.closest('.related-library') ? 'cc_resources' : null
  if (target.origin === 'https://cowork.bruniaux.com') {
    if (related && target.hash === '#wp-00') {
      if (target.pathname === '/whitepapers/') return related + '_cowork_en'
      if (target.pathname === '/fr/whitepapers/') return related + '_cowork_fr'
    }
    if (doc.location.pathname === '/' && link.closest('#start-here') && target.hash === '#wp-01') {
      if (target.pathname === '/whitepapers/') return 'cc_home_cowork_en'
      if (target.pathname === '/fr/whitepapers/') return 'cc_home_cowork_fr'
    }
    return downloads && /^\/(?:fr\/)?whitepapers\/$/.test(target.pathname) ? 'cc_downloads_cowork' : 'cc_to_cowork'
  }
  if (target.origin === portfolioOrigin) {
    if (related && !target.hash) {
      if (target.pathname === '/library/') return related + '_library_en'
      if (target.pathname === '/fr/bibliotheque/') return related + '_library_fr'
    }
    if (doc.location.pathname === '/whitepapers/' && link.closest('#paths') && target.hash === '#claude-code-recap-t') {
      if (target.pathname === '/library/') return 'cc_wp_library_en'
      if (target.pathname === '/fr/bibliotheque/') return 'cc_wp_library_fr'
    }
    return downloads && /^\/(?:library|fr\/bibliotheque)\/$/.test(target.pathname) ? 'cc_downloads_library' : 'cc_to_portfolio'
  }
}

export function initGuideOfferClicks(doc: Document, allowed: () => boolean) {
  if (initialized.has(doc)) return
  initialized.add(doc)
  function onClick(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== (event.type === 'auxclick' ? 1 : 0) || !allowed()) return
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
    if (!link) return
    let target: URL
    try { target = new URL(link.href, doc.baseURI) }
    catch { return }
    const query = target.searchParams
    const placement = query.get('utm_content')
    const offer = portfolioOfferAt(target.pathname)
    if (target.origin === portfolioOrigin && query.get('utm_source') === 'cc-guide'
      && query.get('utm_medium') === 'cta' && query.get('utm_campaign') === 'consulting'
      && offer && placement && /^[a-z0-9-]{1,48}$/.test(placement)) {
      trackAudienceEvent(doc.defaultView, 'guide_offer_click', { guide_placement: placement, offer_id: offer })
      return
    }
    const resource = resourcePlacement(doc, link, target)
    if (resource) trackAudienceEvent(doc.defaultView, 'resource_link_click', { placement: resource })
  }

  doc.addEventListener('click', onClick)
  doc.addEventListener('auxclick', onClick)
}
