import assert from 'node:assert/strict'
import test from 'node:test'
import { Window } from 'happy-dom'
import { portfolioOfferHref } from '../data/portfolio-offers.ts'
import { initGuideOfferClicks } from './audience-events.ts'

test('guide offer clicks emit only the bounded placement and keep native navigation', () => {
  const window = new Window({ url: 'https://cc.bruniaux.com/guide/agent-harness/', settings: { navigation: { disableMainFrameNavigation: true } } })
  const calls: unknown[][] = []
  Object.assign(window, { gtag: (...args: unknown[]) => calls.push(args) })
  initGuideOfferClicks(window.document as unknown as Document, () => true)
  const portfolio = 'https://www.florian.bruniaux.com/services/agent-tooling/'
  const campaign = '?utm_source=cc-guide&utm_medium=cta&utm_campaign=consulting&utm_content=agent-harness&private=private@example.invalid'
  for (const [href, type, button] of [
    [portfolio + campaign, 'click', 0],
    [portfolio + campaign, 'auxclick', 1],
    [portfolio + campaign, 'auxclick', 2],
    ['https://other.example/offer/' + campaign, 'click', 0],
    [portfolio + campaign.replace('consulting', 'newsletter'), 'click', 0],
    [portfolioOfferHref('training', 'homepage', 'training-formats'), 'click', 0],
    [portfolioOfferHref('services', 'homepage'), 'click', 0],
    [portfolioOfferHref('tooling', 'harness-landscape'), 'click', 0],
    [portfolioOfferHref('contact', 'quiz-expert'), 'click', 0],
    ['https://www.florian.bruniaux.com/services/training/context-harness-engineering/' + campaign.replace('agent-harness', 'quiz-practice'), 'click', 0],
    ['https://www.florian.bruniaux.com/blog/' + campaign, 'click', 0],
  ] as const) {
    const link = window.document.createElement('a')
    link.href = href
    window.document.body.append(link)
    const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, button })
    link.dispatchEvent(event)
    assert.equal(event.defaultPrevented, false)
  }
  assert.deepEqual(calls, [
    ['event', 'guide_offer_click', { guide_placement: 'agent-harness', offer_id: 'tooling' }],
    ['event', 'guide_offer_click', { guide_placement: 'agent-harness', offer_id: 'tooling' }],
    ['event', 'resource_link_click', { placement: 'cc_to_portfolio' }],
    ['event', 'guide_offer_click', { guide_placement: 'homepage', offer_id: 'training' }],
    ['event', 'guide_offer_click', { guide_placement: 'homepage', offer_id: 'services' }],
    ['event', 'guide_offer_click', { guide_placement: 'harness-landscape', offer_id: 'tooling' }],
    ['event', 'guide_offer_click', { guide_placement: 'quiz-expert', offer_id: 'contact' }],
    ['event', 'guide_offer_click', { guide_placement: 'quiz-practice', offer_id: 'training' }],
    ['event', 'resource_link_click', { placement: 'cc_to_portfolio' }],
  ])
  window.close()
})

