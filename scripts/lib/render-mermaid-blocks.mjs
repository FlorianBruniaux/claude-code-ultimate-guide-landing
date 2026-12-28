import { renderSVG, mmdcAvailable } from './render-mermaid.mjs'

export function renderMermaidBlocks(content, fileSlug, render = renderSVG) {
  if (!mmdcAvailable && render === renderSVG) throw new Error('Install the locked Mermaid CLI dependency before rebuilding guide content.')

  let blockIndex = 0
  return content.replace(/^```mermaid\n([\s\S]*?)^```/gm, (match, code) => {
    const id = `${fileSlug}-${blockIndex++}`
    const lightSvg = render(code.trim(), `${id}-light`, 'neutral')
    const darkSvg  = render(code.trim(), `${id}-dark`,  'dark')

    if (!lightSvg || !darkSvg) throw new Error(`Mermaid rendering incomplete for ${id}; both themes are required.`)

    return `<div class="mermaid-diagram">
<div class="mermaid-light">${lightSvg ?? ''}</div>
<div class="mermaid-dark">${darkSvg ?? ''}</div>
</div>`
  })
}
