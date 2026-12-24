import assert from 'node:assert/strict'
import test from 'node:test'
import { Window } from 'happy-dom'
import { hasDist, page } from './dist.ts'

function documentAt(route: string) {
  const html = page(route)
  assert.ok(html, `rendered route ${route}`)
  const window = new Window()
  window.document.write(html)
  return { window, document: window.document }
}

test('Expired external sources remain identifiable without sending readers to dead links', { skip: !hasDist }, () => {
  const savings = page('/token-savings/')
  const threats = page('/security/threats/')
  const mistral = page('/guide/mistral-large-4/')
  assert.ok(savings && threats && mistral)
  assert.match(savings, /Dukeabaddon\/Gate-MCP/)
  assert.doesNotMatch(savings, /href="https:\/\/github.com\/Dukeabaddon\/Gate-MCP"/)
  assert.match(threats, /https:\/\/www.dryrun.security\/the-agentic-coding-security-report/)
  assert.doesNotMatch(threats, /new-dryrun-security-research-anthropic/)
  assert.match(mistral, /AFP via Boursorama/)
  assert.doesNotMatch(mistral, /8a567c99bdf9f5df67c9a0a57c54a417/)
})

test('Harness comparison reaches the shortlist, trial and attributed pilot', { skip: !hasDist }, () => {
  const { window, document } = documentAt('/guide/agent-harness-landscape/')
  try {
    for (const id of ['core-coding-harnesses', 'how-to-pick-a-harness', 'how-to-test-drive-the-shortlist']) {
      assert.ok(document.getElementById(id), id)
      assert.ok(document.querySelector(`a[href$="#${id}"]`), id)
    }
    const pilot = document.querySelector('a[href*="utm_content=harness-landscape"]')
    assert.ok(pilot)
    const url = new URL(pilot.getAttribute('href')!)
    assert.equal(url.origin + url.pathname, 'https://www.florian.bruniaux.com/services/agent-tooling/')
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      utm_source: 'cc-guide', utm_medium: 'cta', utm_campaign: 'consulting', utm_content: 'harness-landscape',
    })
  } finally { window.close() }
})

test('FDE readers can reach the Claude exercise from the career map and Practitioner Insights', { skip: !hasDist }, () => {
  const profile = '/roles/forward-deployed-engineer/'
  const insights = '/guide/practitioner-insights/'
  const { window, document } = documentAt(profile)
  try {
    assert.match(document.title, /Forward-Deployed Engineer Career Path/)
    const description = document.querySelector('meta[name="description"]')!.getAttribute('content')!
    assert.match(description, /Claude/)
    assert.doesNotMatch(description, /\.\./)
    assert.equal(document.querySelectorAll('#career-path article').length, 3)
    assert.equal(document.querySelectorAll('#claude-deployment ol > li').length, 4)
    assert.equal(document.querySelectorAll('#claude-deployment details p').length, 2)
    assert.ok(document.querySelector(`#career-path a[href="${insights}#devx--adoption"]`))
    for (const link of document.querySelectorAll('#career-path a[href]')) {
      const { pathname, hash } = new URL(link.getAttribute('href')!, 'https://cc.bruniaux.com')
      const target = page(pathname)
      assert.ok(target, pathname)
      if (hash) assert.ok(target.includes(`id="${hash.slice(1)}"`), hash)
    }
  } finally { window.happyDOM.abort() }
  const chapter = documentAt(insights)
  try {
    const links = [...chapter.document.querySelectorAll('main p a[href]')]
    assert.ok(links.some(link => new URL(link.getAttribute('href')!, 'https://cc.bruniaux.com').href ===
      'https://cc.bruniaux.com' + profile && link.textContent.includes('Forward-Deployed Engineer')))
  } finally { chapter.window.happyDOM.abort() }
  assert.ok(page('/roles/')!.includes(`href="${profile}#career-path"`))
  assert.ok(!page('/roles/ai-engineer/')!.includes('id="claude-deployment"'))
})

test('context-tools programme CTA opens the advanced English course with its attribution', { skip: !hasDist }, () => {
  const { window, document } = documentAt('/context-engineering/')
  try {
    const links = [...document.querySelectorAll('a[href]')].filter(a => {
      try { return new URL(a.getAttribute('href')!, 'https://cc.bruniaux.com').searchParams.get('utm_content') === 'context-tools' } catch { return false }
    })
    assert.equal(links.length, 1)
    const url = new URL(links[0].getAttribute('href')!)
    assert.equal(url.origin, 'https://www.florian.bruniaux.com')
    assert.equal(url.pathname, '/services/training/context-harness-engineering/')
    assert.equal(url.hash, '')
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      utm_source: 'cc-guide', utm_medium: 'cta', utm_campaign: 'consulting', utm_content: 'context-tools',
    })
  } finally { window.happyDOM.abort() }
})

for (const [hub, reference] of [
  ['/context-engineering/', '/guide/context-engineering-tools/'],
  ['/claude-2026/', '/guide/claude-2026-year-in-review/'],
]) {
  test(`${hub} and its reference expose reciprocal reading-column links`, { skip: !hasDist }, () => {
    const from = documentAt(hub)
    const to = documentAt(reference)
    try {
      for (const [document, target] of [[from.document, reference], [to.document, hub]] as const) {
        const links = [...document.querySelectorAll('main a[href]')].filter(a => {
          if (a.closest('header, nav, aside, footer')) return false
          const url = new URL(a.getAttribute('href')!, 'https://cc.bruniaux.com')
          return url.origin === 'https://cc.bruniaux.com' && url.pathname === target
        })
        assert.ok(links.length > 0, `reading-column link to canonical ${target}`)
        assert.ok(links.some(a => (a.textContent ?? '').trim().split(/\s+/).length >= 3), 'a descriptive anchor distinguishes the next reading step')
      }
      assert.notEqual(from.document.querySelector('title')?.textContent, to.document.querySelector('title')?.textContent)
    } finally { from.window.happyDOM.abort(); to.window.happyDOM.abort() }
  })
}
