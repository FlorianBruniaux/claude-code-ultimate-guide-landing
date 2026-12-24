import assert from 'node:assert/strict'
import test from 'node:test'
import { Window } from 'happy-dom'
import { portfolioOfferHref } from '../data/portfolio-offers.ts'
import { initGuideOfferClicks } from './audience-events.ts'

test('guide offer clicks emit only the bounded placement and keep native navigation', () => {
  const window = new Window({ url: 'https://cc.bruniaux.com/guide/agent-harness/' })
  const calls: unknown[][] = []
  Object.assign(window, { gtag: (...args: unknown[]) => calls.push(args) })
  initGuideOfferClicks(window.document as unknown as Document)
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
    ['event', 'guide_offer_click', { guide_placement: 'homepage', offer_id: 'training' }],
    ['event', 'guide_offer_click', { guide_placement: 'homepage', offer_id: 'services' }],
    ['event', 'guide_offer_click', { guide_placement: 'harness-landscape', offer_id: 'tooling' }],
    ['event', 'guide_offer_click', { guide_placement: 'quiz-expert', offer_id: 'contact' }],
    ['event', 'guide_offer_click', { guide_placement: 'quiz-practice', offer_id: 'training' }],
  ])
})
