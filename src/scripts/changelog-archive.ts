// Preserve existing RSS fragments and native keyboard controls. Without JS
// each summary still reveals the link to the original notes on GitHub.
async function expand(entry: HTMLDetailsElement) {
  const template = entry.querySelector('template')
  const status = entry.querySelector<HTMLElement>('.archive-status')
  const message = status?.querySelector('span')
  if (!template || !status || !message || entry.hasAttribute('aria-busy')) return
  entry.setAttribute('aria-busy', 'true')
  message.textContent = 'Loading release notes… Also available '
  try {
    const path = template.dataset.archive
    if (path) {
      const response = await fetch(path, { redirect: 'error' })
      if (!response.ok) throw new Error('Archive unavailable')
      const data = await response.json()
      if (data.anchor !== entry.id || typeof data.html !== 'string') throw new Error('Wrong release')
      template.innerHTML = data.html
    }
    // Development uses the identical component inline in the template.
    if (!template.content.querySelector('article.release')) throw new Error('Missing notes')
    template.replaceWith(template.content)
    status.remove()
  } catch {
    message.textContent = 'Could not load these notes. Reopen to retry or read them '
  } finally {
    entry.removeAttribute('aria-busy')
  }
}

function showFragment() {
  const entry = document.getElementById(location.hash.slice(1))?.closest('.archive-entry')
  if (!(entry instanceof HTMLDetailsElement)) return
  entry.open = true
  entry.scrollIntoView({ block: 'start' })
}

for (const entry of document.querySelectorAll<HTMLDetailsElement>('details.archive-entry')) {
  entry.addEventListener('toggle', () => { if (entry.open) void expand(entry) })
  if (entry.open) void expand(entry)
}
window.addEventListener('hashchange', showFragment)
showFragment()
