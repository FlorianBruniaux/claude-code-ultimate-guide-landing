import { guideRequest } from './guide-request.mjs'

// ──────────────────────────────────────────────────────────────────────────────
// Recap Cards Gating Logic
// ──────────────────────────────────────────────────────────────────────────────

// Gate banner state
let activeSeries = null  // 'T' | 'M' | 'C' | null (null = "All" tab)
let activeFilter = 'all'
let gateRequested = false

const gateBanner = document.getElementById('gate-banner')
const gateTitle  = document.getElementById('gate-title')
const gateForm   = document.getElementById('gate-form')
const API_BASE = gateForm.dataset.apiBase
const RECAP_SERIES = JSON.parse(gateForm.dataset.series)
const gateEmail  = document.getElementById('gate-email')
const gateFirstname = document.getElementById('gate-firstname')

// Pre-fill contact fields from a previous submission
try {
  const savedName = localStorage.getItem('cc-contact-name')
  const savedEmail = localStorage.getItem('cc-contact-email')
  const savedLinkedin = localStorage.getItem('cc-contact-linkedin')
  if (savedName && gateFirstname) gateFirstname.value = savedName
  if (savedEmail && gateEmail) gateEmail.value = savedEmail
  if (savedLinkedin) {
    const liInput = document.getElementById('gate-linkedin')
    if (liInput) liInput.value = savedLinkedin
  }
} catch {}
const gateSubmit = document.getElementById('gate-submit')
const gateError  = document.getElementById('gate-error')
const gateSuccess = document.getElementById('gate-success')
const comingSoon = document.getElementById('coming-soon-msg')

function seriesData(id) {
  return RECAP_SERIES.find(s => s.id === id)
}

function resetBannerState() {
  const gateUnlocked = document.getElementById('gate-unlocked')
  const gateTextEl = gateBanner.querySelector('.gate-text')
  if (gateUnlocked) gateUnlocked.classList.add('hidden')
  if (gateTextEl) gateTextEl.classList.remove('hidden')
  if (gateForm) gateForm.classList.remove('hidden')
  const gateIcon = gateBanner.querySelector('.gate-icon')
  if (gateIcon) {
    gateIcon.textContent = '🔒'
    gateIcon.classList.remove('gate-icon--unlocked')
  }
}

function updateGateBanner(filter) {
  if (!gateBanner) return

  activeFilter = filter
  // filter: 'all' | 'Technical' | 'Methodology' | 'Design' | 'DirectAccess'
  const seriesMap = { 'Technical': 'T', 'Methodology': 'M', 'Design': 'C' }
  const sid = seriesMap[filter] || null
  activeSeries = sid

  // Hide coming-soon by default
  if (comingSoon) comingSoon.classList.add('hidden')

  resetBannerState()

  if (!gateRequested || filter === 'DirectAccess') {
    gateBanner.classList.add('hidden')
    return
  }

  const series = sid ? seriesData(sid) : null

  // Specific released series (not Design, no ZIP yet)
  if (series && series.released && sid !== 'C') {
    gateBanner.classList.remove('hidden')
    if (gateTitle) gateTitle.textContent = `Get the full ${series.name} series as a PDF bundle delivered to your inbox`
    resetGateForm()
    return
  }

  // "All" tab
  if (!sid) {
    gateBanner.classList.remove('hidden')
    if (gateTitle) gateTitle.textContent = `Get the full PDF bundles: Technical + Methodology + Design series`
    resetGateForm()
    return
  }

  // Design or unreleased, hide banner
  gateBanner.classList.add('hidden')
}

function resetGateForm() {
  if (gateError) { gateError.classList.add('hidden'); gateError.textContent = '' }
  if (gateSuccess) { gateSuccess.classList.add('hidden'); gateSuccess.textContent = '' }
  if (gateSubmit) {
    if (gateForm.dataset.sending) return
    gateSubmit.disabled = false
    gateSubmit.querySelector('.submit-label').classList.remove('hidden')
    gateSubmit.querySelector('.submit-spinner').classList.add('hidden')
  }
}

