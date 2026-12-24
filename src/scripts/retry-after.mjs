/** @param {string | null} value */
export function retrySeconds(value, now = Date.now()) {
  const raw = value?.trim() ?? ''
  const seconds = /^\d+$/.test(raw) ? Math.max(1, Number(raw))
    : raw.endsWith(' GMT') ? Math.ceil((Date.parse(raw) - now) / 1000) : NaN
  // A platform-generated 429 may omit the header. Avoid timer overflow.
  return seconds > 0 && seconds <= 2147483 ? seconds : 60
}

/**
 * Wait for a manual retry. Never resubmit or change any form values.
 * @param {Response} response
 * @param {HTMLButtonElement} button
 * @param {HTMLElement} status
 * @param {boolean} fr
 */
export function beginRetryWait(response, button, status, fr) {
  const seconds = retrySeconds(response.headers.get('Retry-After'))
  button.disabled = true
  button.dataset.retryWait = 'true'
  status.textContent = fr
    ? 'Trop de demandes. Réessayez dans ' + seconds + ' s. Votre saisie est conservée.'
    : 'Too many requests. Try again in ' + seconds + ' s. Your entries are still here.'

  function unlock() {
    delete button.dataset.retryWait
    button.disabled = false
  }
  const timer = setTimeout(() => {
    unlock()
    status.textContent = fr ? 'Vous pouvez réessayer maintenant.' : 'You can try again now.'
  }, seconds * 1000)
  return () => {
    clearTimeout(timer)
    unlock()
  }
}
