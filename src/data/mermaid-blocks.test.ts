import assert from 'node:assert/strict'
import { test } from 'node:test'
import { writeFileSync } from 'node:fs'

// Replace only the external process. SVG processing and Markdown conversion stay real.
let failedTheme = 'dark'
const { renderSVG } = await import('../../scripts/lib/render-mermaid.mjs')
const { renderMermaidBlocks } = await import('../../scripts/lib/render-mermaid-blocks.mjs')
const render = (code: string, id: string, theme: string) => renderSVG(code, id, theme, 30000,
  (_command: string, args: string[]) => {
    if (args[args.indexOf('-t') + 1] === failedTheme) throw new Error('test theme render failed')
    writeFileSync(args[args.indexOf('-o') + 1], '<svg id="my-svg"><text>Rendered chart</text></svg>')
  })
const markdown = '# Example\n\n```mermaid\ngraph TD; A-->B\n```\n'

test('stops guide generation when either Mermaid theme fails', () => {
  for (const theme of ['dark', 'neutral']) {
    failedTheme = theme
    assert.throws(() => renderMermaidBlocks(markdown, 'theme-failure', render), /both themes are required/)
  }
})

test('replaces the Mermaid block only when both themes render', () => {
  failedTheme = ''
  const output = renderMermaidBlocks(markdown, 'theme-success', render)
  assert.ok(output.includes('<div class="mermaid-light"><svg'))
  assert.ok(output.includes('<div class="mermaid-dark"><svg'))
  assert.ok(!output.includes('```mermaid'))
})
