import assert from 'node:assert/strict'
import test from 'node:test'
import { isEmailSyntax } from './email-validation.mjs'

for (const [email, expected] of [
  ['', false], ['adresse-invalide', false], ['a@b', false], ['a@b.c', false],
  ['bad..dots@duck.com', false], ['.bad@example.com', false], ['bad.@example.com', false],
  ['a@-relay.duck.com', false], ['a@relay..duck.com', false], ['a@relay_.com', false],
  ['Name <reader@example.com>', false], ['reader@example.com\n', false],
  ['a'.repeat(65) + '@example.com', false], ['a@' + 'b'.repeat(64) + '.com', false],
  ['a'.repeat(64) + '@' + ('b'.repeat(62) + '.').repeat(3) + 'com', false],
  ['dd@dd.com', true], ['reader+Notes@EXAMPLE.COM', true], ['a@b.cc', true],
  ['reader@duck.com', true], ['reader@private.icloud.com', true],
  ['reader@xn--bcher-kva.example', true], ['reader@studio.example.test', true],
  ["o'connor@example.com", true], ['tag{one}|two~@example.com', true],
] as const) {
  test('email syntax: ' + JSON.stringify(email), () => {
    assert.equal(isEmailSyntax(email), expected)
  })
}

import { Window } from 'happy-dom'
import { reportEmailError } from './email-validation.mjs'

test('a server email rejection keeps the entered fields and clears when the address is edited', () => {
  const window = new Window()
  window.document.body.innerHTML = '<form><input name="firstname" value="Reader"><input type="email" value="reader@mailinator.com"></form>'
  const form = window.document.querySelector('form')!
  const input = form.querySelector('input[type=email]') as unknown as HTMLInputElement
  assert.equal(reportEmailError(form as unknown as HTMLFormElement, 400, { code: 'EMAIL_DISPOSABLE' }, {
    invalid: 'Invalid address', disposable: 'Use a durable address',
  }), true)
  assert.equal(input.validationMessage, 'Use a durable address')
  assert.equal(input.value, 'reader@mailinator.com')
  assert.equal((form.querySelector('input[name=firstname]') as unknown as HTMLInputElement).value, 'Reader')
  input.value = 'reader@duck.com'
  input.dispatchEvent(new window.Event('input') as unknown as Event)
  assert.equal(input.checkValidity(), true)
})

test('unrelated service errors do not mark the email as invalid', () => {
  const window = new Window()
  window.document.body.innerHTML = '<form><input type="email" value="reader@duck.com"></form>'
  const form = window.document.querySelector('form')!
  assert.equal(reportEmailError(form as unknown as HTMLFormElement, 503, { error: 'unavailable' }, {
    invalid: 'Invalid address', disposable: 'Use a durable address',
  }), false)
  assert.equal(form.checkValidity(), true)
})

test('a delayed rejection does not invalidate an address already corrected by the visitor', () => {
  const window = new Window()
  window.document.body.innerHTML = '<form><input type="email" value="reader@duck.com"></form>'
  const form = window.document.querySelector('form')!
  assert.equal(reportEmailError(form as unknown as HTMLFormElement, 400, { code: 'EMAIL_DISPOSABLE' }, {
    invalid: 'Invalid address', disposable: 'Use a durable address',
  }, 'reader@mailinator.com'), true)
  assert.equal(form.checkValidity(), true)
})
