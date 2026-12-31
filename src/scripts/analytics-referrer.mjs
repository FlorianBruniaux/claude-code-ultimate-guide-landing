// Called only after analytics consent. Never forward a path, campaign string or fragment.
export function analyticsReferrer(raw, ownOrigin) {
  if (!raw) return ''
  try {
    const url = new URL(raw)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
        url.port || url.hostname === new URL(ownOrigin).hostname) return ''
    return url.origin + '/'
  } catch {
    return ''
  }
}
