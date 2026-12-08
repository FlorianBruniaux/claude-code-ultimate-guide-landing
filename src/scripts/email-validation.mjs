// Keep this module and its fixtures identical in the portfolio and both guide landings.
// HTML pattern uses the same Unicode Sets syntax as the server's RegExp.
const mailboxAtom = "[a-zA-Z0-9!#$%&'*+\\x2f=?^_`\\x7b-\\x7e\\x2d]+"
const domainLabel = '[a-zA-Z0-9](?:[a-zA-Z0-9\\x2d]{0,61}[a-zA-Z0-9])?'
const topLevelDomain = '[a-zA-Z](?:[a-zA-Z0-9\\x2d]{0,61}[a-zA-Z0-9])'

export const emailPattern = `(?=.{1,254}$)(?=.{1,64}@)${mailboxAtom}(?:\\.${mailboxAtom})*@(?:${domainLabel}\\.)+${topLevelDomain}`
const syntax = new RegExp(`^(?:${emailPattern})$`, 'v')

export function isEmailSyntax(value) {
  return typeof value === 'string' && syntax.test(value)
}

/**
 * Keep a rejected address editable and use the browser's accessible error UI.
 * @param {HTMLFormElement} form
 * @param {number} status
 * @param {unknown} data
 * @param {{ invalid: string, disposable: string }} messages
 * @param {string} [submittedEmail]
 */
export function reportEmailError(form, status, data, messages, submittedEmail) {
  if (status !== 400 || !data || typeof data !== 'object') return false
  const disposable = 'code' in data && data.code === 'EMAIL_DISPOSABLE'
  const invalid = 'error' in data && data.error === 'Invalid email address.'
  if (!disposable && !invalid) return false
  /** @type {HTMLInputElement | null} */
  const input = form.querySelector('input[type="email"]')
  if (!input) return false
  if (submittedEmail !== undefined && input.value !== submittedEmail) return true
  input.setCustomValidity(disposable ? messages.disposable : messages.invalid)
  input.addEventListener('input', () => input.setCustomValidity(''), { once: true })
  input.reportValidity()
  return true
}
