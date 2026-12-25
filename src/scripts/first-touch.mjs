// Shared by the portfolio and both guides. Never persist free text, URLs or visitor IDs.
const key = 'resources:first-touch:v1'
export const lifetime = 30 * 60 * 1000
const sites = {
  'google.com': 'google', 'google.fr': 'google', 'google.ca': 'google', 'google.de': 'google',
  'google.co.uk': 'google', 'bing.com': 'bing', 'search.yahoo.com': 'yahoo',
  'duckduckgo.com': 'duckduckgo', 'search.brave.com': 'brave',
  'github.com': 'github', 'linkedin.com': 'linkedin', 'lnkd.in': 'linkedin',
  'facebook.com': 'facebook', 'reddit.com': 'reddit', 'youtube.com': 'youtube',
  'chatgpt.com': 'chatgpt', 'claude.ai': 'claude', 'perplexity.ai': 'perplexity',
  't.co': 'x', 'x.com': 'x', 'twitter.com': 'x',
}
const channels = new Set(Object.values(sites))
const tags = new Set([...channels, 'newsletter', 'cc-guide', 'cowork-guide'])
const valid = new Set([...Array.from(channels, c => 'ref:' + c), ...Array.from(tags, c => 'utm:' + c)])

export function firstTouchFields(token) {
  return typeof token === 'string' && valid.has(token) ? { firstTouch: token } : {}
}

export function arrival(search, referrer, ownHost) {
  let host = ''
  if (referrer) {
    try {
      const url = new URL(referrer)
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return
      host = url.hostname.replace(/^www\./, '')
      if (host === ownHost.replace(/^www\./, '')) return
    } catch { return }
  }
  const sources = new URLSearchParams(search).getAll('utm_source')
  if (sources.length === 1) {
    const raw = sources[0].trim().toLowerCase()
    const tag = raw === 'twitter' ? 'x' : Object.hasOwn(sites, raw) ? sites[raw] : raw
    if (tags.has(tag) && !(tag === 'cc-guide' && ownHost === 'cc.bruniaux.com')
        && !(tag === 'cowork-guide' && ownHost === 'cowork.bruniaux.com')) return 'utm:' + tag
  }
  if (Object.hasOwn(sites, host)) return 'ref:' + sites[host]
}

export function forgetArrival() {
  try { window.sessionStorage.removeItem(key) } catch { /* Storage is optional. */ }
}

export function savedArrival(now = Date.now()) {
  try {
    const raw = window.sessionStorage.getItem(key)
    if (!raw) return
    const item = JSON.parse(raw)
    if (Number.isSafeInteger(item?.at) && now >= item.at && now - item.at < lifetime &&
        valid.has(item.token)) return { at: item.at, token: item.token, ...(item.shareWithCowork === true && { shareWithCowork: true }) }
  } catch { /* Denied or corrupt storage cannot establish an arrival. */ }
  forgetArrival()
}

// Call only after permission. Internal links and subsequent visits never renew the clock.
export function rememberArrival(token, now = Date.now(), started = now, shareWithCowork = false) {
  const prior = savedArrival(now)
  if (prior || !valid.has(token) || !Number.isSafeInteger(started) ||
      started > now || now - started >= lifetime) return prior
  try {
    const item = { token, at: started, ...(shareWithCowork && { shareWithCowork: true }) }
    window.sessionStorage.setItem(key, JSON.stringify(item))
    return item
  } catch { return }
}
