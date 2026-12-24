// Only fixed categories and numeric HTTP statuses go to analytics. Never pass
// the request, referrer, response body or exception to the analytics bridge.
/**
 * @param {Window} view
 * @param {'downloads'|'whitepapers'|'recap_list'|'recap_card'|'design_waitlist'} surface
 * @param {() => Promise<Response>} send
 */
export async function guideRequest(view, surface, send) {
  function record(/** @type {string} */ name, status = 0) {
    try {
      const analytics = /** @type {Window & {gtag?: Function}} */ (view)
      analytics.gtag?.('event', name, {
        guide_form: surface,
        ...(status ? { http_status: String(status) } : {}),
      })
    } catch { /* Analytics must never affect delivery or the retry state. */ }
  }

  record('guide_request_attempt')
  let response
  try {
    response = await send()
  } catch (error) {
    record('guide_request_network_error')
    throw error
  }

  const { status } = response
  if (status === 429) {
    record('guide_request_rate_limited', status)
    return { response, data: null, accepted: false }
  }

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    record(status >= 500 ? 'guide_request_server_error' : 'guide_request_client_error', status)
  } else if (data?.success !== true || 'downloadUrl' in data) {
    // A development fallback can return a download URL without sending email.
    record('guide_request_invalid_response', status)
  } else {
    // One technical outcome per request. A single card form can request two ZIPs.
    record('guide_request_accepted', status)
    return { response, data, accepted: true }
  }
  return { response, data, accepted: false }
}
