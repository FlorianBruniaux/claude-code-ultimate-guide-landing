import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { DIST, page } from './dist.ts'

test('the legacy database setup URL leads directly to the worktree guide', () => {
  const route = '/guide/database-branch-setup/'
  const target = 'https://github.com/FlorianBruniaux/claude-code-ultimate-guide/blob/main/examples/workflows/database-branch-setup.md'
  const html = page(route)
  assert.ok(html, route)
  assert.ok(html.includes(`http-equiv="refresh" content="0;url=${target}"`), 'immediate redirect to the guide')
  assert.ok(html.includes(`rel="canonical" href="${target}"`), 'canonical destination')
  assert.ok(html.includes(`<a href="${target}"`), 'fallback link')
  assert.match(html, /name="robots" content="noindex"/)
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8')
  assert.ok(!sitemap.includes(`<loc>https://cc.bruniaux.com${route}</loc>`), 'redirect excluded from sitemap')
})
