import { guideRequest } from './guide-request.mjs'

const gateForm = document.getElementById('content-gate-form')
const seriesId = gateForm?.dataset.series
const API_BASE = gateForm?.dataset.apiBase
const isDirectAccess = !gateForm
const LS_SUBSCRIBER = 'cc-subscriber'
const lsUnlockKey = (s) => `cc-unlocked-${s}`

function isUnlocked() {
  try {
    return localStorage.getItem(LS_SUBSCRIBER) === '1' ||
           localStorage.getItem(lsUnlockKey(seriesId)) === '1'
  } catch { return false }
}

const prose = document.getElementById('card-prose')
const contentGate = document.getElementById('content-gate')
const pdfBtn = document.getElementById('slug-pdf-btn')

function unlock() {
  // Reading online remains available after the request. PDF delivery stays in email.
  if (prose) prose.classList.remove('is-locked')
}

// Direct access cards: nothing to gate
if (!isDirectAccess) {
  if (isUnlocked()) {
    unlock()
  } else {
    // Apply locked state: truncate + blur prose
    if (prose) prose.classList.add('is-locked')
  }

  // FR/EN gate trigger buttons: pre-select lang, scroll to gate
  if (pdfBtn) {
    pdfBtn.querySelectorAll('.gate-lang-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang
        // Pre-select the corresponding radio
        const radio = document.getElementById(`gate-lang-${lang}`)
        if (radio) radio.checked = true
        // Sync active state on gate-lang-btn buttons in the form
        document.querySelectorAll('.gate-lang-btn').forEach(b => {
          b.classList.toggle('gate-lang-btn--active', b.dataset.lang === lang)
          b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false')
        })
        if (contentGate) {
          contentGate.scrollIntoView({ behavior: 'smooth', block: 'center' })
          document.getElementById('content-gate-email')?.focus()
        }
      })
    })
  }
}

// Content gate form submission
if (gateForm) {
  gateForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const email = document.getElementById('content-gate-email')?.value?.trim()
    if (!email) return

    const submitBtn = document.getElementById('content-gate-submit')
    const honeypot = gateForm.querySelector('input[name="website"]')?.value || ''
    const linkedin = document.getElementById('content-gate-linkedin')?.value?.trim() || ''

    if (submitBtn?.disabled || honeypot) return
    if (submitBtn) {
      submitBtn.disabled = true
      submitBtn.querySelector('.submit-label').classList.add('hidden')
      submitBtn.querySelector('.submit-spinner').classList.remove('hidden')
    }

    const selectedLang = gateForm.querySelector('input[name="gate-lang"]:checked')?.value || 'en'
    // Stable IDs: resolved server-side by /api/guides, never break on ZIP updates
    const stableIds = {
      T: { fr: 'recap-technique.fr', en: 'recap-technique.en' },
      M: { fr: 'recap-methodologie.fr', en: 'recap-methodologie.en' },
    }
    const zipFile = stableIds[seriesId]?.[selectedLang]

    if (!zipFile) {
      showError('This series is not yet available.')
      if (submitBtn) { submitBtn.disabled = false; submitBtn.querySelector('.submit-label').classList.remove('hidden'); submitBtn.querySelector('.submit-spinner').classList.add('hidden') }
      return
    }

    try {
      const { accepted, data } = await guideRequest(window, 'recap_card', () => fetch(`${API_BASE}/api/subscribe/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          filename: zipFile,
          website: honeypot,
          ...(window.guideAttribution?.('cheatsheets-slug') ?? { source: 'cheatsheets-slug' }),
          declaredChannel: gateForm.elements.namedItem('declaredChannel')?.value || undefined,
          linkedin: linkedin || undefined,
        }),
      }))

      if (submitBtn) { submitBtn.disabled = false; submitBtn.querySelector('.submit-label').classList.remove('hidden'); submitBtn.querySelector('.submit-spinner').classList.add('hidden') }

      if (accepted) {
        try {
          localStorage.setItem(lsUnlockKey(seriesId), '1')
          localStorage.setItem(LS_SUBSCRIBER, '1')
        } catch {}
        try {
          if (typeof gtag !== 'undefined') gtag('event', 'recap_card_subscribe', { event_label: seriesId })
        } catch {}
        showSuccess('Check your inbox. The PDF bundle is on its way!')
        setTimeout(() => unlock(), 2000)
      } else {
        showError(data?.error || 'Failed to send. Please try again.')
      }
    } catch {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.querySelector('.submit-label').classList.remove('hidden'); submitBtn.querySelector('.submit-spinner').classList.add('hidden') }
      showError('Network error. Please try again.')
    }
  })
}

function showError(msg) {
  const el = document.getElementById('content-gate-error')
  const ok = document.getElementById('content-gate-success')
  if (el) { el.textContent = msg; el.classList.remove('hidden') }
  if (ok) ok.classList.add('hidden')
}
function showSuccess(msg) {
  const el = document.getElementById('content-gate-success')
  const err = document.getElementById('content-gate-error')
  if (el) { el.textContent = msg; el.classList.remove('hidden') }
  if (err) err.classList.add('hidden')
}

// Lang selector buttons
document.querySelectorAll('.gate-lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang
    const radio = document.getElementById(`gate-lang-${lang}`)
    if (radio) radio.checked = true
    document.querySelectorAll('.gate-lang-btn').forEach(b => {
      b.classList.toggle('gate-lang-btn--active', b.dataset.lang === lang)
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang))
    })
  })
})
