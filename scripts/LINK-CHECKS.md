# Link checks

Run from the landing repository root, with the guide repository beside it:

```sh
pnpm test:links
pnpm build
pnpm check:links
```

The offline check reads every built HTML page, internal JavaScript `href` literals,
SVG links, diagram targets, the search index, quiz source paths, and the example
catalogue's view/download links. Internal routes must exist in `dist`. Links into
the two project repositories must exist with the exact filename case. Raw GitHub
URLs must point to files, never directories. It does not validate heading anchors
or execute arbitrary JavaScript.

Dynamic example and diagram destinations are exposed by `/api/link-targets.json`
from the same data and URL builder used by their controls. Extend this endpoint
when adding controls whose targets cannot be found in the rendered HTML or script
literals. Missing datasets fail the inventory.

After deployment, the scheduled workflow crawls every sitemap page, linked local
HTML page, script and interactive dataset, then checks external destinations:

```sh
python3 scripts/check-links.py --site https://cc.bruniaux.com --external --report link-check
```

For external checks of a local build, add `--external` to the offline command.
HEAD failures are retried with GET, except a 429 rate limit, which is not retried
immediately. HTTP/2 protocol errors get one HTTP/1.1 fallback. Every attempt is
retained in the JSON report. GitHub file and
directory paths can be verified against complete Git trees at their linked
revision; missing paths in a complete tree are broken. Failed or truncated tree
lookups fall back to HTTP and stay unverified if that response is inconclusive.
The workflow authenticates these API lookups with its built-in GitHub token.
Tree-verified paths are never presented as HTTP 200 responses.

Inventory requests retry transient transport errors and HTTP 408/425/500/502/503/504
up to three attempts, with one- and three-second delays. A numeric `Retry-After`
up to five seconds is honored. A longer or nonnumeric value is not retried early.
Every retry is preserved in `inventory_retries`. A persistent failure or a missing
input still fails the inventory. Ordinary 404/410 inputs are not retried.

## CI policy

| Evidence | External target | Target on the checked site |
| --- | --- | --- |
| GET 404/410 or missing path in a complete Git tree | Fail | Fail |
| 401, 403, 429 or 999 | Access warning | Fail |
| Explicit AWS WAF or Cloudflare challenge header/markup, including a 200/202 challenge | Access warning | Fail |
| FDA redirect to its exact crawler-protection page | Access warning | Fail |
| HTTP/2 protocol failure followed by a failed HTTP/1.1 retry with no HTTP response | Protocol warning | Fail |
| Three GET connection timeouts with no HTTP response | Transport warning, still unverified | Fail |
| DNS/TLS error, unexplained 202/5xx or other HTTP failure | Fail | Fail |
| Missing sitemap, HTML, script or interactive dataset | Fail inventory | Fail inventory |

Access and protocol warnings are **not verified links**. The report retains the
URL, HTTP status, effective URL, reason, referring pages and attempts. A later
404/410 still fails: there is no persistent URL or domain exemption. The FDA
exception requires both the requested and final hosts to be FDA hosts and the
final path to be its dedicated crawler-protection page. A normal FDA 404 fails.
Generic CDN branding, JavaScript text or a challenge marker on an ordinary
404/410 does not exempt a missing page.

The protocol warning is limited to curl's HTTP/2 errors 16/92 followed by an
HTTP/1.1 timeout, empty reply, reset or protocol failure, with no HTTP response.
A DNS failure or an actual HTTP error after the retry remains blocking.

Target GET requests retry transient connection failures and HTTP 408/425/500/502/503/504
up to three attempts, respecting short `Retry-After` values. Three external GET
timeouts without any HTTP response remain an explicit transport warning, not a
verified destination. A subsequent 404/410 wins over earlier timeouts. DNS and TLS
errors remain blocking. No specific URL is exempted.

SiteGround challenges are identified by their dedicated `/.well-known/sgcaptcha/`
or `/.well-known/captcha/` route or exact browser title, as described in [SiteGround's documentation](https://www.siteground.com/kb/seeing-captcha-website).
An ordinary 202 without an identified challenge remains blocking. Its title,
server, content type and script paths, without query strings, are retained for diagnosis.

Reports contain the complete target inventory and referring pages in JSON and a
Markdown findings list. GitHub Actions publishes the report in the job summary,
emits a warning annotation and preserves the artifact even when the crawl fails.
Exit codes: 0 for a passing gate, possibly with explicitly unverified access or
protocol warnings; 1 for broken targets; 2 for an incomplete inventory or an
unexplained failure. To require a verified response for restricted external links,
add `--strict`, which returns 2 for these warnings too.
Without `--external`, external targets are explicitly marked `not-checked`.
