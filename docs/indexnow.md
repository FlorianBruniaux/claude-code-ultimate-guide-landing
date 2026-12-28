# IndexNow preview for cc.bruniaux.com

The public verification file is https://cc.bruniaux.com/cd76d8c880a7d5e9a2113145db82aa3a.txt. Keep its exact content.
There is no submission transport. The planner makes only GET requests to the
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

A future sender requires separate approval, a separate acknowledged checkpoint
and a fresh check of the selected URLs. HTTP acceptance would not prove indexing.
