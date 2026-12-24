import assert from 'node:assert/strict'
import test from 'node:test'
import { guideRequest } from './guide-request.mjs'

const secret = 'reader@example.test'
for (const [status, payload, outcome] of [
  [200, { success: true }, 'accepted'],
  [200, { success: true, downloadUrl: secret }, 'invalid_response'],
  [200, { success: false }, 'invalid_response'],
  [200, { success: 'true' }, 'invalid_response'],
  [200, '<html>maintenance</html>', 'invalid_response'],
  [204, null, 'invalid_response'],
  [400, { error: secret }, 'client_error'],
  [429, 'not json', 'rate_limited'],
  [503, { success: true }, 'server_error'],
] as const) {
  test(`one request outcome, status ${status}, ${outcome}, ${typeof payload}`, async () => {
    const events: unknown[][] = []
    const view = { gtag: (...args: unknown[]) => events.push(args) } as unknown as Window
    const response = new Response(typeof payload === 'string' || payload === null ? payload : JSON.stringify(payload), { status })
    const result = await guideRequest(view, 'whitepapers', async () => response)
    assert.equal(result.accepted, outcome === 'accepted')
    assert.deepEqual(events, [
      ['event', 'guide_request_attempt', { guide_form: 'whitepapers' }],
      ['event', 'guide_request_' + outcome, { guide_form: 'whitepapers', http_status: String(status) }],
    ])
  })
}

test('network failure preserves the original error without tracking exception text', async () => {
  const events: unknown[][] = []
  const view = { gtag: (...args: unknown[]) => events.push(args) } as unknown as Window
  const error = new Error(secret)
  await assert.rejects(guideRequest(view, 'downloads', async () => { throw error }), error)
  assert.deepEqual(events, ['attempt', 'network_error'].map(name =>
    ['event', 'guide_request_' + name, { guide_form: 'downloads' }]))
})

test('missing or broken analytics cannot interrupt a request', async () => {
  for (const view of [{}, { gtag() { throw new Error('analytics unavailable') } }]) {
    const result = await guideRequest(view as Window, 'recap_card', async () => Response.json({ success: true }))
    assert.ok(result.accepted)
  }
})
