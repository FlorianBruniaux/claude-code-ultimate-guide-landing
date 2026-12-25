import test from 'node:test'
import assert from 'node:assert/strict'
import { arrival, firstTouchFields, forgetArrival, lifetime, rememberArrival, savedArrival } from './first-touch.mjs'

test('accepts known sources only, ignores internal hops and does not copy URLs', () => {
  const page = (q = '', r = '') => arrival(q, r, 'cc.bruniaux.com')
  assert.equal(page('?utm_source=LinkedIn&email=private', 'https://google.fr/'), 'utm:linkedin')
  assert.equal(page('?utm_source=chatgpt.com'), 'utm:chatgpt')
  assert.equal(page('?utm_source=private', 'https://www.google.com/search?q=private'), 'ref:google')
  assert.equal(page('?utm_source=github', 'https://cc.bruniaux.com/guide/'), undefined)
  assert.equal(page('?utm_source=cc-guide'), undefined)
  assert.equal(arrival('?utm_source=cowork-guide', '', 'cowork.bruniaux.com'), undefined)
  assert.equal(page('?utm_source=cowork-guide'), 'utm:cowork-guide')
  assert.equal(page('?utm_source=google&utm_source=x'), undefined)
  for (const bad of ['https://google.com.bad.test/', 'https://name@github.com/', 'bad', 'file://google.com', 'https://cc.bruniaux.com/']) {
    assert.equal(page('', bad), undefined)
  }
  for (const bad of ['__proto__', 'ref:newsletter', 'utm:email@example.org', 'ref:https://google.com', ['ref:google']]) {
    assert.deepEqual(firstTouchFields(bad), {})
  }
})

test('fixed expiry, first touch wins, withdrawal, corrupt or unavailable storage', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis,'window')
  let raw = ''
  const storage = {
    getItem: () => raw,
    setItem: (_key: string, value: string) => { raw = value },
    removeItem: () => { raw = '' },
  }
  try {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: { sessionStorage: storage } })
    assert.deepEqual(rememberArrival('ref:google', 10), { at: 10, token: 'ref:google' })
    assert.deepEqual(rememberArrival('utm:github', 2000, 0), { at: 10, token: 'ref:google' })
    assert.equal(rememberArrival('utm:github', 100)?.token, 'ref:google')
    assert.equal(savedArrival(lifetime + 9)?.token, 'ref:google')
    assert.equal(savedArrival(lifetime + 10), undefined)
    assert.equal(raw, '')
    rememberArrival('ref:x', 20, 20, true)
    assert.equal(savedArrival(25)?.shareWithCowork, true)
    forgetArrival()
    assert.equal(savedArrival(25), undefined)
    raw = 'bad'
    assert.equal(rememberArrival('utm:linkedin', lifetime, 0), undefined)
    assert.equal(rememberArrival('utm:linkedin', 0, 1), undefined)
    assert.deepEqual(rememberArrival('ref:google', 5000, 1000), { at: 1000, token:'ref:google' })
    assert.equal(savedArrival(1000 + lifetime),undefined)
    raw = 'bad'
    assert.equal(savedArrival(25), undefined)
    raw = JSON.stringify({ at: 500, token: 'utm:linkedin' })
    assert.equal(savedArrival(25), undefined)
    storage.getItem = storage.setItem = () => { throw Error('denied') }
    assert.equal(rememberArrival('ref:google', 1), undefined)
  } finally {
    if (original) Object.defineProperty(globalThis, 'window', original)
    else Reflect.deleteProperty(globalThis, 'window')
  }
})
