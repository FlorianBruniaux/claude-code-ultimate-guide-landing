import assert from 'node:assert/strict'
import test from 'node:test'
import { Window } from 'happy-dom'
import { hasDist, page } from './dist.ts'

const origin = process.env.SEO_TEST_ORIGIN

test('downloads emails both full-guide editions before offering self-study and team training', { skip: !origin && !hasDist }, async () => {
  const html = origin ? await (await fetch(new URL('/downloads/', origin))).text() : page('/downloads/')
  assert.ok(html, 'downloads page is rendered')
  const window = new Window()
  window.document.write(html)
  const document = window.document
  assert.match(document.title, /Claude Code.*PDF.*EPUB/, 'the search title identifies the guide and its offline formats')
  const hero = document.querySelector('.download-hero')
  assert.match(hero?.querySelector('h1')?.textContent ?? '', /Claude Code/, 'the main heading identifies the guide')
  const introduction = hero?.querySelector('.tagline')?.textContent ?? ''
  assert.match(introduction, /PDF.*EPUB/, 'the introduction states the available formats')
  assert.match(introduction, /by email/, 'the introduction discloses email delivery before the forms')
  const jump = document.querySelector('.download-collections a[lang="fr"][href="#language-fr"]')
  assert.match(jump?.textContent ?? '', /Édition française/)
  assert.equal(document.querySelector('#language-fr')?.getAttribute('tabindex'), '-1')
  const downloads = [...document.querySelectorAll('form.guide-form')]
  assert.deepEqual(downloads.map(form => form.getAttribute('data-stable-id')), ['ultimate-guide.en', 'ultimate-guide.fr'], 'each language edition is emailed through its stable ID')
  assert.deepEqual(downloads.map(form => form.getAttribute('data-epub-path')), ['/ebooks/epub/en/ultimate-guide.epub', '/ebooks/epub/fr/ultimate-guide.epub'])
  for (const form of downloads) {
    assert.ok(form.querySelector('input[type="email"][required]'), 'the email field is required')
    const fr = form.getAttribute('data-lang') === 'fr'
    const followup = form.parentElement?.querySelector('[data-after-guide][hidden]')
    assert.ok(followup && !form.contains(followup), 'optional resources stay hidden until acceptance')
    const links = [...followup.querySelectorAll('a')]
    assert.deepEqual(links.map(link => link.getAttribute('href')), [
      'https://www.florian.bruniaux.com/' + (fr ? 'fr/bibliotheque/' : 'library/'),
      'https://cowork.bruniaux.com/' + (fr ? 'fr/' : '') + 'whitepapers/#wp-00',
    ])
    assert.match(links[1].textContent, /Cowork.*PDF/)
    assert.equal(followup.querySelectorAll('form, .btn-primary').length, 0)
    assert.deepEqual([...form.querySelectorAll('input[type="radio"]')].map(input => input.getAttribute('value')), ['pdf', 'epub'], 'readers choose PDF or EPUB')
  }
  assert.equal(document.querySelectorAll('main a[href*="/releases/download/"]').length, 0, 'no direct release asset link remains')
  const next = document.querySelector('[aria-labelledby="after-download-title"]')
  assert.ok(next, 'readers can choose a next step after downloading')
  assert.ok(downloads.at(-1)!.compareDocumentPosition(next) & 4, 'the download forms remain before the optional next steps')
  assert.ok(next.querySelector('a[href="/learning/"]'), 'self-study opens the existing learning paths')
  const training = [...next.querySelectorAll('.next-paths a')].filter(link => link.getAttribute('href')?.startsWith('https://www.florian.bruniaux.com/'))
  assert.equal(training.length, 2, 'one team training destination per language')
  assert.deepEqual(training.map(link => new URL(link.getAttribute('href')!).pathname), ['/services/training/', '/fr/prestations/formation/'])
  for (const link of training) {
    const url = new URL(link.getAttribute('href')!)
    assert.equal(url.hash, '#training-in-house', 'the reader lands on the team training offer')
    assert.deepEqual(Object.fromEntries(url.searchParams), { utm_source: 'cc-guide', utm_medium: 'cta', utm_campaign: 'consulting', utm_content: 'downloads' })
  }
  assert.equal(next.querySelectorAll('.btn-primary').length, 0, 'optional paths do not compete with the download forms')
  const more = next.querySelector('.more-resources')
  assert.ok(more && next.querySelector('.next-paths')!.compareDocumentPosition(more) & 4, 'related resources follow self-study and training')
  for (const [lang, cowork, library] of [
    ['en', 'https://cowork.bruniaux.com/whitepapers/#wp-01', 'https://www.florian.bruniaux.com/library/'],
    ['fr', 'https://cowork.bruniaux.com/fr/whitepapers/#wp-01', 'https://www.florian.bruniaux.com/fr/bibliotheque/'],
  ]) {
    const links = [...more.querySelectorAll(`[lang="${lang}"] a`)]
    assert.deepEqual(links.map(a => a.getAttribute('href')), [cowork, library], 'localized direct links preserve attribution')
    assert.match(links[0].textContent, /Cowork.*(email|e-mail)/i)
    assert.match(links[1].textContent, lang === 'fr' ? /bibliothèque/i : /library/i)
  }
  window.happyDOM.abort()
})

