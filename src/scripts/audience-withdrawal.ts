// ga-disable prevents new events, but a batch prepared before withdrawal can
// still be flushed later. Filter this stream only while consent is withdrawn.
export function blockPendingMeasurements(view: Window, id: string) {
  const { fetch, navigator } = view
  const sendBeacon = navigator?.sendBeacon
  const ownBeacon = navigator && Object.hasOwn(navigator, 'sendBeacon')
  let active = true
  function blocked(input: RequestInfo | URL) {
    if (!active) return false
    try {
      const url = new URL(input instanceof Request ? input.url : input, view.location.href)
      return /(^|\.)(google-analytics\.com|analytics\.google\.com)$/.test(url.hostname)
        && url.pathname.endsWith('/collect') && url.searchParams.get('tid') === id
    } catch { return false }
  }
  const filteredFetch: typeof fetch = (input, init) =>
    blocked(input) ? Promise.resolve(Response.error()) : fetch.call(view, input, init)
  const filteredBeacon: typeof sendBeacon = (url, data) =>
    !blocked(url) && sendBeacon.call(navigator, url, data)

  if (typeof fetch === 'function') view.fetch = filteredFetch
  if (typeof sendBeacon === 'function') navigator.sendBeacon = filteredBeacon
  return () => {
    active = false
    // Another integration may have installed its own wrapper in the meantime.
    if (view.fetch === filteredFetch) view.fetch = fetch
    if (navigator?.sendBeacon === filteredBeacon) {
      if (ownBeacon) navigator.sendBeacon = sendBeacon
      else Reflect.deleteProperty(navigator, 'sendBeacon')
    }
  }
}
