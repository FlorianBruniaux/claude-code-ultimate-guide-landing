import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

// Extract only Astro-rendered templates. Do not re-parse or re-render Markdown
// in the browser. Versioned data files stay out of sitemaps and page routes.
export function splitArchive(html, save) {
  const anchors = new Set()
  const result = html.replace(/<template\b[^>]*\bdata-release-body="([\d-]+)"[^>]*>([\s\S]*?)<\/template>/g,
    (_, anchor, body) => {
      if (anchors.has(anchor) || !body.trim().startsWith('<article ') || !body.trim().endsWith('</article>')) {
        throw new Error(`Invalid changelog template: ${anchor}`)
      }
      anchors.add(anchor)
      const digest = createHash('sha256').update(body).digest('hex').slice(0, 16)
      const name = `${anchor}.${digest}.json`
      save(name, JSON.stringify({ anchor, html: body.trim() }))
      return `<template data-archive="/changelog/entries/${name}"></template>`
    })
  if (result.includes('data-release-body') || anchors.size !== (html.match(/<details\b[^>]*\barchive-entry\b/g) ?? []).length) {
    throw new Error('Incomplete changelog archive')
  }
  return result
}

export function changelogArchive() {
  return {
    name: 'changelog-archive',
    hooks: {
      'astro:build:generated': ({ dir }) => {
        const page = new URL('changelog/index.html', dir)
        const entries = new URL('changelog/entries/', dir)
        mkdirSync(entries, { recursive: true })
        const html = splitArchive(readFileSync(page, 'utf8'), (name, data) => {
          writeFileSync(new URL(name, entries), data)
        })
        writeFileSync(page, html)
      },
    },
  }
}
