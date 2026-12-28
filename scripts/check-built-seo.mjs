import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { checkBuiltSeo } from './lib/seo-contracts.mjs'
import { readGuideLastmods } from '../src/data/guide-lastmod.mjs'
import { contextualLinks } from '../src/data/seo-editorial-contract.mjs'

const distDir = resolve(process.cwd(), 'dist')
const guideDates = readGuideLastmods(resolve(process.cwd(), 'src/content/docs'))
const failures = checkBuiltSeo({ distDir, guideDates, contextualLinks })

const hooksRoute = 'guide/ultimate-guide/07-hooks/'
const hooksAnchor = '7-hooks'
const hooksPage = readFileSync(resolve(distDir, hooksRoute, 'index.html'), 'utf8')
if ([...hooksPage.matchAll(/\bid="7-hooks"/g)].length !== 1) {
  failures.push(`/${hooksRoute}: expected one #${hooksAnchor} chapter anchor`)
}

const hooksLink = `href="/${hooksRoute}#${hooksAnchor}"`
for (const source of [
  'guide/agent-evaluation/',
  'guide/architecture/',
  'guide/glossary/',
  'guide/ultimate-guide/00-introduction/',
  'guide/ultimate-guide/02-core-workflow/',
  'guide/ultimate-guide/09-advanced-patterns/',
]) {
  const page = readFileSync(resolve(distDir, source, 'index.html'), 'utf8')
  if (!page.includes(hooksLink) || page.includes('href="/guide/ultimate-guide/06-commands/#7-hooks"')) {
    failures.push(`/${source}: expected the Hooks link to resolve to /${hooksRoute}#${hooksAnchor}`)
  }
}

const frenchGuide = readFileSync(resolve(distDir, 'guide/ultimate-guidefr/index.html'), 'utf8')
if (!frenchGuide.includes('id="7-hooks"') || !frenchGuide.includes('href="/guide/ultimate-guidefr/#7-hooks"') || frenchGuide.includes(hooksLink)) {
  failures.push('/guide/ultimate-guidefr/: expected the Hooks links to stay within the French guide')
}

for (const route of ['guide/memory-systems', 'guide/ultimate-guide/08-mcp', 'changelog']) {
  const html = readFileSync(resolve(distDir, route, 'index.html'), 'utf8')
  const descriptions = [...html.matchAll(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/g)]
  if (descriptions.length !== 1 || descriptions[0][1].length < 100 || descriptions[0][1].length > 160) {
    failures.push(`/${route}/: expected one concise description (100 to 160 characters)`)
  }
}

const changelog = readFileSync(resolve(distDir, 'changelog/index.html'), 'utf8')
const archives = [...changelog.matchAll(/<details\b[^>]*id="([\d-]+)"[^>]*class="archive-entry\b[^>]*>[\s\S]*?data-archive="(\/changelog\/entries\/[\d-]+\.[a-f0-9]{16}\.json)"/g)]
if (!archives.length || archives.length !== (changelog.match(/class="archive-entry\b/g) ?? []).length
  || Buffer.byteLength(changelog) > 512 * 1024 || changelog.includes('data-release-body')) {
  failures.push('/changelog/: expected a lightweight release index with one asset per earlier release')
}
for (const [, id, asset] of archives) {
  const release = JSON.parse(readFileSync(resolve(distDir, asset.slice(1)), 'utf8'))
  if (release.anchor !== id || !release.html.includes('<article class="release')
    || !changelog.includes('CHANGELOG.md#' + id + '"')) {
    failures.push(`/changelog/#${id}: missing notes, fragment mismatch or missing fallback`)
  }
}

const rss = readFileSync(resolve(distDir, 'rss.xml'), 'utf8')
for (const [, anchor] of rss.matchAll(/\/changelog\/#([a-z0-9-]+)/g)) {
  if (changelog.split('id="' + anchor + '"').length !== 2) {
    failures.push(`/changelog/#${anchor}: RSS fragment must resolve exactly once`)
  }
}

// Starlight renders its footer inside main. Adding secondary destinations
// there would flag otherwise unchanged chapters as editorial updates.
const alternatives = /<a\b[^>]*\bfooter-source\b[^>]*>/g
if ((changelog.split('</main>').at(-1).match(alternatives) ?? []).length !== 2) {
  failures.push('/changelog/: expected two alternate repository links after main')
}
if (hooksPage.split('</main>')[0].match(alternatives)) {
  failures.push('Guide chapters must not include footer alternatives in main')
}

if (failures.length > 0) {
  console.error('Built SEO contract failures:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exitCode = 1
}
else {
  console.log('Built SEO contracts passed.')
}

console.log('External verification remains required: production redirect status and response headers are not proven by this static build check.')
