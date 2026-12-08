// Run after building. PLAYWRIGHT_MODULE and CHROME_PATH can select an existing browser install.
// EMAIL_TEST_BASE optionally targets the deployed site. All write requests are intercepted.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright')
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')

const servers = []
const results = []
const mime = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
async function serve(repo) {
  const root = path.resolve(__dirname, '../dist')
  const server = http.createServer((req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://localhost').pathname))
    if (!file.startsWith(root + '/')) { res.writeHead(403).end(); return }
    try {
      if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
      res.setHeader('content-type', mime[path.extname(file)] || 'application/octet-stream')
      fs.createReadStream(file).on('error', () => res.destroy()).pipe(res)
    } catch { res.writeHead(404).end() }
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  servers.push(server)
  return 'http://127.0.0.1:' + server.address().port
}

;(async () => {
  let browser
  try {
    const bases = {}
    bases.cc = process.env.EMAIL_TEST_BASE || await serve('cc')
    browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) })
    const pages = [
      ['cc', '/whitepapers/', '.subscribe-form'],
      ['cc', '/cheatsheets/', '#gate-form'],
      ['cc', '/cheatsheets/', '#waitlist-form'],
      ['cc', '/cheatsheets/t04-permissions-glob-patterns/', '#content-gate-form'],
    ]
    for (const [repo, route, selector] of pages) {
      const context = await browser.newContext()
      const calls = []
      await context.route('**/*', async routed => {
        const request = routed.request()
        if (request.method() !== 'GET' || /\/api\/(subscribe|lead-magnets)\/?/.test(request.url())) {
          const body = request.postDataJSON()
          const resource = /\/api\/(subscribe|lead-magnets)\/?/.test(request.url())
          if (resource && request.method() === 'POST') calls.push(body)
          const disposable = body?.email?.endsWith('@mailinator.com')
          return routed.fulfill({ status: disposable ? 400 : 200, headers: { 'Access-Control-Allow-Origin': '*' }, contentType: 'application/json', body: JSON.stringify(disposable
            ? { code: 'EMAIL_DISPOSABLE', error: 'Disposable email addresses are not accepted.' }
            : { success: true }) })
        }
        return routed.continue()
      })
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      await context.addInitScript(() => { localStorage.setItem('cc-subscriber', '1'); localStorage.setItem('cc-unlocked-T', '1') })
      await page.goto(bases[repo] + route, { waitUntil: 'networkidle' })
      if (repo === 'cc' && selector === '#content-gate-form') assert.equal(await page.locator('#slug-pdf-btn a[download]').count(), 0, 'Stored subscriber state must not expose direct PDF links')
      if (repo === 'cc' && selector === '#gate-form') assert.ok(await page.locator('.pdf-gated').count() > 0, 'Stored subscriber state must not unlock PDF links')
      if (repo === 'portfolio') {
        await page.locator('[data-open-resource]').first().click()
        await page.locator('#library-action').selectOption({ label: 'PDF' })
      } else if (selector === '.subscribe-form') {
        await page.locator('.get-btn').first().click()
      } else if (selector === '#gate-form') {
        await page.locator('#bundle-toggle').click()
      } else if (selector === '#waitlist-form') {
        await page.locator('[data-filter="Design"]').click()
        // This legacy waitlist is dormant now that Design cards are published.
        // Expose its retained markup only within the local browser fixture.
        await page.locator('#coming-soon-msg').evaluate(node => node.classList.remove('hidden'))
      }
      const form = page.locator(selector).first()
      const input = form.locator('input[type=email]')
      await form.evaluate(form => {
        for (const input of form.querySelectorAll('input[required]')) if (input.type !== 'email' && input.type !== 'radio') input.value = 'Diagnostic'
      })
      assert.equal(await form.evaluate(form => form.noValidate), false, repo + route + ' native validation enabled')
      assert.equal(await input.evaluate(input => input.maxLength), 254)
      for (const email of ['', 'adresse-invalide', 'a@b', 'bad..dots@duck.com', 'a'.repeat(65) + '@duck.com']) {
        await input.evaluate((input, value) => { input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })) }, email)
        assert.equal(await input.evaluate(input => input.checkValidity()), false, repo + route + ': ' + email)
        await form.evaluate(form => form.requestSubmit())
        await page.waitForTimeout(40)
        assert.equal(calls.length, 0, 'Invalid syntax must not trigger the API')
      }
      await input.fill('reader@mailinator.com')
      await form.evaluate(form => form.requestSubmit())
      await page.waitForTimeout(200)
      assert.ok(calls.length > 0, 'Valid syntax reaches server validation')
      assert.equal(await input.inputValue(), 'reader@mailinator.com')
      assert.equal(await form.isVisible(), true, 'Policy rejection keeps the form editable')
      assert.equal(await form.locator('button[type=submit]').evaluate(button => button.disabled), false)
      if (selector === '.subscribe-form') {
        assert.match(await input.evaluate(input => input.validationMessage), /durable|long-term/)
      }
      const rejectedCalls = calls.length
      await input.fill('reader@duck.com')
      assert.equal(await input.evaluate(input => input.checkValidity()), true, 'Correcting the address clears the policy error')
      await form.evaluate(form => form.requestSubmit())
      await page.waitForTimeout(200)
      assert.ok(calls.length > rejectedCalls, 'A durable privacy alias can be retried')
      if (repo === 'cc' && selector === '#gate-form') assert.equal(await page.locator('#gate-unlocked-links a').count(), 0, 'Submitting the form must not create download links')
      if (repo === 'cc' && selector === '#content-gate-form') { await page.waitForTimeout(2200); assert.equal(await page.locator('#slug-pdf-btn a[download]').count(), 0, 'Submitting the form must not unlock direct PDF downloads') }
      assert.deepEqual(errors, [], 'No runtime errors')
      results.push({ repo, route, form: selector, invalidBlocked: 5, policyRejectionEditable: true, aliasRetry: true })
      console.log('PASS ' + repo + route + ' ' + selector)
      await context.close()
    }
    console.log(JSON.stringify(results))
  } finally {
    if (browser) await browser.close()
    for (const server of servers) await new Promise(resolve => server.close(resolve))
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
