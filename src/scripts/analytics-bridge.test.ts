import { blockPendingMeasurements } from './audience-withdrawal.ts'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { Window } from 'happy-dom'
import { initAudienceChoice } from './audience-choice.ts'
import { initGuideOfferClicks } from './audience-events.ts'

const key = 'cc:audience:v1'
const expiry = 180 * 86400000

function fixture(origin = 'https://cc.bruniaux.com') {
  const view = new Window({
    url: origin + '/downloads/?private=hidden@example.invalid#sensitive',
    settings: { disableJavaScriptFileLoading: true, disableJavaScriptEvaluation: true },
  })
  view.document.body.innerHTML = '<footer class="site-footer-band"></footer>'
  const doc = view.document as unknown as Document
  // Verify expiry by changing the stored timestamp, without keeping Node alive for 180 days.
  Object.defineProperty(view, 'setTimeout', { value: () => 1 })
  const layer: IArguments[] = []
  Object.assign(view, { dataLayer: layer })
  function events() {
    return layer.map(entry => Array.from(entry)).filter(([type]) => type === 'event')
  }
  function click(selector: string) { doc.querySelector<HTMLButtonElement>(selector)!.click() }
  function init() {
    const allowed = initAudienceChoice(doc)
    initGuideOfferClicks(doc, allowed)
    return allowed
  }
  function save(choice: string, at = Date.now()) {
    view.localStorage.setItem(key, JSON.stringify({ choice, at }))
  }
  return { view, doc, events, click, init, save, layer }
}
const accept = '.cc-audience-options button:last-child'
const decline = '.cc-audience-options button:first-of-type'
const settings = '.cc-audience > button'

test('both layouts wait for consent, with no tag preconnect or worker forwarding queue', () => {
  for (const file of ['../layouts/Layout.astro', '../components/starlight/Head.astro']) {
    const html = readFileSync(new URL(file, import.meta.url), 'utf8')
    assert.match(html, /<Analytics \/>/)
    assert.doesNotMatch(html, /googletagmanager|google-analytics/)
  }
  const component = readFileSync(new URL('../components/global/Analytics.astro', import.meta.url), 'utf8')
  assert.match(component, /initGuideOfferClicks\(document, allowed\)/)
  assert.match(component, /initEcosystemAnalytics\(document, window, allowed\)/)
  assert.doesNotMatch(component, /googletagmanager|text\/partytown|window\.gtag/)
  assert.doesNotMatch(readFileSync(new URL('../../astro.config.mjs', import.meta.url), 'utf8'), /partytown/)
})

test('no prior choice, source transfer permission alone, denial or preview never load the tag', () => {
  for (const saved of [null, 'broken', '{"choice":"accepted","at":"bad"}', JSON.stringify({choice:'accepted',at:Date.now()+60000}), JSON.stringify({choice:'accepted',at:Date.now()-expiry})]) {
    const f = fixture()
    if (saved) f.view.localStorage.setItem(key, saved)
    f.view.sessionStorage.setItem('resources:first-touch:v1', JSON.stringify({ token:'ref:google', at:Date.now(), shareWithCowork:true }))
    assert.equal(f.init()(), false)
    f.click(decline)
    assert.equal(f.doc.querySelectorAll('script').length, 0)
    assert.equal(f.layer.length, 0)
    assert.equal(JSON.parse(f.view.localStorage.getItem(key)!).choice, 'declined')
    assert.ok(f.view.sessionStorage.getItem('resources:first-touch:v1'))
    f.view.close()
  }
  const preview = fixture('https://preview.example')
  preview.save('accepted')
  assert.equal(preview.init()(), false)
  assert.equal(preview.layer.length, 0)
  preview.view.close()
})