test('home offers Cowork prompts in both languages before the three Claude Code paths', { skip: !origin && !hasDist }, async () => {
  const html = origin ? await (await fetch(new URL('/', origin))).text() : page('/')
  assert.ok(html)
  const window = new Window()
  window.document.write(html)
  const start = window.document.querySelector('#start-here')
  assert.ok(start)
  const links = [...start.querySelectorAll('a')]
  assert.equal(links.length, 5)
  for (const [index, lang, prefix, label] of [
    [0, 'en', '', /Cowork.*PDF by email/i],
    [1, 'fr', 'fr/', /Cowork.*PDF par e-mail/i],
  ] as const) {
    const link = links[index]
    assert.equal(link.getAttribute('href'), `https://cowork.bruniaux.com/${prefix}whitepapers/#wp-01`)
    assert.equal(link.getAttribute('lang'), lang)
    assert.equal(link.getAttribute('hreflang'), lang)
    assert.match(link.textContent, label)
  }
  assert.equal(start.querySelectorAll('.path-grid .path-card').length, 3)
  window.happyDOM.abort()
})

test('whitepaper readers can choose a technical card pack without losing the reading paths', { skip: !origin && !hasDist }, async () => {
  const html = origin ? await (await fetch(new URL('/whitepapers/', origin))).text() : page('/whitepapers/')
  assert.ok(html)
  const window = new Window()
  window.document.write(html)
  const paths = window.document.querySelector('#paths')
  assert.ok(paths)
  assert.ok(paths.querySelector('a[href="#wp-07"]'))
  assert.ok(paths.querySelector('a[href="#wp-01"]'))
  for (const [lang, path, label] of [
    ['en', 'library', 'EN · ZIP by email'],
    ['fr', 'fr/bibliotheque', 'FR · ZIP par e-mail'],
  ]) {
    const link = paths.querySelector(`a[lang="${lang}"][hreflang="${lang}"]`)
    assert.ok(link)
    assert.equal(link.getAttribute('href'), `https://www.florian.bruniaux.com/${path}/#claude-code-recap-t`)
    assert.equal(link.textContent, lang.toUpperCase() + ' · ZIP')
    assert.ok(link.getAttribute('aria-label')?.startsWith(label))
    assert.match(link.closest('article')?.textContent ?? '', /sent by email/i)
  }
  window.happyDOM.abort()
})

test('the resource catalog exposes the library and ungated Cowork guide without a form', { skip: !origin && !hasDist }, async () => {
  const html = origin ? await (await fetch(new URL('/resources/', origin))).text() : page('/resources/')
  const window = new Window()
  window.document.write(html)
  for (const lang of ['en', 'fr']) {
    const links = window.document.querySelectorAll(`.related-library [lang="${lang}"] a`)
    assert.deepEqual([...links].map(link => link.getAttribute('href')), [
      'https://www.florian.bruniaux.com/' + (lang === 'fr' ? 'fr/bibliotheque/' : 'library/'),
      'https://cowork.bruniaux.com/' + (lang === 'fr' ? 'fr/' : '') + 'whitepapers/#wp-00',
    ])
  }
  window.happyDOM.abort()
})