test('resource bridges use bounded placements, gated at click time and never stacked on other events', () => {
  const win = new Window({ url: 'https://cc.bruniaux.com/downloads/', settings: { navigation: { disableChildPageNavigation: true } } })
  const doc = win.document as unknown as Document
  const calls: unknown[][] = []
  Object.assign(win, { gtag: (...args: unknown[]) => calls.push(args) })
  let allowed = false
  initGuideOfferClicks(doc, () => allowed)
  initGuideOfferClicks(doc, () => allowed)
  const root = doc.createElement('div')
  root.className = 'more-resources'
  doc.body.append(root)
  const link = doc.createElement('a')
  // Keep the source page stable. Happy DOM navigates before bubbling a same-tab click.
  link.target = '_blank'
  const child = doc.createElement('strong')
  link.append(child)
  root.append(link)
  const cw = 'https://cowork.bruniaux.com'
  const portfolio = 'https://www.florian.bruniaux.com'
  function click(href: string, button = 0, canceled = false) {
    link.href = href
    const event = new win.MouseEvent(button ? 'auxclick' : 'click', { button, bubbles:true, cancelable:true })
    if (canceled) event.preventDefault()
    child.dispatchEvent(event as unknown as Event)
    assert.equal(event.defaultPrevented, canceled)
    assert.equal(link.href, href)
  }
  click(cw + '/whitepapers/#wp-01')
  click(portfolioOfferHref('training', 'downloads'))
  assert.deepEqual(calls, [])
  allowed = true
  click(cw + '/whitepapers/#wp-01')
  click(cw + '/fr/whitepapers/#_arrival=ref:google.1800000000.1800000001&wp-01', 1)
  click(portfolio + '/library/')
  click(portfolio + '/fr/bibliotheque/?secret=hidden@example.invalid')
  root.className = ''
  root.className = 'download-collections'
  click('https://cc.bruniaux.com/downloads/#language-fr')
  click('https://cc.bruniaux.com/downloads/#guide-editions')
  root.className = ''
  root.setAttribute('data-after-guide', '')
  root.hidden = true
  click(cw + '/whitepapers/#wp-00')
  root.hidden = false
  click(cw + '/whitepapers/#wp-00')
  click(cw + '/fr/whitepapers/#wp-00', 1)
  click(portfolio + '/library/')
  click(portfolio + '/fr/bibliotheque/')
  allowed = false
  click(cw + '/whitepapers/#wp-00')
  click(portfolio + '/library/')
  allowed = true
  root.removeAttribute('data-after-guide')
  click(cw + '/prompts/')
  click(portfolio + '/about/')
  click(cw + '/prompts/', 2)
  click(cw + '/prompts/', 0, true)
  click('https://cowork.bruniaux.com.example.org/')
  click(portfolio + '/api/subscribe/')
  link.dataset.ecosystemProjectId = 'cowork'
  click(cw + '/')
  delete link.dataset.ecosystemProjectId
  link.download = 'file'
  click(portfolio + '/guides/file.pdf')
  link.removeAttribute('download')
  allowed = false
  click(portfolio + '/about/')
  win.happyDOM.setURL('https://cc.bruniaux.com/')
  root.id = 'start-here'
  click(cw + '/whitepapers/#wp-01')
  allowed = true
  click(cw + '/whitepapers/#wp-01')
  click(cw + '/fr/whitepapers/#wp-01', 1)
  click(cw + '/fr/whitepapers/#wp-00')
  root.id = 'another-section'
  click(cw + '/whitepapers/#wp-01')
  allowed = false
  root.id = 'start-here'
  click(cw + '/fr/whitepapers/#wp-01')
  win.happyDOM.setURL('https://cc.bruniaux.com/whitepapers/')
  root.id = 'paths'
  click(portfolio + '/library/#claude-code-recap-t')
  allowed = true
  click(portfolio + '/library/#claude-code-recap-t')
  click(portfolio + '/fr/bibliotheque/#claude-code-recap-t', 1)
  click(portfolio + '/library/#other')
  root.id = 'another-section'
  click(portfolio + '/library/#claude-code-recap-t')
  win.happyDOM.setURL('https://cc.bruniaux.com/resources/')
  root.className = 'related-library'
  click(cw + '/whitepapers/#wp-00')
  click(cw + '/fr/whitepapers/#wp-00')
  click(portfolio + '/library/')
  click(portfolio + '/fr/bibliotheque/')
  assert.deepEqual(calls, [
    'cc_downloads_cowork', 'cc_downloads_cowork', 'cc_downloads_library', 'cc_downloads_library',
    'cc_downloads_jump_fr', 'cc_to_cowork',
    'cc_after_cowork_en', 'cc_after_cowork_fr', 'cc_after_library_en', 'cc_after_library_fr',
    'cc_to_cowork', 'cc_to_portfolio',
    'cc_home_cowork_en', 'cc_home_cowork_fr', 'cc_to_cowork', 'cc_to_cowork',
    'cc_wp_library_en', 'cc_wp_library_fr', 'cc_to_portfolio', 'cc_to_portfolio',
    'cc_resources_cowork_en', 'cc_resources_cowork_fr', 'cc_resources_library_en', 'cc_resources_library_fr',
  ].map(placement => ['event','resource_link_click',{ placement }]))
  win.close()
})
