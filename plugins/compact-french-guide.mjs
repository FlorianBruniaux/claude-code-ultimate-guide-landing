import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'

const codeBlock = /<div class="expressive-code">(?:<link[^>]*><script[^>]*><\/script>)?<figure\b[\s\S]*?<\/figure><\/div>/g
const anchorIcon = /(<span aria-hidden="true" class="sl-anchor-icon">)(<svg[^>]*>[\s\S]*?<\/svg>)(<\/span>)/g

export function compactFrenchGuideHtml(html) {
  let icon
  const syntax = []
  const compact = html.replace(codeBlock, (block) => {
    const source = block.match(/ data-code="([^"]*)"/)?.[1]
    if (source === undefined) return block

    // Expressive Code escapes attribute values, but leaves literal '<' alone.
    const code = source.replaceAll('\x7f', '\n').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    syntax.push(block.match(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/)?.[1] ?? null)
    const title = block.match(/<span class="title">([^<]+)<\/span>/)?.[1]
    const language = block.match(/ data-language="([\w+-]+)"/)?.[1]
    return `<figure class="fr-guide-code">${title ? `<figcaption>${title}</figcaption>` : ''}<pre><code${language ? ` data-language="${language}"` : ''}>${code}</code></pre></figure>`
  }).replace(anchorIcon, (original, start, svg, end) => {
    icon ??= svg
    return svg === icon ? start + end : original
  })

  const palette = JSON.stringify(syntax)
  const paletteFile = `fr-guide-syntax-${createHash('sha256').update(palette).digest('hex').slice(0, 12)}.json`
  return {
    html: compact.replace('</head>', `<link rel="stylesheet" href="/fr-guide-compact.css"><script defer src="/fr-guide-copy.js" data-syntax="/${paletteFile}"></script></head>`),
    icon: icon?.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '),
    palette,
    paletteFile,
  }
}

export function compactFrenchGuide() {
  return {
    name: 'compact-french-guide',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const path = new URL('guide/ultimate-guidefr/index.html', dir)
        const source = await readFile(path, 'utf8')
        const { html, icon, palette, paletteFile } = compactFrenchGuideHtml(source)
        if (!icon || !html.includes('class="fr-guide-code"')) throw new Error('French guide output no longer has the expected code and heading markup')
        await writeFile(new URL('fr-guide-anchor.svg', dir), icon)
        await writeFile(new URL(paletteFile, dir), palette)
        await writeFile(path, html)
        logger.info(`French guide HTML: ${Buffer.byteLength(source)} → ${Buffer.byteLength(html)} bytes`)
      },
    },
  }
}
