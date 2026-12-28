import assert from 'node:assert/strict'
import test from 'node:test'
import { splitArchive } from '../../plugins/changelog-archive.mjs'

const anchor = '3460---2026-11-22'
const notes = '<article class="release compact"><details><summary>More</summary>A &amp; B</details></article>'
const fallback = '<a href="https://github.com/#' + anchor + '">Read on GitHub</a>'
const entry = '<details class="archive-entry" id="' + anchor + '"><summary>v3.46.0</summary>' + fallback
  + '<template data-release-body="' + anchor + '">' + notes + '</template></details>'

test('keeps the release fragment, summary and fallback without inlining archived notes', () => {
  const saved = new Map<string, string>()
  const html = splitArchive('<article id="unreleased">Latest</article>' + entry,
    (key: string, value: string) => saved.set(key, value))
  const [name] = saved.keys()
  assert.equal(saved.size, 1)
  assert.deepEqual(JSON.parse(saved.get(name)!), { anchor, html: notes })
  assert.ok(html.includes('id="unreleased">Latest'))
  assert.ok(html.includes('id="' + anchor + '"'))
  assert.ok(html.includes('<summary>v3.46.0</summary>' + fallback))
  assert.ok(html.includes('data-archive="/changelog/entries/' + name + '"'))
  assert.ok(!html.includes(notes))
})

test('changes asset name only when rendered notes change', () => {
  const names: string[] = []
  for (const html of [entry, entry.replace('v3.46.0', 'Older'), entry.replace('More', 'Changes')]) {
    splitArchive(html, (key: string) => names.push(key))
  }
  assert.equal(names[0], names[1])
  assert.notEqual(names[1], names[2])
})

test('fails a build with missing notes, duplicate keys, unsafe names or a dropped template', () => {
  for (const html of [entry.replace(notes, ''), entry + entry, entry.replaceAll(anchor, '../etc'),
    entry.replace('data-release-body', 'data-missing')]) {
    assert.throws(() => splitArchive(html, () => {}), /changelog/)
  }
})