test('opt-in configures GA once using a clean location, keeps positional arguments and stops on withdrawal', () => {
  const f = fixture()
  const allowed = f.init()
  assert.equal(f.init(), allowed)
  f.click(accept)
  assert.ok(allowed())
  assert.equal(f.doc.querySelectorAll('script[src*="googletagmanager"]').length, 1)
  assert.deepEqual(f.layer.map(entry => entry[0]), ['consent','js','config','event'])
  assert.deepEqual(f.layer[0][2], { analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' })
  assert.equal(f.layer[2][2].cookie_domain, 'none')
  assert.equal(f.layer[2][2].cookie_update, false)
  assert.equal(f.layer[2][2].page_location, 'https://cc.bruniaux.com/downloads/')
  assert.equal(f.layer[2][2].page_referrer, '')
  assert.doesNotMatch(JSON.stringify(f.layer), /hidden|sensitive/)
  const retained = (f.view as unknown as {gtag: (...args: unknown[]) => void}).gtag
  retained('event','quiz_complete',{score:80})
  assert.equal(Object.prototype.toString.call(f.layer.at(-1)), '[object Arguments]')
  assert.deepEqual(f.events().at(-1), ['event','quiz_complete',{score:80}])
  f.doc.cookie = 'cc_guide_ga_WH1C8CM79E=old; Path=/'
  f.doc.cookie = 'unrelated=ok; Path=/'
  f.click(settings)
  f.click(decline)
  assert.ok(!allowed())
  retained('event', 'blocked')
  assert.equal(f.events().length, 2)
  assert.doesNotMatch(f.doc.cookie, /cc_guide_ga/)
  assert.match(f.doc.cookie, /unrelated=ok/)
  f.click(settings)
  f.click(accept)
  assert.equal(f.doc.querySelectorAll('script[src*="googletagmanager"]').length, 1)
  assert.equal(f.events().length, 3)
  f.view.close()
})

test('cross-tab denial and expiration prevent sending even from a cached handler', () => {
  const f = fixture()
  f.save('accepted')
  const allowed = f.init()
  assert.ok(allowed())
  f.save('declined')
  f.view.dispatchEvent(new f.view.StorageEvent('storage', { key }))
  assert.ok(!allowed())
  f.save('accepted')
  f.view.dispatchEvent(new f.view.StorageEvent('storage', { key }))
  assert.ok(allowed())
  f.save('accepted', Date.now()-expiry)
  assert.ok(!allowed())
  f.view.dispatchEvent(new f.view.Event('pageshow'))
  assert.ok(!allowed())
  assert.equal(f.events().length, 2)
  f.view.close()
})

test('blocked storage and data layer do not break preferences or the page', () => {
  const f = fixture()
  Object.defineProperty(f.view, 'localStorage', { get() { throw new Error('blocked') } })
  f.layer.push = () => { throw new Error('blocked') }
  const allowed = f.init()
  assert.ok(!allowed())
  assert.doesNotThrow(() => f.click(accept))
  assert.ok(allowed())
  assert.doesNotThrow(() => { f.click(settings); f.click(decline) })
  assert.ok(!allowed())
  f.view.close()
})

test('withdrawal drops queued hits for this stream only and restores the original transport', async () => {
  const calls: unknown[] = []
  const fetch = async (input: RequestInfo | URL) => { calls.push(input); return new Response(null, { status: 204 }) }
  const sendBeacon = (url: string | URL) => { calls.push(url); return true }
  const view = { location: new URL('https://example.test/'), fetch, navigator: { sendBeacon } }
  const endpoint = 'https://region1.google-analytics.com/g/collect?tid=G-SITE'
  const restore = blockPendingMeasurements(view as unknown as Window, 'G-SITE')
  assert.equal((await view.fetch(new Request(endpoint))).type, 'error')
  assert.equal(view.navigator.sendBeacon(new URL(endpoint)), false)
  assert.deepEqual(calls, [])
  const other = [endpoint + '2', '/api/subscribe', 'https://notgoogle-analytics.com/g/collect?tid=G-SITE']
  for (const url of other) await view.fetch(url)
  assert.deepEqual(calls, other)
  restore()
  assert.equal(view.fetch, fetch)
  assert.equal(view.navigator.sendBeacon, sendBeacon)
  assert.equal((await view.fetch(endpoint)).status, 204)
})

test('a joint decision sends only the external origin after analytics consent', async () => {
  const { combineChoices } = await import('./privacy-choices.mjs')
  for (const analytics of [false, true]) for (const source of [false, true]) {
    const f = fixture()
    Object.defineProperty(f.doc, 'referrer', { value: 'https://www.google.fr/search?q=private' })
    const allowed = f.init()
    let remembered
    const panel = f.doc.querySelector<HTMLElement>('#cc-audience-options')!
    combineChoices(panel, (value: boolean) => { remembered = value })
    for (const [name, checked] of Object.entries({ analytics, source })) {
      const input = panel.querySelector<HTMLInputElement>('input[name=' + name + ']')!
      assert.equal(input.checked, false)
      if (checked) input.click()
    }
    assert.equal(f.layer.length, 0)
    f.click('[data-privacy=save]')
    assert.equal(allowed(), analytics)
    assert.equal(remembered, source)
    assert.equal(f.events().length, Number(analytics))
    if (analytics) assert.equal(f.layer[2][2].page_referrer, 'https://www.google.fr/')
    assert.doesNotMatch(JSON.stringify(f.layer), /private|sensitive/)
    f.click(settings)
    f.click(decline)
    assert.equal(allowed(), false)
  }
})
