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
