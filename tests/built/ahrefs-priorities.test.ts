import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { resolve } from 'node:path'
import { compactFrenchGuideHtml } from '../../plugins/compact-french-guide.mjs'

const read = (file: string) => readFileSync(resolve('dist', file), 'utf8')

test('The guide index links to Cowork and loads no inline copies of the diagram assets', () => {
  assert.match(read('guide/index.html'), /<a href="\/guide\/cowork\/">Claude Code vs Cowork<\/a>/)
  assert.match(read('guide/cowork/index.html'), /rel="canonical"[^>]+https:\/\/cc.bruniaux.com\/guide\/cowork\//)
  const diagrams = read('diagrams/index.html')
  const assets = [...diagrams.matchAll(/data-svg-src="(\/diagram-assets\/[^"]+\.svg)"/g)]
  assert.ok(assets.length > 0)
  assert.equal(new Set(assets.map(([, href]) => href)).size, assets.length)
  assert.doesNotMatch(diagrams, /<svg class="diagram-svg"/)
  assert.ok(/<pre class="diagram-ascii\b/.test(diagrams))
  for (const [, href] of assets) assert.match(read(href.slice(1)), /^<svg\b/)
  assert.ok(Buffer.byteLength(diagrams) < 2_000_000)
  assert.doesNotMatch(read('sitemap-0.xml'), /\/diagram-assets\//)
})

test('The French guide keeps anchors and decoded examples within its HTML budget', () => {
  const french = read('guide/ultimate-guidefr/index.html')
  assert.match(french, /id="7-hooks"/)
  assert.match(french, /href="#7-hooks"/)
  assert.match(french, /src="\/fr-guide-copy\.js"/)
  assert.match(read('fr-guide-anchor.svg'), /xmlns="http:\/\/www.w3.org\/2000\/svg"/)
  assert.ok((french.match(/class="fr-guide-code"/g) ?? []).length > 500)
  assert.ok(Buffer.byteLength(french) < 2_000_000)
  assert.ok(!french.includes('class="sl-anchor-link"'), 'Heading IDs stay in HTML while permalink controls are recreated')
  const diagrams = [...french.matchAll(/src="(\/fr-guide-diagram-[a-f0-9]+\.svg)"/g)]
  assert.ok(diagrams.length > 0 && diagrams.length % 2 === 0)
  for (const [, href] of diagrams) assert.match(read(href.slice(1)), /^<svg\b/)
  const fixture = '<head></head><div class="expressive-code"><figure class="frame"><figcaption><span class="title">my &amp; file</span></figcaption><pre data-language="bash"></pre><button data-code="a <b>\x7f&#x22;quoted&#x22; &amp; literal"></button></figure></div>'
  assert.match(compactFrenchGuideHtml(fixture).html, /<figcaption>my &amp; file<\/figcaption><pre><code data-language="bash">a &lt;b&gt;\n&#x22;quoted&#x22; &amp; literal<\/code>/)
})

test('French HTML compaction leaves heading IDs and untitled example text in the document', () => {
  const icon = '<svg width="16" height="16"><path d="M0 0h8"/></svg>'
  const heading = '<div class="sl-heading-wrapper level-h2"><h2 id="référence">Référence</h2>'
  const permalink = `<a class="sl-anchor-link" href="#référence"><span aria-hidden="true" class="sl-anchor-icon">${icon}</span><span class="sr-only" data-pagefind-ignore="">Section titled “Référence”</span></a>`
  const block = '<div class="expressive-code"><figure class="frame"><pre data-language="bash"></pre><button data-code="a <b>\x7f&#x22;quoted&#x22;"></button></figure></div>'
  const html = compactFrenchGuideHtml(`<head></head>${heading}${permalink}</div>${block}`).html
  assert.ok(html.includes(heading + '</div>'))
  assert.ok(html.includes('<pre class="fr-guide-code"><code data-language="bash">a &lt;b&gt;\n&#x22;quoted&#x22;</code></pre>'))
})