// Form submission
if (gateForm) {
  gateForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    if (gateForm.dataset.sending || gateForm.elements.namedItem('website')?.value) return
    const email = gateEmail?.value?.trim()
    if (!email) {
      showError('Please enter a valid email.')
      return
    }

    // Each request emails the selected bundles, including for previous subscribers.
    const seriesesToSend = activeSeries ? [activeSeries] : ['T', 'M']

    gateForm.dataset.sending = '1'
    setLoading(true)

    const firstname = gateFirstname?.value?.trim() || ''
    const linkedin = document.getElementById('gate-linkedin')?.value?.trim() || ''
    const honeypot = gateForm.querySelector('input[name="website"]')?.value || ''

    // Save contact details immediately (before fetch), regardless of API outcome
    try {
      const email_ = gateEmail?.value?.trim()
      if (firstname) localStorage.setItem('cc-contact-name', firstname)
      if (email_) localStorage.setItem('cc-contact-email', email_)
      if (linkedin) localStorage.setItem('cc-contact-linkedin', linkedin)
    } catch {}
    const campaign = new URLSearchParams(location.search).get('utm_campaign')
    const utmCampaign = campaign === 'harness_minimal_fr' || campaign === 'harness_minimal_en' ? campaign : null
    const selectedLang = gateForm.querySelector('input[name="gate-lang"]:checked')?.value || 'en'

    // Send one request per ZIP that needs to be unlocked
    const errors = []
    for (const sid of seriesesToSend) {
      const series = seriesData(sid)
      const zipFile = selectedLang === 'fr' ? series?.hashedZipFr : series?.hashedZipEn
      if (!series || !zipFile) {
        errors.push('This series is not yet available.')
        break
      }

      try {
        const { accepted, data } = await guideRequest(window, 'recap_list', () => fetch(`${API_BASE}/api/subscribe/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            firstName: firstname || undefined,
            filename: zipFile,
            website: honeypot,
            ...(window.guideAttribution?.('cheatsheets') ?? { source: 'cheatsheets' }),
            declaredChannel: gateForm.elements.namedItem('declaredChannel')?.value || undefined,
            utmCampaign: utmCampaign || undefined,
            linkedin: linkedin || undefined,
          }),
        }))
        if (!accepted) {
          errors.push(data?.error || 'Request failed. Please try again.')
          break
        }
      } catch {
        errors.push('Network error. Please try again.')
        break
      }
    }

    delete gateForm.dataset.sending
    setLoading(false)

    if (errors.length > 0) {
      showError(errors[0])
      return
    }

    // Fire GA event
    try {
      if (typeof gtag !== 'undefined') {
        gtag('event', 'recap_card_subscribe', {
          event_category: 'engagement',
          event_label: seriesesToSend.join('+'),
        })
      }
    } catch {}

    showSuccess('Check your inbox. The PDF bundle is on its way!')

    // Hide banner after short delay
    setTimeout(() => {
      if (gateBanner) gateBanner.classList.add('hidden')
    }, 3000)
  })
}

function setLoading(loading) {
  if (!gateSubmit) return
  gateSubmit.disabled = loading
  gateSubmit.querySelector('.submit-label').classList.toggle('hidden', loading)
  gateSubmit.querySelector('.submit-spinner').classList.toggle('hidden', !loading)
}

function showError(msg) {
  if (gateError) { gateError.textContent = msg; gateError.classList.remove('hidden') }
  if (gateSuccess) gateSuccess.classList.add('hidden')
}

function showSuccess(msg) {
  if (gateSuccess) { gateSuccess.textContent = msg; gateSuccess.classList.remove('hidden') }
  if (gateError) gateError.classList.add('hidden')
}

// Gated PDF click: scroll to gate banner
document.addEventListener('click', (e) => {
  const target = e.target.closest('.pdf-gated')
  if (!target) return
  e.preventDefault()
  e.stopPropagation()
  gateRequested = true
  updateGateBanner(activeFilter)
  if (gateBanner && !gateBanner.classList.contains('hidden')) {
    gateBanner.scrollIntoView({ behavior: 'smooth', block: 'center' })
    gateEmail?.focus()
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return
  const target = e.target.closest('.pdf-gated')
  if (!target) return
  e.preventDefault()
  gateRequested = true
  updateGateBanner(activeFilter)
  if (gateBanner && !gateBanner.classList.contains('hidden')) {
    gateBanner.scrollIntoView({ behavior: 'smooth', block: 'center' })
    gateEmail?.focus()
  }
})

document.addEventListener('recap-filter-change', (event) => {
  updateGateBanner(event.detail?.filter ?? 'all')
})

document.getElementById('bundle-toggle')?.addEventListener('click', () => {
  gateRequested = true
  updateGateBanner(activeFilter === 'DirectAccess' ? 'all' : activeFilter)
  if (gateBanner && !gateBanner.classList.contains('hidden')) {
    gateBanner.scrollIntoView({ behavior: 'smooth', block: 'center' })
    gateEmail?.focus()
  }
})

// ── Lang selector buttons ────────────────────────────────────────────────────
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

// ── Waitlist form (Design series) ────────────────────────────────────────────
const waitlistForm = document.getElementById('waitlist-form')
const waitlistSuccess = document.getElementById('waitlist-success')
const waitlistError = document.getElementById('waitlist-error')

const LS_WAITLIST_DESIGN = 'waitlist-design'

// Restore persisted state on load
if (waitlistSuccess && waitlistError && waitlistForm) {
  let stored = false
  try { stored = localStorage.getItem(LS_WAITLIST_DESIGN) === '1' } catch {}
  if (stored) {
    waitlistForm.classList.add('hidden')
    waitlistSuccess.classList.remove('hidden')
  }
}

if (waitlistForm) {
  waitlistForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const emailInput = waitlistForm.querySelector('input[type="email"]')
    const honeypot = waitlistForm.querySelector('input[name="website"]')?.value || ''
    const email = emailInput?.value?.trim()

    if (!email) {
      if (waitlistError) { waitlistError.textContent = 'Please enter a valid email.'; waitlistError.classList.remove('hidden') }
      return
    }

    const submitBtn = waitlistForm.querySelector('button[type="submit"]')
    if (honeypot || submitBtn?.disabled || waitlistForm.classList.contains('hidden')) return
    if (submitBtn) submitBtn.disabled = true

    try {
      const { accepted, data } = await guideRequest(window, 'design_waitlist', () => fetch(`${API_BASE}/api/subscribe/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          interest: 'design-series',
          website: honeypot,
          source: 'cheatsheets-waitlist',
        }),
      }))
      if (accepted) {
        try { window.gtag?.('event', 'recap_waitlist_accepted', {}) } catch {}
        try { localStorage.setItem(LS_WAITLIST_DESIGN, '1') } catch {}
        waitlistForm.classList.add('hidden')
        if (waitlistSuccess) waitlistSuccess.classList.remove('hidden')
        if (waitlistError) waitlistError.classList.add('hidden')
      } else {
        if (waitlistError) { waitlistError.textContent = data?.error || 'Something went wrong. Try again.'; waitlistError.classList.remove('hidden') }
        if (submitBtn) submitBtn.disabled = false
      }
    } catch {
      if (waitlistError) { waitlistError.textContent = 'Network error. Please try again.'; waitlistError.classList.remove('hidden') }
      if (submitBtn) submitBtn.disabled = false
    }
  })
}
