import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const ROOT = join(import.meta.dirname, '..', '..')
const LLMS_PATH = join(ROOT, 'public', 'llms.txt')
const PAGES_DIR = join(ROOT, 'src', 'pages')
const SITE = 'https://cc.bruniaux.com'

const llms = readFileSync(LLMS_PATH, 'utf8')

function topLevelRoutes(): string[] {
  return readdirSync(PAGES_DIR, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .filter(entry => existsSync(join(PAGES_DIR, entry.name, 'index.astro')))
    .map(entry => entry.name)
}

test('public/llms.txt is the only llms.txt index in the repository', () => {
  assert.equal(existsSync(join(ROOT, 'llms.txt')), false)
})

test('every top-level landing page is linked from public/llms.txt', () => {
  const missing = topLevelRoutes().filter(route => !llms.includes(`${SITE}/${route}/`))
  assert.deepEqual(missing, [])
})

test('every non-guide landing URL in public/llms.txt has a page source', () => {
  const urls = [...llms.matchAll(/https:\/\/cc\.bruniaux\.com\/([a-z0-9-]+)\/(?=[\s)]|$)/g)]
    .map(match => match[1])
    .filter(route => route !== 'guide')
  const orphans = urls.filter(route => !existsSync(join(PAGES_DIR, route, 'index.astro')))
  assert.deepEqual(orphans, [])
})
