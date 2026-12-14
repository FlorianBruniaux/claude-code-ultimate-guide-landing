export const portfolioOrigin = 'https://www.florian.bruniaux.com'

const offerPaths = {
  services: ['/services/', '/fr/prestations/'],
  training: ['/services/training/', '/fr/prestations/formation/', '/services/training/context-harness-engineering/', '/fr/prestations/formation/context-harness-engineering/'],
  audit: ['/services/audit/', '/fr/prestations/audit/'],
  tooling: ['/services/agent-tooling/', '/fr/prestations/outillage/'],
  contact: ['/contact/', '/fr/contact/'],
}

export type PortfolioOffer = keyof typeof offerPaths

export function portfolioOfferAt(pathname: string) {
  const path = pathname.endsWith('/') ? pathname : pathname + '/'
  return Object.entries(offerPaths).find(([, paths]) => paths.includes(path))?.[0]
}

export function portfolioOfferHref(offer: PortfolioOffer, placement: string, hash = '', locale: 'en' | 'fr' = 'en') {
  const url = new URL(offerPaths[offer][locale === 'fr' ? 1 : 0], portfolioOrigin)
  url.search = new URLSearchParams({
    utm_source: 'cc-guide', utm_medium: 'cta', utm_campaign: 'consulting', utm_content: placement,
  }).toString()
  url.hash = hash
  return url.href
}
