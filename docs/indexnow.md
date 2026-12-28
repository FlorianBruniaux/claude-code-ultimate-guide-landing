# Incremental IndexNow delivery on cc.bruniaux.com

Only the canonical production workflow can notify IndexNow. It first runs the
read-only inventory described below. Keep the public key in place. Set the
repository variable `INDEXNOW_ENABLED` to `false` to stop future delivery steps.
The initial deployment uses its exact commit SHA as the variable value and
requires the frozen digest of the 501 production fingerprints checked on
2026-12-28. This creates a reference with **no POST and no implied receipts**.
Once initialized, set the variable to `true`. Absence of a live reference
then fails closed. Never reconstruct receipts from a dry-run cache.

The v2 preview ignores the shared date inside the guide's generated
`p.last-updated` field. Dates in the article text still count. On the first
run, the original 501-page inventory and the snapshot after three intervening
edits have separate pinned digests. Only that exact second snapshot may use
the three pre-edit fingerprints to reconstruct the verified original. The
restored digest must match. Initialization cannot notify. The next enabled
run compares current production with the original inventory so the changelog,
memory systems and MCP edits remain eligible.

Each production run uses the existing serialized job and stores two separate
Actions artifacts. The intent precedes all network writes. The ledger carries
known fingerprints, receipts (200 received or 202 key pending), pending changes
and removals. Pages absent from the sitemap retain their last fingerprint.
The job checks for HTTP 404/410 but never sends deletion notifications.
A new eligible page or a changed fingerprint is rechecked against the deployed
version, key, robots, sitemap and canonical before sending a single batch to
the global endpoint. A full historical replay is blocked.

A 429, 5xx or definite connection failure gets at most three attempts for that
version, honoring Retry-After. A 429 or a 503 with Retry-After also holds
the whole host, including other URLs and new versions. A long delay defers work to a later production
run. Other refusals and ambiguous network outcomes stay pending for review.
An ambiguous outcome holds that URL until reconciliation, even after a revert.
No exactly-once delivery is assumed. Inspect the intent and ledger before
reconciling any unresolved outcome. An unpaired intent, expired or missing
artifacts, or an API read failure must stop delivery. Artifacts have the
repository's retention period. Keep an independent copy of the latest pair
before expiry, especially for infrequently updated sites. If the journal is
lost, restore and verify the last ledger before resuming, never reset the site
to an empty list. A newly eligible version supersedes an older pending one.

Offline checks: `python3 -B scripts/test_indexnow_delivery.py`. The tests
replace the transport, including the HTTP 200, 202, 429 and 5xx paths.
A receipt does not establish crawling or indexing.


## IndexNow preview for cc.bruniaux.com

The public verification file is https://cc.bruniaux.com/cd76d8c880a7d5e9a2113145db82aa3a.txt. Keep its exact content.
The inventory step has no submission transport. The planner makes only GET requests to the
canonical host, and it does not register a property with any webmaster service.

After a successful production deployment, the workflow checks the current main
commit against the deployed release marker before and after the crawl. Pages
markers also distinguish scheduled rebuilds from the same commit. A deployment
superseded by another revision must never supply a baseline for that new version.

The first run (or a missing Actions cache) takes a baseline without selecting
historical pages. Later runs compare normalized main content, link targets,
image alternatives, title and description. Scripts and bundled asset filenames
do not trigger a notification. See the report artifact for skips and errors.
Sitemap removals require a separate check for a real 404 or 410. Unknown paths,
aliases, redirects, parameters, drafts, robots exclusions and noindex are excluded.
Pending removals persist across comparisons until a page returns or a separate
review resolves them. A failed crawl does not update the cache. Preview state is never a receipt.

Test offline with `python3 -B scripts/test_indexnow.py`. For a built site with
a production-format marker, run:

```sh
python3 -B scripts/indexnow.py --root dist --release "$(cat dist/indexnow-release.txt)" --output .indexnow-first
python3 -B scripts/indexnow.py --root dist --release "$(cat dist/indexnow-release.txt)" --previous .indexnow-first/state.json --output .indexnow-second
```
