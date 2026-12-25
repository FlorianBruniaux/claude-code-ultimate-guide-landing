// Restore deep links before the page router, anchor lookup or analytics run.
(() => {
  const prefix = '#_arrival='
  if (!location.hash.startsWith(prefix)) return
  const fragment = location.hash.slice(prefix.length)
  const split = fragment.indexOf('&')
  const url = new URL(location.href)
  url.hash = split < 0 ? '' : fragment.slice(split + 1)
  try {
    history.replaceState(history.state, '', url.href)
    if (split > 0 && split < 55) window.__resourceArrival = fragment.slice(0, split)
  } catch { /* No transfer if the URL could not be restored. */ }
})()
