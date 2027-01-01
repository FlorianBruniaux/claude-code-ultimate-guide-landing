import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'

const codeBlock = /<div class="expressive-code">(?:<link[^>]*><script[^>]*><\/script>)?<figure\b[\s\S]*?<\/figure><\/div>/g
const headingPermalink = /(<div class="sl-heading-wrapper level-h[2-6]"><h([2-6]) id="[^"]+"[^>]*>[\s\S]*?<\/h\2>)<a class="sl-anchor-link" href="#[^"]+"><span aria-hidden="true" class="sl-anchor-icon">(<svg[^>]*>[\s\S]*?<\/svg>)<\/span><span class="sr-only" data-pagefind-ignore="">[\s\S]*?<\/span><\/a>/g
const mermaidSvg = /(<div class="mermaid-(?:light|dark)">)(<svg class="diagram-svg"[^>]*>[\s\S]*?<\/svg>)(<\/div>)/g

function digest(value) {
  return createHash('sha256').update(value).digest('hex').slice(0, 12)
}

function compactTableCells(html) {
  // Adjacent cell and row tags imply the preceding cell's end in HTML.
  return html.replace(/<table\b[\s\S]*?<\/table>/g, table =>
    table.replace(/<\/(?:td|th)>(?=<(?:td\b|th\b|\/tr>))/g, ''))
}

function externalDiagram(assets, svg) {
  const viewBox = svg.match(/^[^>]+ viewBox="([^"]+)"/)?.[1]?.split(/\s+/).map(Number)
  if (/<a\b/i.test(svg) || !viewBox || viewBox.length !== 4 || !(viewBox[2] > 0) || !(viewBox[3] > 0)) return svg
  // Mermaid's root may carry its own class after the injected class used by the site.
  const xml = svg.replace(/^<svg class="diagram-svg"([^>]*?) class="[^"]*"/, '<svg class="diagram-svg"$1')
  const file = `fr-guide-diagram-${digest(xml)}.svg`
  assets.set(file, xml)
  const role = svg.match(/^[^>]+ aria-roledescription="([^"]+)"/)?.[1]
  const label = { 'flowchart-v2': 'Diagramme de flux', sequence: 'Diagramme de séquence', class: 'Diagramme de classes' }[role] ?? 'Diagramme du guide'
  return `<a href="/${file}"><img class="diagram-svg" src="/${file}" width="${Math.ceil(viewBox[2])}" height="${Math.ceil(viewBox[3])}" alt="${label}" loading="lazy" decoding="async"></a>`
}

export function compactFrenchGuideHtml(html) {
  let icon
  const syntax = []
  const diagrams = new Map()
  const compact = html.replace(codeBlock, (block) => {
    const source = block.match(/ data-code="([^"]*)"/)?.[1]
    if (source === undefined) return block

    // Expressive Code escapes attribute values, but leaves literal '<' alone.
    const code = source.replaceAll('\x7f', '\n').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    syntax.push(block.match(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/)?.[1] ?? null)
    const title = block.match(/<span class="title">([^<]+)<\/span>/)?.[1]
    const language = block.match(/ data-language="([\w+-]+)"/)?.[1]
    const example = `<code${language ? ` data-language="${language}"` : ''}>${code}</code>`
    return title
      ? `<figure class="fr-guide-code"><figcaption>${title}</figcaption><pre>${example}</pre></figure>`
      : `<pre class="fr-guide-code">${example}</pre>`
  }).replace(headingPermalink, (original, heading, level, svg) => {
    icon ??= svg
    // Keep the heading ID and native TOC destinations in the HTML. The script
    // re-creates the duplicated heading controls using those existing IDs.
    return svg === icon ? heading : original
  }).replace(mermaidSvg, (_, start, svg, end) => start + externalDiagram(diagrams, svg) + end)

  const palette = JSON.stringify(syntax)
  const paletteFile = `fr-guide-syntax-${digest(palette)}.json`
  return {
    html: compactTableCells(compact).replace('</head>', `<link rel="stylesheet" href="/fr-guide-compact.css"><script defer src="/fr-guide-copy.js" data-syntax="/${paletteFile}"></script></head>`),
    icon: icon?.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '),
    palette,
    paletteFile,
    diagrams,
  }
}

export function compactFrenchGuide() {
  return {
    name: 'compact-french-guide',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const path = new URL('guide/ultimate-guidefr/index.html', dir)
        const source = await readFile(path, 'utf8')
        const { html, icon, palette, paletteFile, diagrams } = compactFrenchGuideHtml(source)
        if (!icon || !html.includes('class="fr-guide-code"')) throw new Error('French guide output no longer has the expected code and heading markup')
        const bytes = Buffer.byteLength(html)
        if (bytes >= 2_000_000) throw new Error(`French guide exceeds its 2 MB HTML budget: ${bytes} bytes`)
        await writeFile(new URL('fr-guide-anchor.svg', dir), icon)
        await Promise.all([...diagrams].map(([file, xml]) => writeFile(new URL(file, dir), xml)))
        await writeFile(new URL(paletteFile, dir), palette)
        await writeFile(path, html)
        logger.info(`French guide HTML: ${Buffer.byteLength(source)} → ${Buffer.byteLength(html)} bytes`)
      },
    },
  }
}
