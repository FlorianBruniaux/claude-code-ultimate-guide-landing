import assert from 'node:assert/strict'
import test from 'node:test'
import { Window } from 'happy-dom'
import { initGuideOfferClicks } from '../../src/scripts/audience-events.ts'
import { hasDist, page } from './dist.ts'

test('only the two selected ebooks have localised follow-ups, hidden before acceptance', { skip: !hasDist }, () => {
  const window = new Window()
  const { document } = window
  const html = page('/whitepapers/')
  assert.ok(html)
  document.body.innerHTML = html
  const events: unknown[][] = []
  Object.assign(window, { gtag: (...args: unknown[]) => events.push(args) })
  initGuideOfferClicks(document as unknown as Document, () => true)
  document.addEventListener('click', event => event.preventDefault())
  assert.equal(document.querySelectorAll('[data-next-step]').length, 4)
  for (const [id, placement, offer, anchor, en, fr] of [
    ['01', 'wp-effective-prompts', 'training', '#training-in-house', '/services/training/', '/fr/prestations/formation/'],
    ['08', 'wp-agent-teams', 'tooling', '#integration-method', '/services/agent-tooling/', '/fr/prestations/outillage/'],
  ] as const) {
    for (const [lang, path] of Object.entries({ en, fr })) {
      const link = document.querySelector(`#form-${id} .form-success ~ [data-next-step][hidden][lang="${lang}"] a`)
      assert.ok(link)
      const url = new URL(link.getAttribute('href')!)
      assert.equal(url.origin, 'https://www.florian.bruniaux.com')
      assert.equal(url.pathname, path)
      assert.equal(url.hash, anchor)
      assert.deepEqual(Object.fromEntries(url.searchParams), {
        utm_source: 'cc-guide', utm_medium: 'cta', utm_campaign: 'consulting', utm_content: placement,
      })
      link.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }))
      assert.deepEqual(events.splice(0), [['event', 'guide_offer_click', { guide_placement: placement, offer_id: offer }]])
    }
  }
  window.happyDOM.abort()
})
