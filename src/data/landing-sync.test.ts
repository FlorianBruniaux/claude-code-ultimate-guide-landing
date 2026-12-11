import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'

const PROJECT_ROOT = resolve(import.meta.dirname, '../..')

test('Astro sitemap integration stays enabled for XML sitemap generation', () => {
  const astroConfig = readFileSync(resolve(PROJECT_ROOT, 'astro.config.mjs'), 'utf8')

  assert.match(astroConfig, /import sitemap from '@astrojs\/sitemap'/)
  assert.match(astroConfig, /sitemap\({/)
})

test('compact footer sends Guide to the guide landing page', () => {
  const footer = readFileSync(resolve(PROJECT_ROOT, 'src/components/global/Footer.astro'), 'utf8')

  assert.match(footer, /<a href="\/guide\/">Guide<\/a>/)
})

test('Translation status is exposed in navigation, sidebar, and sitemap data', () => {
  const navigation = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-navigation.mjs'), 'utf8')
  const astroConfig = readFileSync(resolve(PROJECT_ROOT, 'astro.config.mjs'), 'utf8')
  const footer = readFileSync(resolve(PROJECT_ROOT, 'src/components/global/Footer.astro'), 'utf8')
  const searchEntries = readFileSync(
    resolve(PROJECT_ROOT, 'src/data/guide-search-entries.ts'),
    'utf8',
  )

  assert.match(navigation, /title: 'Translations'/)
  assert.match(navigation, /href: '\/guide\/translations\/'/)
  assert.match(navigation, /English, French, Chinese, Ukrainian, and Latin American Spanish/)
  assert.match(astroConfig, /slug: 'guide\/translations'/)
  assert.match(footer, /href: '\/guide\/translations\/'/)
  assert.match(
    searchEntries,
    /"id": "guide-translations-status"[\s\S]*?"url": "\/guide\/translations\/"/,
  )
})

test('Community translations are not declared as equivalent hreflang alternates', () => {
  const mainHead = readFileSync(resolve(PROJECT_ROOT, 'src/layouts/Layout.astro'), 'utf8')
  const starlightHead = readFileSync(
    resolve(PROJECT_ROOT, 'src/components/starlight/Head.astro'),
    'utf8',
  )

  assert.doesNotMatch(mainHead, /hreflang/i)
  assert.doesNotMatch(starlightHead, /hreflang/i)
})


async function sitemapLinks() {
  const { getGuideSitemapSections, getMenuSitemapSections } = await import('./sitemap-sections.ts')
  return [...getMenuSitemapSections(), ...getGuideSitemapSections()].flatMap((section) => [...section.essentials, ...section.links])
}

test('HTML sitemap exposes Loop & Graph Engineering', async () => {
  const links = await sitemapLinks()
  assert.ok(links.some((link) => link.href === '/guide/loop-graph-engineering/' && /Loop & Graph Engineering/.test(link.label)))
})

test('RSS feed includes the loop and graph engineering page', () => {
  const rssEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/rss-entries.ts'), 'utf8')

  assert.match(rssEntries, /title: 'Loop & Graph Engineering'/)
  assert.match(rssEntries, /https:\/\/cc\.bruniaux\.com\/guide\/loop-graph-engineering\//)
})

test('Subscription Strategy stays exposed across landing discovery surfaces', async () => {
  const links = await sitemapLinks()
  const rssEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/rss-entries.ts'), 'utf8')
  const searchEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-search-entries.ts'), 'utf8')
  const contentEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-content-entries.ts'), 'utf8')

  assert.ok(links.some((link) => link.href === '/guide/subscription-strategy/' && /^Subscription Strategy/.test(link.label)))
  assert.match(rssEntries, /title: 'Subscription Strategy at Team Scale'/)
  assert.match(rssEntries, /https:\/\/cc\.bruniaux\.com\/guide\/subscription-strategy\//)
  assert.match(searchEntries, /"id": "guide-subscription-strategy-guide"/)
  // The rendered heading id is "tldr" (github-slugger drops ";"), see CX-01.
  assert.match(contentEntries, /"url": "\/guide\/subscription-strategy\/#tldr"/)
})

test('AI coding cost controls stay exposed across landing discovery surfaces', () => {
  const navigation = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-navigation.mjs'), 'utf8')
  const rssEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/rss-entries.ts'), 'utf8')
  const searchEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-search-entries.ts'), 'utf8')
  const contentEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-content-entries.ts'), 'utf8')

  assert.match(navigation, /AI Unit Economics[\s\S]*?three-level routing[\s\S]*?progressive spend controls/)
  assert.match(navigation, /API Gateway[\s\S]*?progressive spend policy[\s\S]*?terminal budgets/)
  assert.match(rssEntries, /title: 'AI Coding Cost Controls at Scale'/)
  assert.match(rssEntries, /https:\/\/cc\.bruniaux\.com\/guide\/ai-unit-economics\//)
  assert.match(
    searchEntries,
    /"id": "guide-ai-unit-economics-routing-levels"[\s\S]*?"url": "\/guide\/ai-unit-economics\/#route-by-complexity"/,
  )
  assert.match(
    searchEntries,
    /"id": "guide-api-gateway-progressive-spend-policy"[\s\S]*?"url": "\/guide\/api-gateway\/#31-progressive-spend-policy-for-interactive-users"/,
  )
  assert.match(contentEntries, /"url": "\/guide\/ai-unit-economics\/#3-the-real-cost-reduction-levers"/)
})

test('Announcement banner keeps at most four links, rotates its id, and features the year in review', () => {
  const banner = readFileSync(resolve(PROJECT_ROOT, 'src/components/global/AnnouncementBanner.astro'), 'utf8')
  const linkCount = (banner.match(/class=\"ann-(link|feature)\"/g) ?? []).length

  assert.equal(linkCount, 4)
  assert.match(banner, /const BANNER_ID = 'banner-december-2026-13'/)
  assert.match(banner, /<span class="ann-badge">DEC 2026<\/span>/)
  assert.match(banner, /<span class="ann-badge ann-badge--new">New<\/span>/)
  // The featured link stays visible on narrow screens; the others hide below 640px.
  assert.match(banner, /<a href="\/claude-2026\/" class="ann-feature">/)
  assert.match(banner, /href="\/guide\/workflows\/code-review\/#claude-ship-ship-and-steward" class="ann-link">Claude Ship<\/a>/)
  assert.match(banner, /href="\/guide\/security-hardening\/#december-2026-review" class="ann-link">Security review<\/a>/)
  assert.match(banner, /href="\/changelog\/" class="ann-link">Changelog<\/a>/)
})

test('Translation status stays exposed across landing discovery surfaces', () => {
  const navigation = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-navigation.mjs'), 'utf8')
  const rssEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/rss-entries.ts'), 'utf8')
  const searchEntries = readFileSync(resolve(PROJECT_ROOT, 'src/data/guide-search-entries.ts'), 'utf8')

  assert.match(navigation, /href: '\/guide\/translations\/'/)
  assert.match(rssEntries, /title: 'Translations and Language Status'/)
  assert.match(rssEntries, /https:\/\/cc\.bruniaux\.com\/guide\/translations\//)
  assert.match(searchEntries, /"id": "guide-translation-status-guide"/)
})

test('WP12 exposes the different FR and EN PDF page counts', () => {
  const whitepapers = readFileSync(resolve(PROJECT_ROOT, 'src/data/whitepapers-data.ts'), 'utf8')
  const page = readFileSync(resolve(PROJECT_ROOT, 'src/pages/whitepapers/index.astro'), 'utf8')

  assert.match(whitepapers, /num: '12',[\s\S]*?pages: 34,[\s\S]*?pagesEn: 26,/)
  assert.match(page, /wp\.pagesEn.*?EN.*?wp\.pages.*?FR/)
})
