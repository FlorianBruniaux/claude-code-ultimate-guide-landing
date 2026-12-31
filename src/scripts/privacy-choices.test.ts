import test from 'node:test'
import assert from 'node:assert/strict'
import { analyticsReferrer } from './analytics-referrer.mjs'
import { preferences } from './privacy-choices.mjs'

test('analytics gets the external origin only, never the landing query or private referral path', () => {
  const own = 'https://cc.bruniaux.com'
  for (const host of ['www.google.com', 'www.google.fr', 'www.bing.com', 'github.com', 'search.brave.com', 'yandex.ru']) {
    assert.equal(analyticsReferrer('https://' + host + '/private/?q=secret#token', own), 'https://' + host + '/')
  }
  for (const raw of ['', 'invalid', own + '/guide/', 'https://user:pass@google.fr/', 'file:///local', 'javascript:void(0)', 'https://local:9000']) {
    assert.equal(analyticsReferrer(raw, own), '')
  }
})

test('the two choices remain independent and bulk actions override checkbox state', () => {
  for (const analytics of [true, false]) for (const source of [true, false]) {
    assert.deepEqual(preferences('save', analytics, source), { analytics, source })
    assert.deepEqual(preferences('decline', analytics, source), { analytics: false, source: false })
    assert.deepEqual(preferences('allow', analytics, source), { analytics: true, source: true })
  }
})
