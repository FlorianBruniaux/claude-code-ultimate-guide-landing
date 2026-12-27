import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { Window } from 'happy-dom'
import { guideRequest } from './guide-request.mjs'
import { beginRetryWait } from './retry-after.mjs'
import { reportEmailError } from './email-validation.mjs'

const now = Date.UTC(2026, 11, 24)
for (const [page, lang, retry, seconds] of [
  ['downloads', 'fr', '3', 3],
  ['whitepapers', 'en', new Date(now + 4_000).toUTCString(), 4],
  ['whitepapers', 'fr', null, 60],
  ['downloads', 'en', 'bad', 60],
] as const) {
  test(`${page} ${lang}: a 429 retains the form until a manual retry`, async t => {
    const source = readFileSync(new URL(`../pages/${page}/index.astro`, import.meta.url), 'utf8')
    assert.match(source, /class="retry-status" role="status"/)
    const script = source.split('<script>')[1]!.split('</script>')[0]!
      .replace(/^\s*import .*$/gm, '').replaceAll('import.meta.env.', 'env.')
    const window = new Window()
    const { document, localStorage } = window
    const wp = page === 'whitepapers'
    document.body.innerHTML = `<div>
      <form class="${wp ? 'subscribe-form' : 'guide-form'}" data-lang="${lang}" data-wp="1"
        data-stable-id="guide" data-file-en="guide.en" data-file-fr="guide.fr">
        <input name="firstname" value="Reader"><input name="email" value="reader@example.test">
        <input name="linkedin"><input type="radio" name="lang-1" value="${lang}" checked>
        <input type="radio" name="format-${wp ? 1 : lang}" value="epub" checked>
        <button class="submit-btn"></button><span class="retry-status" role="status"></span>
      </form>
      <div class="form-success hidden"><span lang="en"></span><span lang="fr" hidden></span></div>
      ${wp ? '<div data-next-step lang="en" hidden></div><div data-next-step lang="fr" hidden></div>' : ''}
      <div class="form-error hidden"></div>
    </div>`
    const form = document.querySelector('form')!
    const submit = () => form.dispatchEvent(new window.Event('submit', { cancelable: true }))
    const button = form.querySelector('button')!
    const status = form.querySelector('.retry-status')!
    const requests: string[] = []
    const events: string[] = []
    Object.assign(window, { gtag: (_: string, name: string) => events.push(name) })
    const fetch = async (_url: string, init: RequestInit) => {
      requests.push(String(init.body))
      return requests.length === 1
        ? new Response('Rate limited', { status: 429, headers: retry ? { 'Retry-After': retry } : {} })
        : Response.json({ success: true })
    }
    t.mock.timers.enable({ apis: ['Date', 'setTimeout', 'setInterval'], now })
    runInNewContext(stripTypeScriptTypes(script), {
      document, window, localStorage, env: {}, URLSearchParams, fetch, reportEmailError, beginRetryWait, guideRequest,
    })
    submit()
    submit()
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(requests.length, 1)
    assert.deepEqual(events, ['guide_request_attempt', 'guide_request_rate_limited'])
    assert.equal(form.classList.contains('hidden'), false)
    assert.equal(localStorage.getItem('cc-subscriber'), null)
    assert.equal(document.querySelector('[data-next-step]:not([hidden])'), null)
    assert.equal(status.getAttribute('lang'), lang)
    assert.match(status.textContent ?? '', lang === 'fr' ? /Trop de demandes/ : /Too many requests/)
    assert.ok(status.textContent?.includes(`${seconds} s`))
    assert.equal(button.disabled, true)
    t.mock.timers.tick(seconds * 1000 - 1)
    submit()
    assert.equal(requests.length, 1)
    assert.equal(button.disabled, true)
    t.mock.timers.tick(1)
    assert.equal(button.disabled, false)
    assert.match(status.textContent ?? '', lang === 'fr' ? /réessayer maintenant/ : /try again now/)
    assert.equal(requests.length, 1)
    submit()
    await new Promise(resolve => setImmediate(resolve))
    submit()
    assert.equal(requests.length, 2)
    assert.deepEqual(events, [
      'guide_request_attempt', 'guide_request_rate_limited',
      'guide_request_attempt', 'guide_request_accepted', 'ebook_subscribe',
    ])
    assert.equal(requests[1], requests[0])
    assert.equal(localStorage.getItem('cc-subscriber'), '1')
    if (wp) {
      for (const selector of ['.form-success:not(.hidden) [lang]', '[data-next-step]']) {
        const visible = document.querySelectorAll(selector + ':not([hidden])')
        assert.deepEqual([...visible].map(item => item.getAttribute('lang')), [lang])
      }
    }
  })
}
