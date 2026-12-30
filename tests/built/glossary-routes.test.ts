import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { DIST, page } from './dist.ts'

// Append new slugs to this sorted list. On rename, keep the old slug and
// register its redirect below so a replacement cannot hide a missing page.
const published = readFileSync(new URL('./glossary-slugs.txt', import.meta.url), 'utf8').trim().split(/\s+/)
const redirects = new Map([['lesspermissionprompts', 'fewerpermissionprompts']])
const origin = 'https://cc.bruniaux.com'

test('every published glossary slug still builds and new slugs join the inventory', () => {
  const built = readdirSync(join(DIST, 'glossary'), { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort()
  assert.deepEqual(built, published)
})

test('glossary definitions remain discoverable and retired URLs lead directly to a definition', () => {
  const index = page('/glossary/')
  assert.ok(index)
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8')
  for (const slug of published) {
    const path = `/glossary/${slug}/`
    const html = page(path)
    assert.ok(html, path)
    const target = redirects.get(slug)
    const canonical = target ? `/glossary/${target}/` : path
    assert.ok(html.includes(`rel="canonical" href="${origin}${canonical}"`), path)
    assert.equal(sitemap.split(`<loc>${origin}${path}</loc>`).length - 1, target ? 0 : 1, path)
    assert.equal(index.includes(`href="${path}"`), !target, path)
    if (target) {
      assert.ok(published.includes(target) && !redirects.has(target), path)
      assert.ok(html.includes(`http-equiv="refresh" content="0;url=${canonical}"`), path)
      assert.ok(html.includes(`href="${canonical}"`), path)
      assert.match(html, /name="robots" content="noindex"/, path)
    } else {
      assert.match(html, /"@type":\s*"DefinedTerm"/, path)
      assert.doesNotMatch(html, /http-equiv="refresh"|name="robots" content="[^"]*noindex/i, path)
    }
  }
})
