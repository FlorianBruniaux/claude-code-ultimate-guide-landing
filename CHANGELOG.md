# Changelog

All notable changes to the Claude Code Guide Landing Site.

## [Unreleased]

### Ecosystem navigation

- Link directly to the December 30, 2026 local and cloud cost comparison alongside the routing guide.
- Update the public LLM index entry to describe the extended December cost and DeepSeek throughput comparison.
- Keep hardware names visible while scrolling the DeepSeek throughput table on mobile.

### Announcement accessibility and diagram rendering

- Give the announcement a named region and an explicitly labelled icon button. Preserve keyboard focus when dismissing it and keep the close icon fully opaque.
- Preserve the skip-to-content label color against the generic link rule; the focused link must remain readable on its accent background.
- Use local theme tokens for example syntax colors in light and dark mode, instead of an external dark-only stylesheet. Keep the final footer links clear of the fixed feedback control.
- Give scrollable example source regions a keyboard focus stop and a file-specific accessible name.
- Check the skip link, announcement dismissal and the examples keyboard workflow in CI against the built site, in both themes.
- Bound browser cleanup in the CLI check and release leftover child-process handles after completed assertions; assertion failures retain a nonzero exit status.
- Run the installed Mermaid CLI directly with the current headless browser mode and isolated temporary files. Require both diagram themes during guide generation, rather than silently publishing an unrendered block after a failed render.

### Keyboard access to examples

- Make category toggles native buttons with expanded state, visible focus and focus retained after rendering. Let filtered categories collapse, announce search results and copy status, and keep focus in the search field when Escape clears the catalog.
- Keep desktop navigation exposed after closing the mobile menu and align the search button's accessible name with its visible label and shortcut.

### Reviewed full-guide downloads

- Replace the English and French full-guide EPUB downloads with the verified builds and display their actual publication date.


### Review cache and memory guidance

- Synchronize guide search entries for shared review prefixes, session-fork cache boundaries and dynamic workflow caching. Rebuild the reader from the reviewed English/French guidance and AgentMemory source update.
- Align the publication edition metadata with the existing artifact manifest.

### External links

- Recognize the documented SiteGround browser challenge. Retry transient target failures, keeping external connections that time out on all three GET attempts as explicit transport warnings. DNS/TLS errors, HTTP errors and internal failures remain blocking. Preserve diagnostics for unexplained 202 responses.

- Retry transient inventory failures up to three times, preserving their attempts. A missing input, persistent failure or long `Retry-After` still fails the crawl.

- Report external authentication, access denials, rate limits and identified crawler challenges as access warnings. Keep their HTTP evidence and referring pages, without counting them as verified links. After an HTTP/2 protocol error, try HTTP/1.1 once and report an unsuccessful exchange separately as an external transport warning. Missing targets, DNS errors, unexplained HTTP failures and incomplete inventories still fail CI. Add a strict mode and regression coverage for the failure boundaries.

- Rebuild the local inference guide page with its corrected source: the original Vals Terminal-Bench 4.0 leaderboard replaces the unavailable AIEvals mirror. Refused and throttled destinations remain unverified in the global link report.
- Regenerate both guide search indexes from the published guide sources, including the Clay Map entry and current chapter keywords.

- Corrected the FAQ and its structured answer to distinguish security findings from maintainability evidence. Removed an unsupported error multiplier from the review advice.

- Linked the hardening catalog to the Semgrep MCP documentation. The checker requests HTML for reader links and leaves rate limits unverified without retrying immediately. Unverified targets still fail the check.

### Guide request tracking

- Count requests and classify rate limits, network failures, HTTP errors and invalid responses without including reader input. Keep the form available for retries and count subscriptions only after the API confirms success.

### Forward-Deployed Engineer

- Added three entry paths and a fictional Claude deployment for support teams to the [FDE profile](https://cc.bruniaux.com/roles/forward-deployed-engineer/). The career map now opens the exercise section. The profile links to Practitioner Insights, evaluation and production safety.

### Restyled EPUB editions

- Replace the 28 EPUB files in `public/ebooks/epub/{en,fr}/` (26 whitepapers and the two full guides) with the December 11, 2026 renders in the personal-brand stylesheet, with Barlow Condensed and IBM Plex embedded.
- Replace them again with the December 12, 2026 renders: cover of the matching PDF instead of the generic logo, layout readable in light and dark reading modes, the recap sheet that was missing from 11 French whitepapers, and a repaired MCP chapter in both full guides.
- Point the 26 whitepaper downloads to the December 12, 2026 PDF renders and replace the 28 EPUB files: French accents restored, mostly in whitepapers 01, 03 and 09, and looser two-line titles in the PDFs.

### Restyled recap cards and cheatsheets

- Point the 116 recap-card download links (`CARD_HASHES_FR`, `CARD_HASHES_EN`) and the six emailed series ZIPs to the December 11, 2026 renders in the personal-brand layout, hosted on the portfolio.
- Replace the cheatsheet PDFs in `public/cheatsheet/` (EN 4 pages, FR 5 pages) and the card copies in `public/cheatsheets/pdf/` with the same renders.
- Point the French recap card T08 and the French technical series ZIP to the December 12, 2026 files, which restore a missing accent.
- Point the 116 recap cards and the six series ZIPs to a second December 12, 2026 render: balanced columns, and text up to 25% larger when the page has room. Replace the copies in `public/cheatsheets/pdf/`.

### Full-guide downloads by email

- `/downloads/` now emails the full guide instead of linking GitHub release assets: each edition has a form (name, email, optional LinkedIn, PDF or EPUB) that posts the stable ID `ultimate-guide.en` or `ultimate-guide.fr` to the portfolio's `/api/subscribe`, like the gated whitepapers. The GitHub releases band is removed from the page.
- The English and French forms sit side by side, then stack below 680 px.
- The "After the download" section now leads in English, like the rest of the site, with a French line under each path. `tests/built/downloads-routing.test.ts` expects the English training link first.
- Serve the restyled full-guide EPUBs at `/ebooks/epub/{en,fr}/ultimate-guide.epub`.
- `GUIDE_DOWNLOADS` becomes `GUIDE_EDITIONS`; `src/data/homepage-content.test.ts` checks the stable IDs and fails on any direct GitHub or PDF link.
- `tests/built/downloads-routing.test.ts` now checks the built page: one form per edition with its stable ID and EPUB path, a required email field, the PDF or EPUB choice, and no release asset link.
- The publication edition line reads guide 3.47.0, updated December 11, 2026, from the guide's refreshed `machine-readable/publications.json`.

### Restyled whitepapers

- Point the 26 whitepaper download buttons to the December 11, 2026 renders in the personal-brand layout, refresh their FR and EN page counts and replace the 26 whitepaper EPUBs. `src/data/landing-sync.test.ts` pins the new WP12 counts (34 FR, 26 EN).

### LLM index internal links

- `public/llms.txt` links every top-level landing page: a new "Topic pages and tools" section adds the 16 pages it missed, including `/claude-2026/` and its guide version, the FAQ, the comparison, roles, ecosystem, diagrams and downloads pages, plus the changelog and the HTML sitemap. Snapshot figures are re-read at their source: guide 3.47.0, 26235 guide lines, 240 examples in 12 categories, 294 CVE records updated 2026-12-01, MCP 1.3.9 with 7 resources. The commit-hash scope line is removed.
- Remove the unserved root `llms.txt`, which had drifted from `public/llms.txt`. `src/data/llms-index.test.ts` now fails when a top-level page is missing from the index, when a listed page has no source, or when a second copy reappears.

### Claude in 2026 promotion

- Correct the Claude in 2026 counts from primary sources: 297 Claude Code versions published to npm in 2026 (2.0.77 to 2.1.341) replace 282 entries from the guide's release tracking, "model launches" becomes "model announcements" and "security incidents" becomes "security events". Add the plan and beta qualifiers the sources state, cite the API release notes for the Managed Agents beta, and note that Claude Desktop pauses the 2.1.341 login hiding.
- Add two Cyber Verification Program rows to the Claude in 2026 policy list: the October 6 three-tier expansion and the Defense Access MFA requirement announced for December 15.
- Add two Claude in 2026 sections, API and SDKs (ten dated changes from Bedrock to API version 2026-10-21) and the open-source ecosystem (sixteen projects ranked by GitHub stars and by npm downloads, community-first features, community tool advisories), plus the 23 Claude Code security advisories of 2026 with the eight high-severity ones, five Claude Code milestones and a checklist entry for unattended-run settings. Figures were re-read at GitHub, npm, Homebrew and Anthropic on 2026-12-10. The sub-navigation scrolls horizontally at every width.
- Add a year-in-review band under the homepage hero. Its four counts come from the page data, so the band and `/claude-2026/` cannot disagree.
- Feature the year in review as the announcement banner's call to action. The link stays visible on narrow screens; Claude Ship, the security review and the changelog follow under "Also", and the banner id rotates so dismissed visitors see it again.

### Guide search synchronization

- Refresh generated section search keywords from the current guide through Claude Code 2.1.340. Preserve discovery of the inference privacy and canary-monitoring subsection.

### Inference privacy and canary monitoring

- Refresh the generated guide search indexes for the canary-monitoring subsection. The guide documents synthetic checks, scanner false positives, retention-policy scope and attribution limits, without claiming a reproduced provider breach.

### DevFest integration

- Normalize hyphens consistently during search scoring so `contract-first`, `contract first` and a nonbreaking-hyphen spelling find the new local workflow. Add a regression against the generated search payload.

- Reuse the shared heading parser in the diagram-link checker instead of resolving an undeclared transitive mdast utility, so the existing diagram-link test runs with pnpm dependency isolation.

- Expose the contract-first workflow in guide navigation, the HTML sitemap, RSS and the examples catalog. Rebuild guide content and both search indexes from the reviewed guide sources, retaining the separate simulation and real-provider evidence boundaries.

### Added

- RSS entry for guide release v3.47.0.

### Changed

- Announcement banner now reads December 2026 and links to Claude Ship, the December security review and the CLI releases.
- Whitepaper, recap card, series ZIP and cheatsheet downloads point to the December 1 renders with Inter and JetBrains Mono. The 28 EPUB files are rebuilt.

### Fixed

- The `smart-explore` example description no longer mentions a tree-sitter script: the guide template now uses regex patterns.
- The 26 whitepaper EPUBs (FR and EN) are replaced with the November 23 render. The deployed files had no embedded fonts although their stylesheet referenced them, and most predated the current whitepaper text. The two cheatsheet EPUBs are unchanged.
- The diagram tooltip check starts keyboard navigation from a temporary element next to the link, in the fixture and on the built page, to address the intermittent `dark: keyboard focus must be visible` deploy failure (likely cause, not reproduced locally).
- Remove the stale 5.9k stars placeholder while the current GitHub count loads.

- Cmd+K search indexes regenerated from the guide's `main` after the examples refresh (guide #121) merged: the Tokenade entry is gone, RTK pipelines is added, and example-skill links follow the new `skills/` layout. The deploys of `ce2c039` and `7192e8f` failed on 46 broken links because that layout was not on the guide's `main` yet; the rerun after the merge passed.
- **Ebook, cheatsheet and recap-card requests failed with a CORS error (guide #117)**: the portfolio's `vercel.json` sets `trailingSlash: true` (since 2026-09-04), so `/api/subscribe` answers 308 to `/api/subscribe/`, and browsers refuse a redirect on a CORS preflight. The whitepapers and cheatsheets pages now call `/api/subscribe/` directly (checked 2026-11-25: 308 without the slash, 405 to a GET with it, so no redirect). The Cowork landing already used the trailing slash.
- **Guide menu links unreadable below the charcoal card (guide #119)**: the sidebar override replaced Starlight's `min-height: max-content` with a viewport-based minimum while Starlight keeps `height: 100%`, so a long menu overflowed the card and its light links sat on the ivory page. The card now uses `height: auto`.
- **tilth removed from the token-saving catalog**: its maintainer's GitHub account no longer exists and the `jahala` name can be registered again (guide #116, withdrawn from the guide on 2026-11-23).
- **Tokenade removed from the token-saving catalog**: the launcher repository the entry cited was deleted, its replacement has 56 stars, and its only cost evidence comes from the THOL leaderboard run by its own author (checked 2026-11-25); the guide drops it too. The catalogue count in the token-savings description, the header menu and the FinOps page goes from 45 to 43 tools. THOL measurements of other tools stay, with the existing conflict-of-interest note.

### Changed

- Use Harness engineering expert as the compact author expertise label (localized in French on Cowork).

- Recompose the homepage hero: separate guide metrics, use a full-width topic navigation row and a compact horizontal author/Ambassador footer. Remove the volunteer-role caption.

- Redesign the author profile with a small Ambassador card, a prominent official title and 10 years in technical leadership.

- Whitepaper downloads point at the re-rendered PDFs of whitepapers 00, 01, 02, 03, 04, 07, 08, 09 and 10 (FR and EN), whose sources changed after the November 11 publication; the three cheatsheet PDFs are replaced with the November 23 render.
- Move the official Claude Community Ambassador mention into the compact author profile and align the guide hero layout with Cowork.

- Add The minimal harness guided exercise to the Whitepapers page.
- Add contextual links from Context Engineering Tools and AI FinOps to team training and budget audit, with a distinct campaign placement for each.

### Author profile alignment

- Align the author profile with the hands-on Fractional Chief AI Officer role, around fifteen years in software and eight to ten in technical leadership. Describe RTK as an early contribution and ongoing support, with no current active code contribution. Keep historical measurements and third-party attribution unchanged.

- **Security data: AgentSec 2.34.0, FakeGit agent-tool lures (November 6, 2026)**: `src/data/agentsec-security-feed.v1.json` mirrors the AgentSec feed byte for byte, which adds the `fakegit-archive-lure` detector (coverage `partial`) and the three FakeGit campaign events, and `src/data/security-data.ts` is regenerated from the guide compatibility database (252 records, 353 sources) with `scripts/sync-security-catalog.mjs`. The feed carries no indicators. `src/data/rss-entries.ts` adds "Fake agent-tool repositories: the FakeGit lures", linking to the new section of `/guide/security-hardening/` that credits Thomas Roccia's report. `agentsec-security-feed.test.ts` follows the new version, date and detector list.

- **Security data: scanning-tool commands corrected (November 4, 2026)**: `src/data/agentsec-security-feed.v1.json` mirrors the AgentSec feed byte for byte again, and `src/data/security-data.ts` takes the guide database fix: `mcp-scan` and Snyk Agent Scan now run as `uvx snyk-agent-scan@latest` instead of npm names Snyk does not publish, and Ferrok is the GitHub Action `uses: rfounds/ferrok-scan@v1`. Quiz question 13-025 now names Snyk Agent Scan and warns against the unrelated npm package `mcp-scan`.

- **Cmd+K: the Memory Systems page before the cheat sheet row (November 3, 2026)**: on the live index, "memory system" still opened the cheat sheet's "Memory System" row first, because its exact title (100 + 5) tied with the page's title prefix (90 + 15). The dedicated-page bonus in `src/scripts/search.ts` rises from 15 to 20, so the page leads; a new test reproduces the tie.

- **Security data: AgentSec 2.33.0 (November 3, 2026)**: `src/data/agentsec-security-feed.v1.json` mirrors the AgentSec feed byte for byte (243 advisories, 156 sources, 143 events) and `src/data/security-data.ts` is regenerated from the guide compatibility database (252 records, 349 sources) with `scripts/sync-security-catalog.mjs`. The batch adds 22 reviewed coding-agent and MCP advisories found through the mcp-cve-project index and five informational version floors. `agentsec-security-feed.test.ts` follows the new version, date and CVE count.

- **Memory Systems page: types, scope and actual use (November 3, 2026)**: `/memory-systems/` gains three sections from the updated guide: memory classified on four axes (content, form, scope, lifecycle) instead of a stack, where memory lives (machine-local, repository, shared) for Claude Code, Codex, Gemini, Copilot and Kiro, and the six-stage pipeline from captured to effective, with the MemUse result: over 8,000 SWE-bench Verified episodes, the resolve rate with memory stayed within 0.4 pp of a no-memory baseline. Tool cards are re-verified on November 3: claude-mem (Apache-2.0, secret redaction off by default, the v15.2.0 to v15.8.2 prompt upload incident), agentmemory (capture-only by default), doobidoo (Apache-2.0, `pip install mcp-memory-service`), Kairn and ICM; memorix and basic-memory are added. Guide links use the reader's real heading ids, all checked against the built page.

- **Cmd+K: landing pages first (November 3, 2026)**: `src/scripts/search.ts` adds a source bonus to matching results only: landing pages rank first, then other landing entries, then local guide pages, and GitHub links last. The external-link icon and new-tab behavior now apply only to off-site URLs. `src/data/search-index.ts` adds 12 page entries (Memory Systems and its three new sections, CLAUDE.md best practices, MCP or CLI, FinOps, Lean & AI, token savings, resources, downloads, projects). `scripts/build-guide-index.mjs` serves `guide/core/memory-systems.md` from the local reader instead of GitHub and gives memory keys readable titles; the guide search and content indexes are regenerated. New tests cover the ranking order, that a bonus never creates a match, the icon rule and the memory-systems mapping.

- **Announcement banner: November badge (November 3, 2026)**: the strip under the nav now reads "NOV 2026" with the same latest links (AI Design Patterns, Local vs cloud AI, Grill me, Changelog). `BANNER_ID` moves to `banner-ai-design-patterns-2026-11`, so visitors who dismissed the October strip see it again.

- **RSS: October and November security reviews (November 3, 2026)**: `src/data/rss-entries.ts` adds "October Security Review: AgentSec 2.31.0" (October 4) and "November Security Review: AgentSec 2.32.0" (November 2), each linking to its section of `/guide/security-hardening/`. The feed had announced no security review since September.

- **Security feed and catalogue: November 2 threat review (November 2, 2026)**: `src/data/agentsec-security-feed.v1.json` mirrors AgentSec database 2.32.0 byte for byte (219 advisories, 132 sources, 119 events), and `src/data/security-data.ts` is regenerated from the guide's compatibility database (228 records, 325 sources). The metadata test now expects `Threat DB v2.32.0`, November 2, 2026 and 219 tracked CVEs.

- **AI Design Patterns: last update date in the hero (October 28, 2026)**: under the title, `/ai-design-patterns/` now shows "Last updated: <date>" from the dataset's new `last_updated` field, in the same form as the guide reader pages. The date the Claude Code mechanisms were last verified stays in the crosswalk note and the method section. The JSON-LD `dateModified` uses the update date. New test: the update date is an ISO day on or after the verification date.

- **Claude Code reference refresh and re-rendered downloads (October 28, 2026)**: current models (Opus 5.5, Sonnet 5.5, Haiku 5.5) on the cheatsheet, glossary and MCP page; `/status` and `/debug` aligned with the official commands reference; 41 quiz questions corrected against the official docs, including 01-001, which now recommends the native installer. The Output Styles search entry lists the five built-in styles, and the guide search index is regenerated from the merged guide. Downloads now point to the re-rendered guide 3.44.1 edition: 26 whitepaper PDFs and their page counts, 116 recap-card PDFs and six series ZIPs (`whitepapers-data.ts`, `recap-cards-data.ts`), the local recap-card and daily cheatsheet PDFs, 26 EPUBs, and the 12 English card pages changed upstream (M08 to M11, T01, T03, T11, T13, T16, T18, T19, T21).

- **Resources menu: every author project listed (October 28, 2026)**: the Resources menu now shows a compact "More projects by the author" strip with every project from the profile manifest that is not already featured in the Build or Scale menu, the guide itself excluded (13 projects, including wt-sweep and agentsec-triage). `src/data/personal-projects.generated.ts` is regenerated from the profile manifest, which adds wt-sweep (19 projects). New test in `ecosystem-discovery.test.ts`; the homepage test now expects 19 projects and 50 diagrams, after the guide added the model pipelines diagram.

- **AI Design Patterns: redrawn infographics and BM25 router example (October 28, 2026)**: the lineage and analogy-breaks figures and five pattern cards are redrawn in the guide, and their alt text on `/ai-design-patterns/` follows. A Go further link can carry an image: the Content-Based Router card shows the BM25 skill router infographic under its links (new test: related images resolve to a copied guide image with alt text). Guide search and content indexes are regenerated.

- **AI Design Patterns: work-in-progress notice and Go further links (October 28, 2026)**: the hero of `/ai-design-patterns/` now says the page is an attempt to connect two vocabularies, not a reference, links to the guide's issues for corrections, and names youtube-video-insights and paper-insights as the research tools behind the sourcing. Each pattern card shows a **Go further** list from the dataset's new `related` field, with a kind label (Guide, Template, Author's project, Author's article). `repoPathHref` in `src/data/ai-design-patterns.ts` maps guide paths to the reader layout and other repository files to GitHub; two new tests check that mapping, the https scheme of external links, the authorship label, and that each guide link targets a generated page (the last check fails when a path is broken).

- **Guide reader: in-page anchors stay local (October 28, 2026)**: `scripts/prepare-guide-content.mjs` rewrote a bare `#anchor` link to an ultimate-guide chapter whenever a chapter had a heading with the same slug, even when the page had its own section. 61 links on 27 guide pages pointed to the wrong page, such as the Sources, Anti-patterns and Further reading entries in the AI Design Patterns contents. Anchors that exist in the page are now kept, and `src/data/guide-local-anchors.test.ts` fails if a generated page links its own heading to a chapter.

- **AI Design Patterns: corrections after an independent review (October 28, 2026)**: the analogy cards no longer claim that a facade enforces a contract or that the transcript fails because replay is not deterministic; turn and budget limits are described as the static half of a circuit breaker, with headroom on the budget cap.

- **AI Design Patterns: card gallery, talks and further reading (October 27, 2026)**: add a "One card per pattern" section to `/ai-design-patterns/` with the overview infographic and the 29 pattern cards from the guide (`/guide/images/ai-design-patterns/patterns/<id>.webp`), each linking to its guide card and listing conference talks opened at the right minute, and a "Further reading" section with practitioner articles and repositories. `src/data/ai-design-patterns.ts` exposes `PATTERN_CARDS` and `FURTHER_READING` from the synced dataset; two tests check one image per pattern (and its presence in the guide with `GUIDE_REPO_PATH`), timestamped YouTube URLs and known pattern references.

- Refresh the October announcement banner from the latest changelog: AI Design Patterns, the local versus cloud inference worked example and the grill-me interview section replace Mistral Large 4, AI FinOps and Lean & AI. Keep four links and reset the dismissed state with a new `BANNER_ID`.

- **AI Design Patterns (October 27, 2026)**: add `/ai-design-patterns/`, built only from the guide dataset `machine-readable/ai-design-patterns.json`, which `scripts/prepare-guide-content.mjs` now copies byte for byte to `src/data/ai-design-patterns.json` (new `syncAiDesignPatterns()`). The page shows the lineage and harness-map infographics, a crosswalk table of 21 patterns filterable by family with evidence and mapping badges, the divergent readings, where the analogy breaks, 8 agent-native patterns, a decision list, the anti-pattern map and table, and the inclusion method; images are served from the guide copy at `/guide/images/ai-design-patterns/`. Add `src/data/ai-design-patterns.ts` and its test (unique kebab-case ids, official doc links, divergent rows with distinct sources, known anti-pattern references, no em dash, and, with `GUIDE_REPO_PATH`, a byte-identical snapshot plus a guide heading for every anchor). Wire the Build menu, guide navigation and highlights, sitemap via the synced intent navigation, lastmod, an RSS `new_page` entry and a search entry, and rebuild the guide search indexes.

- **Search audit fixes (October 2026)**: fetch `/search-index.json` (270 KB) only when a visitor opens, hovers or focuses the search, instead of on every page; a failed load shows a message and is retried on the next open, not on every keystroke. Skip code blocks and diagrams as whole subtrees in the glossary tooltip scan and stop it once the 8-tooltip cap is reached. Give guide sitemap entries their source `lastUpdated` date instead of the build date. Add `og:image` to every guide page and declare the French full guide as `lang="fr"` with a French title, H1 and JSON-LD language, through a Starlight route middleware. Give `/team-metrics/` a title distinct from the guide page, announce the latest version in the `/releases/` H1 with the `claude --version` and `claude update` commands, redirect three role URLs that Search Console still reports as 404, and serve the 44 px author photo as a 2 KB WebP. Add built-output contracts for duplicated titles and guide descriptions, missing guide `og:image`, guide `lastmod`, source dates without a built page, the `/releases/` H1 and the French page language, and a `check-release-freshness.mjs` deploy smoke step that can also run outside GitHub Actions.

- Add a "Security practitioner" path to `/learning/` and a "Security practitioners" entry to the Start menu's "By role" column. The path starts with Anthropic's Cyber Verification Program, then links the guide's security scanner section, native sandboxing, sandbox isolation, data privacy, agentic pentesting and AI security engineer role, plus the security, threat and CVE pages.
- Fix the diagram guide tooltip's hover contrast: classify the link as a button so shared link styles cannot override its text color, use theme-specific button text, and show the same contrast with a visible keyboard-focus outline. Keep the tooltip open during keyboard focus and prevent native navigation for SVG xlink anchors. Browser checks cover the real built page, hover and focus in light and dark themes.
- Refresh all 49 diagrams from the corrected guide: derive each guide destination from its Source link, complete tooltips and source navigation across all 12 themes, calculate counts and FAQ content from the generated entries, and remove unsupported zero-JavaScript and CLS claims. Add Markdown-aware fragment checks and browser contrast checks to CI. Archive the initial audit findings and record the corrections and validation in the consolidated report.

- **Mistral Large 4 (October 7, 2026)**: publish the guide's reviewed October 6 launch dossier at `/guide/mistral-large-4/`, preserving dated prices, evaluator attribution, regional-inference constraints, and unresolved context and weight-release details. Add an ecosystem entry, announcement, navigation, search and RSS links; include the standard-tier sale rates in the FinOps calculator with their date and conditions. Rebuild guide content and search indexes from the canonical guide sources.

- **Visibility follow-up**: server-render the examples catalog and its 50 detail links, add related guide links, remove a stale hook-event count, track successful MCP copies and source clicks, prepare IndexNow ownership, and add a credential-gated daily GitHub traffic archive. Preserve dated Google/page baselines and the first real GitHub observation; search gains and GA4 receipt remain unverified.

- **MCP 1.3.5 public release**: refresh the MCP installation commands and public runtime evidence in all three LLM discovery files. Rebuild the MCP landing from the measured npm 1.3.5 runtime and matching public statistics, preserving 17 tools, 6 resources and 1 prompt.

- **AgentSec feed 2.31.0 (October 4, 2026)**: synchronized 184 canonical advisory records, 94 sources and 81 events; regenerated the 193-record compatibility catalogue without dropping nine historical guide-only entries. The 12 additions remain `not_detected`. Updated feed metadata expectations and regenerated both guide search indexes for the October security review. No detector coverage change.

- Put Lean & AI in the October announcement banner, while keeping four links and resetting the dismissed state for the new message.

- Add a worked legacy-change example to `/lean-ai/` and a Lean decision trail to `/context-engineering/`: distinguish a valid citation from correct behavior, test the actual edit path, finish one releasable unit before parallelism, and link context, harness, methodology and factory guidance. Label the controls as proposed and track their review cost.

- Connect `/lean-ai/` to Marek Kalnik's Lean standards and Factory's Agent Readiness: add a repository check before scaling agent output, distinguish readiness from delivery and user outcomes, and define poka-yoke beside the existing Lean terms.

- Add gstack and Matt Pocock's skills to the Lean lens on `/methodologies/`. Explain the demand, queue, testable-slice and feedback controls each pack exposes, and label the Lean mapping as an interpretation that needs local outcome measurement.

- Add a Lean software engineering lens to `/methodologies/` that checks each recommended stack against demand, WIP, built-in quality, revisable plans and recurring failures. Link primary Lean and Kanban methods plus inspectable RaiSE and Andon repositories, correct outdated BMAD and SDD descriptions, and avoid stacking two planning systems by default.

- Cross-reference `/lean-ai/` with the published portfolio articles and three inspectable open-source tools. Show exactly what ctxharness, cc-skill-usage and ccboard observe, and where the end-to-end user outcome still needs separate measurement.

- Reorganize `/lean-ai/` into a four-step reading path: map one request, inspect the verification queue, compare source-bounded software cases, and test a local measure. Give the two factory diagrams separate sections, move Lean terminology into a compact reference, distinguish a field study from practitioner accounts and adjacent examples, and present source readings as a ledger instead of another card grid. Keep the hero title, promise and actions together beside a useful flow summary, and link the Microsoft rollout and reviewer-load papers separately. Preserve the claims and sources.

- Ground the `/lean-ai/` factory analogy in Lean Software Development and Toyota terminology: define Just-in-Time/kanban, jidoka/andon, muda/mura/muri and kaizen in diagram captions and a reading key, with software-specific uses, limits and primary sources. Keep delivery time and user outcome as separate measures.

- Rework the two Gemini infographics on `/lean-ai/` as an agentic-factory analogy: a demand-to-user path with pull signal, quality stop and rework, plus a possible work-in-progress rack before verification. Display them at a narrower article width with prominent full-size links, explain pull, andon and user outcome in a reading key, and keep the stage signals and illustrative queue arithmetic in accessible HTML.

- Improve the `/lean-ai/` reading hierarchy with wide-screen hero and argument layouts, broader evidence grids, a clearer five-stage flow, distinct evidence-limit panels, responsive cards, visible keyboard focus, and immediate section rendering.

- Add the Globo task-cycle counterexample and the Siemens Lean quality-management study to `/lean-ai/`, with their comparators and evidence limits visible beside each case.

- Extend `/lean-ai/` with source-bounded Qonto, Theodo, Toyota and Lean Enterprise Institute cases, plus two open-source implementation examples. State what each source measured and what remains unknown.

- Refresh the French and English C03 PDF links and design-series ZIP links after the semantic anchors card correction.

- Sync the semantic anchors example, glossary and C03 card with the guide. Distinguish named methods from code-location comments and remove unsupported claims of reliable behavior.

- Deploys keep the hashed `/_astro/` files of the last 3 days of builds. GitHub Pages replaces the whole site and caches HTML for 10 minutes, so after the October 2 deploy a cached /token-savings/ page requested `index.CocZ0G8T.css`, which returned 404 and left the page unstyled. `scripts/carry-over-assets.mjs` restores earlier files from an `actions/cache` store without overwriting the current build (test: `scripts/test-carry-over-assets.mjs`). A new `smoke` job runs `scripts/check-deployed-assets.mjs` after deploy and fails when a page's CSS or JS, or a carried-over file, does not return 200.
- /token-savings/: new "Efficiency" sort in the catalogue and in "Results by tool", chosen by the visitor (name stays the default, so the server-rendered page is unchanged). The key is the median of a tool's third-party cost values, with token counts as a labelled fallback ("token count, not cost") and tools without a third-party result last; maker-run benchmark rows never count. A visible warning beside each control says the values come from different studies, tasks, models and units, so the order is an order of magnitude, not a verdict. The sort is a pure function in `token-saving-view.ts` (`efficiencyKey`, `rankByEfficiency`) with tests; no figure changed. Suggested by Arnaud Jeulin.
- Add a first-person TL;DR block (`id="tldr"`, new `src/components/global/Tldr.astro`, card tokens shared with the /memory-systems/ TL;DR) above the content of /finops/, /token-savings/ and /context-engineering/: what the maintainer thinks and where it is heading, with the RTK contribution disclosed in the /token-savings/ one. Suggested by Arnaud Jeulin.
- /token-savings/: a benchmark run by a tool's maker no longer counts as a third-party result for that tool, as the page's method already stated. Tokenade on THOL (maintained by Tokenade's author) and Parsec on the Dasein bench (operated by Parsec's maker) leave the results chart and the catalogue's third-party counts (33 to 31 results, 14 to 12 tools measured by a third party); both stay described under their project's own benchmark. New `makerOf` field on benchmarks, with a test. Reported by Sacha Morard.
- Agent Router marked "Soon" while its repository is private: a `SoonBadge` in the Build menu strip, the homepage companion grid and /projects/, "coming soon" in the link labels, and the card now opens the guide's model-routing section instead of the GitHub repository that returned a 404 in the link check. The `status` and preview URL come from the regenerated profile manifest.
- Personal projects regenerated from the profile manifest: Agent Router (featured in the Build menu and on the homepage) and Paper Insights added, 18 projects in total; the homepage companion grid moves to three columns so five featured cards do not leave one alone on a row.
- Announcement banner: link `/token-savings/` next to AI FinOps and the LLM market snapshot, replacing Skill Governance to keep four links; `BANNER_ID` bumped so visitors who dismissed the previous banner see it again.
- Extend `/token-savings/` into a neutral reference: a catalogue of 45 token-saving projects grouped by mechanism (`src/data/token-saving-catalog.ts`, `ToolCatalog.astro`), each with its own claim, the unit that claim uses, license, stars and last push read on 2026-09-30, and any third-party measurement; 37 smaller projects listed below the stated inclusion rule. Add Tura and Codepointer benchmarks, every current THOL row with its intervals and a corrected THOL method, a research section of 15 arXiv preprints (`ResearchPapers.astro`) split between cost studies and methods measured by their authors, eight claimed-versus-measured cards, a "sources examined but not used" section and a longer disclosure of the maintainer's RTK contribution. Redesign the page around a compact, searchable catalogue (one expandable row per tool, filters hidden until JavaScript runs), a sticky section nav, a results chart with one row per tool and one dot per study, and a neutral heading. The claims section moves to the bottom behind a caution block and lists every study per tool, with maintainer responses (RTK: issue #3157). Shared filter module (`src/scripts/benchmark-filter.ts`), view adapter (`src/data/token-saving-view.ts`), and `--bm-*` tokens moved to `src/styles/benchmarks-tokens.css`, with a dark-mode "worse" color distinct from the accent.
- Re-check every catalogue claim against the default-branch README: quotes made verbatim, RTK linked to `develop`, GitHub description figures shown separately when they differ, RTK AI Labs' response to the JetBrains study and Edgee's compression-lab results added. The /context-engineering/ benchmark card no longer headlines one RTK study.
- Disclose the maintainer's RTK contribution where RTK is presented (homepage token section, ecosystem data, glossary, cheatsheets t20, t22 and m12, quiz question 15-014, /ecosystem/mcp-vs-cli/), correct "creator of RTK" to "core contributor" on /faq/, and replace unsourced whole-session RTK savings with measured results.
- SEO: shorter /finops/ meta description, /finops/ in the HTML sitemap, `PAGE_DATES` for /finops/ and /token-savings/, an "AI FinOps" breadcrumb label, and the new pages in `public/llms.txt`.

- Lead the announcement banner with AI FinOps and the LLM market snapshot, rotating its id so dismissed visitors see it again. On /finops/, restyle the cost-regime cards, add the FinOps loop and verification infographics, list six corrected claims by error type, and link four field reports from the author's blog.

- Convert static page and component headings, and the diagram titles generated from the guide, to sentence case.

- Add the `/token-savings/` page: vendor claims for token-saving tools (Caveman, RTK, Ponytail, Headroom) against six public end-to-end benchmarks, a filterable explorer of 18 measurements with a signed cost scale, the share of tool-result tokens by tool in one measured workload, and an eight-point quality grid that names each publisher's interest. Data lives in `src/data/token-saving-benchmarks.ts` with tests; the page discloses that the site author is a core contributor to RTK. Register it in the header, the sitemap, the RSS feed, and the /finops/ "Go deeper" cards.

- Replace the static daily-cost bars on /finops/ with an interactive LLM cost calculator (`src/components/cost/CostCalculator.astro`): input, cache share, output and working days change the daily and monthly bill for 15 price rows, including Claude Fable 5.1, each with its vendor source; rows without a published cached price are marked as upper bounds, and DeepSeek off-peak rows are optional. The server-rendered default matches the reference workload, and prices and costs are tested in `src/data/llm-prices.test.ts`.

- Correct the /context-engineering/ benchmark cards: the RTK card now shows the JetBrains end-to-end result (+7.6% median cost per task at low effort) instead of RTK's shell-output figure, the prompt-caching card describes a lower price on cached input tokens rather than an API cost reduction, vendor percentages are removed from the tool taglines, and a note links to /token-savings/ with the RTK disclosure.

- Replace the /finops/ cost-lever table with an interactive lever-to-regime map: an accessible accordion of ten levers that works without JavaScript, SVG curves to the three cost regimes on wide screens, a dashed edge for off-peak pricing on coding plans, and a regime filter. Move lever and regime data to `src/data/finops-levers.ts` and replace hard-coded regime colors with theme tokens.

- Synchronize Claude Code v2.1.285, including `allowedProviders`, `claude --desktop`, time-limited background commands and the 1M context window behind custom `ANTHROPIC_BASE_URL` gateways. Update the release date used by structured data and the sitemap to September 29, 2026.

- Add the `/finops/` page for the guide's new AI FinOps section: three cost regimes, the FinOps loop applied to coding agents, ten cost levers with what each one does not solve, the daily cost of one reference workload across ten models, and claims that failed primary-source verification. Register it in the header (Organization & Economics), the guide navigation (AI FinOps and LLM Market Snapshot), the RSS feed, and the sitemap through the synchronized `intent-navigation.json`. Regenerate the search and content indexes so the new guide pages and the corrected programmatic-billing anchor resolve.

- Report external links that fda.gov redirects to its anti-bot page (`/apology_objects/abuse-detection-apology.html`, served with HTTP 404) as unverified instead of broken. The FDA draft guidance cited by the learning-with-AI page is still published; the scheduled link check had flagged it as a dead link.

- Synchronize Claude Code v2.1.282 through v2.1.284, including Sonnet 5.5, auto mode as the default for interactive sessions, the Ultracode toggle, model deny lists and managed-settings compatibility changes. Update the release date used by structured data and the sitemap to September 28, 2026, keep the five newest releases initially visible, and refresh the guide content search index.

- Show the September 26, 2026 publication date and guide version on the PDF/EPUB download pages, whitepaper catalog, recap cards, and daily cheatsheet. Mirror the date from the guide's publication registry during builds, and align catalog sitemap dates and structured metadata with the published edition.

- Synchronize the search index after the final guide-reference repairs and refresh the examples index while preserving exact filename case.

- Repair relocated architecture and learning source paths in quiz metadata and the reader index.

- Add English and French full-guide PDF/EPUB downloads. Refresh the complete bilingual whitepaper, recap-card and daily-cheatsheet catalog, page counts and series archives from the reviewed 3.43.0 sources. Preserve existing download URLs. Allow the security-catalog validator to use the configured guide checkout.

- Serve the six reviewed Gemini infographic variants with the updated guide reader and search indexes. Synchronize translation provenance from the committed guide.

- Refresh six guide reader pages and search indexes with the harness corpus supplement: review constraints, memory migration, explanation checks, tool recovery and review metrics. Sources remain scoped; no research experiment is claimed as locally reproduced. Clear both legacy and current Astro content-store locations during preparation so a rebuild serves the current guide text.

- Refresh guide search and content indexes for harness controls, recovery, source evaluations and human supervision. Rebuild the guide reader with three bilingual infographic topics and preserve the distinction between proposed controls and observed behavior.

- Refreshed the daily cheatsheet, model/context/fast-mode cards, and quiz answers against the September 24 Claude Code reference. Synchronized provider defaults, prices, effort, shortcuts, output styles, and task tools. Corrected the model examples on the MCP comparison page and the Agent Teams homepage summary. Rebuilt the guide reader and search data; updated the affected PDF/EPUB downloads and archive manifests.

- Synchronized AgentSec database 2.30.0, reviewed through September 24, 2026:
  172 canonical CVE/advisory records, 82 sources and 69 events. The searchable
  catalogue contains 181 records, including nine historical guide entries.
  All 41 additions are documented-only, with conditional remediation and
  unknown patched versions preserved. Updated the feed integration assertions.

### Documentation

- Synchronized Claude Code v2.1.280 and v2.1.281, including Opus 5.5, MCP browser flows and validation, gateway controls, permission fixes and compatibility changes. Updated the release date used by structured data and the sitemap to September 23, 2026. Show the five newest notable releases initially, with older entries available through the existing Show All control; its collapsed counter now derives from the visible cards. Release data generates the RSS entries automatically; the guide remains at version 3.43.0.

### Fixed

- Correct broken quiz sources, Learning and diagram links, example downloads, search targets and external references. Offer the French guide online until release assets are published. Validate every built page and interactive link dataset before deployment, with a complete public crawl after deployment.

- Added a daily scheduled rebuild to the deploy workflow. The build clones the guide repository, so the schedule propagates guide-only changes without the cross-repository token the guide's trigger workflow needed. That trigger had failed on every push since its token expired on 2026-05-28, unnoticed because each sync pushed this repository anyway.

- Rebuilt the guide search and content indexes after the guide repaired its positional references, so Cmd+K entries point at resolved anchors instead of bare file URLs. Picked up the Start / Build / Scale adoption layer, the revised ORF evaluation and the machine-readable architecture sections.

- Generate the interactive terminal datasets during deployment so the security explorer receives the current threat database alongside the rendered catalogue.

- Refreshed every compatibility catalogue category, derived MCP demo counts from the catalogue, clarified CVE/advisory totals across the site and added the September security review to RSS.

- Updated the AgentSec security feed to database 2.29.0 (September 12, 2026): 131 CVE/advisory records and 28 dated events. Preserved the distinction between documented intelligence and the two implemented detector families.
- Synchronized the searchable compatibility catalogue from 42 to 140 CVE/advisory records and refreshed component version floors. Added a deterministic sync/check command and a regression test for repository CVEs referenced by the feed. Nine historical guide-only records remain distinct from the 131 canonical AgentSec records.

- Synced six Claude Code releases through v2.1.269, the latest-release date, automatic RSS entries, and the security/behavior summary. Highlighted plugin evaluations, output-style switching, effort caps, cache repairs and Artifact permission-rule migration.

- Republished cleaned guide content without author workstation paths or DarkMoon/Strix revision tables. Added a build gate against workstation paths in rendered pages.

- Published DarkMoon/Strix guide and evidence pages in the site reader, with local search links, security navigation, and guide discovery.

### Skill ownership and lifecycle

- **Ownership guidance published on the ecosystem landing** (`src/pages/ecosystem/index.astro`): added personal, project or team, tool or vendor, and marketplace or global scopes; separated discovery from maintenance; documented the consume, fork, specialize, extract, or reject decision; and moved the full tool guide link from GitHub to the public landing. The visible tool count now matches the 26-item dataset.
- **Retirement evidence added to context engineering** (`src/pages/context-engineering/index.astro`): documented `/skill-doctor` scope and availability limits, treated low use as a review signal, required representative with-skill and without-skill comparisons, kept the human decision explicit, and moved archives outside discovered skill directories.
- **Quiz and discovery surfaces synchronized** (`src/content/questions/05-skills/`, `src/data/rss-entries.ts`, `src/components/global/AnnouncementBanner.astro`, and generated search indexes): corrected 10 skill questions covering ownership, `allowed-tools`, Skill Evals, Spot Outgrowth, skills versus harnesses, community security, and `/skill-doctor`; added the September announcement and RSS entry; removed a duplicate translation feed item; and routed context-engineering search results to the landing instead of GitHub.
- **Guide source regenerated and guarded** (`scripts/prepare-guide-content.mjs`, `scripts/build-guide-index.mjs`, and tests): rebuilt the public reader and both search indexes from the current guide, updated the Skills chapter description, synchronized the latest Claude Code release date assertion, and added regression coverage for the new landing content and route mapping.

### Open-source project galaxy

- **Intent-based project discovery** (`src/pages/projects/index.astro`, `src/data/personal-projects.generated.ts`, and homepage data): replaced the independent 12-project list with 16 projects grouped into five routes generated from the canonical GitHub profile manifest. The homepage highlights featured companion projects, while the full personal project hub exposes format and secondary labels without copying volatile statistics.

### Claude Code Ultimate Guide MCP

- **Dedicated product route and discovery** (`src/pages/mcp/`, `src/components/mcp/McpTerminal.astro`, homepage MCP proof, Resources, Cmd+K, header, HTML sitemap, and XML sitemap): added a public `/mcp/` page for installation, verified runtime capabilities, compatibility, privacy limits, dated npm distribution evidence, methodology, FAQ, and technical sources. The page consumes fail-closed machine-readable evidence from the guide repository and states that npm downloads do not measure users, active installations, sessions, or executions.
- **Progressive copy interaction** (`src/components/mcp/McpTerminal.astro`): kept the installation command readable without JavaScript and added an accessible copy status for success and failure.
- **Unsupported daily-user claim removed** (`src/components/global/Footer.astro`): replaced the inherited "500+ developers use daily" statement with a factual description of the free, open-source guide. npm downloads remain distribution events, not evidence of active users.
- **Evidence consistency hardened** (`src/utils/mcp-product-data.ts`, `src/components/landing/McpProof.astro`): the landing now rejects mislabeled 7-day or 30-day windows, mismatched period end dates, and non-monotonic download totals. The homepage teaser derives its pinned npm command from the same public runtime evidence as `/mcp/`.
- **Footer and XML sitemap completed** (`src/components/global/Footer.astro`, `astro.config.mjs`): added the MCP product page to both footer variants and assigned `/mcp/` explicit monthly sitemap metadata with priority `0.9` and the dated `2026-08-31` snapshot.

### AI coding cost controls

- **Cost controls synchronized across landing discovery** (`scripts/build-guide-index.mjs`, `src/data/guide-search-entries.ts`, `src/data/guide-content-entries.ts`, `src/data/guide-navigation.mjs`, and `src/data/rss-entries.ts`): exposed request-, task-, and delegation-level routing, progressive interactive spend gates, terminal budgets for unattended workloads, cache effects, and the Databricks evidence boundary in Cmd+K, the guide portal, the public guide reader, and RSS. Corrected AI Unit Economics and API Gateway search results to use their local landing routes instead of GitHub URLs.
- **Cost-control discovery regression tested** (`src/data/landing-sync.test.ts`): added assertions for the two guide cards, RSS entry, local Cmd+K routes, and generated guide-content route.

### AI roles landing synchronization

- **Role discovery page redesigned** (`src/pages/roles/index.astro`, `src/components/landing/RoleQuiz.astro`, `src/styles/roles-page.css`, `src/scripts/role-catalog.ts`): unified the page on one content grid, embedded the role quiz in the hero, added local navigation and accessible evidence-label filters, replaced the dense career table with profile-based path cards, moved front-end and compensation evidence after the catalog, removed unexplained card highlighting, and consolidated taxonomy definitions into an expandable note. The catalog defaults to durable role families while preserving all 22 profiles without JavaScript.
- **Role catalog filtering tested** (`src/scripts/role-catalog.test.ts`): added DOM-level coverage for the default role-family view, category switching, visible-card counts, and pressed-state accessibility.
- **Role catalog and metadata corrected** (`src/data/ai-roles.ts`, `src/data/ai-roles.test.ts`, `src/pages/roles/`, `src/components/landing/PersonaRouting.astro`): synchronized the public landing with the guide's 22 reviewed profiles and August 31, 2026 evidence labels. The role count, visible update month, JSON-LD date, profile dates, and home-page summary now derive from one catalog and ISO date, with regression tests for count, date, unique ids, and the canonical title set.
- **Front-end role evolution added with evidence boundaries** (`src/pages/roles/index.astro`): added the Stack Overflow 2025 self-identification data and LinkedIn 2026 hiring-skill signal without presenting either as proof that AI caused fewer front-end titles. Recommends broader Software Engineer or Product Engineer positioning while preserving front-end technical depth.
- **Unsupported market claims removed** (`src/pages/roles/`): replaced secondary-site salary averages and the unsourced candidate statistic with employer-, location-, level-, and date-specific compensation examples plus portfolio evidence. Reclassified role cards as role families, specializations, capabilities, or title qualifiers.

### Translation governance

- **Translation status route and discovery surfaces** (`astro.config.mjs`, `src/data/guide-navigation.mjs`, `scripts/build-guide-index.mjs`, `src/data/guide-search-entries.ts`, `src/components/global/Footer.astro`, and `src/pages/sitemap/index.astro`): added the generated `/guide/translations/` page to the sidebar, curated guide navigation, footer, Cmd+K index, HTML sitemap, and XML sitemap. The page links the English and French project editions plus Chinese, Ukrainian, and Latin American Spanish community adaptations with evidence boundaries. Community repositories remain normal links rather than unsupported `hreflang` alternates; the built page keeps a self-referencing canonical URL.

### Guide navigation and public changelog

- **Translation status and community editions** (`src/data/guide-navigation.mjs`, `src/data/rss-entries.ts`, `src/components/global/AnnouncementBanner.astro`, Cmd+K, and sitemap): added the public `/guide/translations/` route to the guide portal and discovery surfaces. The page links the credited Simplified Chinese and Ukrainian community projects while displaying their independent, unofficial status, recorded versions, synchronization dates, and coverage beside the canonical English and maintained French editions.
- **Readable changelog history** (`src/pages/changelog/index.astro`, `src/components/changelog/ChangelogItem.astro`, `src/utils/guide-changelog.ts`): replaced the wide card and multi-column wall with a single-column release history ordered newest to oldest. Versions, dates, source links, related guide pages, concise summaries, and expandable technical details now form a readable hierarchy on desktop and mobile. The parser also merges repeated categories, accepts annotated legacy version headings, and rejects unsupported headings instead of assigning changes to the wrong release.
- **Dedicated guide changelog** (`src/pages/changelog/index.astro`, `src/utils/guide-changelog.ts`): added a public `/changelog/` page generated from the guide repository's `CHANGELOG.md`. It clearly separates guide updates from `/releases/`, which remains the Claude Code CLI version history.
- **Shared guide information architecture** (`src/data/guide-navigation.mjs`, `scripts/prepare-guide-content.mjs`, `src/pages/sitemap/index.astro`): replaced the stale hard-coded `/guide/` table with a current editorial portal and reused the same curated topic model in the readable HTML sitemap. Current agent-engineering, context, economics, security, team operations, ecosystem, role, and workflow pages are now visible without pretending the HTML page is the exhaustive XML sitemap.
- **Discovery surfaces synchronized** (`astro.config.mjs`, header, footer, announcement banner, Cmd+K, home updates, RSS, and sitemap): the guide changelog now has its own searchable route, RSS release anchors, navigation labels, XML sitemap entry, and announcement link. Removed the inactive guide-changelog fetcher and styles from the Claude Code releases page.

### Subscription Strategy

- **Team-scale AI budgeting page synchronized** (`src/data/guide-search-entries.ts`, `src/data/guide-content-entries.ts`, `src/data/rss-entries.ts`, `src/pages/sitemap/index.astro`, `src/components/global/AnnouncementBanner.astro`): rebuilt the guide reader and Cmd+K index from the corrected source page, kept the public RSS, banner, and sitemap routes, and exposed Team seat limits, usage-priced Enterprise, routed-API controls, timestamped practitioner evidence, and scenario-bound self-hosting economics without turning any benchmark into a portable fleet forecast.
- **Recap-card downloads published locally** (`public/cheatsheets/pdf/`, `.gitattributes`): added the 65 generated one-page PDF downloads used by the recap-card routes and marked PDF and EPUB assets as binary so Git reviews do not expand them as text.


### Team Metrics and Practitioner Evidence

- **WP11 EPUB downloads restored** (`public/ebooks/epub/{en,fr}/11-team-metrics.epub`, `src/data/whitepapers-data.ts`): published both language editions of Team Metrics in the AI Era and re-enabled EPUB in the email download form. A regression test now requires both advertised files to exist and be non-empty, preventing another emailed 404 (guide issue #56).
- **Current DORA model synchronized** (`src/pages/team-metrics/index.astro`, `src/content/questions/17-team-metrics/`, `astro.config.mjs`): replaced the legacy four-metric presentation with DORA's current five metrics, including Failed Deployment Recovery Time and Deployment Rework Rate. Updated the quiz, page metadata, and modification date against DORA's official metric history.
- **Practitioner evidence expanded** (`scripts/build-guide-index.mjs`, `src/data/rss-entries.ts`, `src/pages/sitemap/index.astro`): added the 62-video Pavan Belagatti corpus to the guide reader and Cmd+K source set, expanded the Practitioner Insights description to six source corpora, and exposed Practitioner Insights plus Agentic Software Factories in the HTML sitemap.

### Glossary

- **Accessible Markdown glossary tooltips** (`src/components/starlight/GlossaryTooltips.astro`, `src/scripts/glossary-tooltips.ts`): the guide reader now enriches the first verified occurrence of up to eight allowlisted terms per page with glossary definitions and direct links. Matching is boundary-safe and excludes headings, links, code, forms, diagrams, and existing interactive content. Tooltips work with hover, focus, Enter, Space, Escape, outside click, and touch. Viewport clamping prevents mobile overflow, delayed closes cannot hide a newly focused tooltip, original prose casing is preserved, and duplicate route slugs fail the build. Glossary counts now derive from the 173-term source of truth.

### Agent Harness Map

- **Evidence and optimizer research published** (`src/data/guide-search-entries.ts`, `src/data/guide-content-entries.ts`, `src/data/rss-entries.ts`): rebuilt the guide reader and both search indexes from guide commit `46f347f`. The public pages now expose the model-harness pair, scaffold-effect evidence, repeated-run evaluation, security and observability controls, and the separate research layer for ADAS, AFlow, ACE, GEPA, Meta-Harness, Agentic Harness Engineering, and HarnessOpt-Bench. The RSS description now names the optimizer and meta-harness layer.

- **Evidence-backed landscape synchronized from the guide** (`src/content/docs/`, `src/data/guide-content-entries.ts`, `src/data/rss-entries.ts`, `src/components/global/AnnouncementBanner.astro`, `src/content/cheatsheets/`, `src/data/recap-cards-data.ts`): rebuilt the guide reader around a pinned 160-project source directory plus 31 guide supplements, a strict 42-runtime map, 14 adjacent control planes, verified project links including Devin, dated GitHub stars, three explanatory visuals, and the new C14 recap card. The RSS entry and dismissible banner now describe the published scope instead of the former 33-runtime snapshot. C14 now has bilingual one-page A4 downloads and correct publication metadata; the refreshed C12, M16, and T22 cards also use the locally published bilingual PDFs.

- **Final Agent Harness Map visuals and search entries published** (`src/data/guide-search-entries.ts`): rebuilt the guide reader with the three selected Gemini infographics, corrected the selection visual to the canonical pilot size of 8 to 12 real tickets, and regenerated the search entries against the expanded landscape headings.

### Documentation

- **AgentSec multi-detector coverage synchronized** (`src/data/agentsec-security-feed.v1.json`, `src/data/agentsec-security-feed.ts`, `src/data/agentsec-security-feed.test.ts`, `src/pages/security/index.astro`): mirrored the canonical ClawHavoc detector metadata and replaced the order-dependent single-detector view with a stable list. The security page now presents both Shai-Hulud repository evidence and the exact ClawHavoc skill-domain boundary, while preserving supported inputs, sources, limitations, and explicit capabilities outside the scan.

- **"6 months of daily practice/use" updated to "over a year"** (`src/pages/faq/index.astro` x3, `src/pages/compare/index.astro`, `src/pages/compare/[slug].astro`): the wording dated back to the guide's first release and had not been revisited since. Same fix applied in the guide repo's `README.md`.
- **AgentSec CoSnitch intelligence synchronized** (`src/data/agentsec-security-feed.v1.json`): updated the public security view with the 2026-08-24 AgentSec feed, two reviewed sources, and one `CVE-2026-24301` event. CoSnitch affects a hosted Microsoft Copilot endpoint and remains `not_applicable` to repository scanning; detector and runtime database counts stay unchanged.
- **GitHub star counts resynced from the guide's live API refresh (2026-07-27)** (`src/data/ecosystem-data.ts`, `src/data/glossary-data.ts`, `src/pages/memory-systems/index.astro`, `src/pages/ecosystem/mcp-vs-cli.astro`, `src/pages/context-engineering/index.astro`, `src/components/landing/MemorySystems.astro`, `src/components/landing/TokenOptimization.astro`): every hardcoded star count on the landing (RTK, ccusage, claude-mem, agentmemory, ruflo, and others) was updated to match the guide repo's live `gh api` refresh, following the mandatory guide-first sync order. Added a visible "star counts verified" note on the memory-systems page and its `MemorySystems.astro` card.

### Added

- Visible Official Claude Community Ambassador · Paris link below the homepage title on desktop and mobile, synchronized with the guide README.

- **Monitor and safe event delegation synchronized from the guide** (`src/data/guide-search-entries.ts`, `src/data/guide-content-entries.ts`, `src/data/rss-entries.ts`, `src/components/global/AnnouncementBanner.astro`, `src/pages/sitemap/index.astro`): indexed the new Monitor/WebSocket workflow in Cmd+K and full-content search, added its guide-reader route to the sitemap and RSS feed, and surfaced it in the dismissible announcement banner. The landing summary preserves the guide's security boundary: inbound events are data, Codex starts read-only, and write access requires an explicit gate plus an isolated worktree.
- **Supply-chain triage example indexed** (`src/data/examples-data.ts`): synchronized the landing catalogue with the guide's published `supply-chain-triage.py` example and replaced the raw Python docstring delimiter with a concise public description.
- **AgentSec security feed integration** (`src/data/agentsec-security-feed.v1.json`, `src/data/agentsec-security-feed.ts`, `src/pages/security/index.astro`): the security page now reads AgentSec and threat-database versions, dates, six headline metrics, detector coverage, and reviewed incident fiches from one versioned public artifact. Added the **Verify Your Repository with AgentSec** block, source links, fail-closed feed parsing, and CI checks that reject drift from the guide mirror.
- **Quiz "View in documentation" links resolve to cc.bruniaux.com** (`src/utils/resolve-doc-link.ts`, `src/pages/api/questions.json.ts`, `src/pages/quiz/index.astro`): The quiz "View in documentation" button now points at the published guide on `cc.bruniaux.com/guide/` when the referenced file has a page there with a matching heading anchor, instead of always sending users to the raw GitHub source. The `/api/questions.json` endpoint computes a `doc_url` per question at build time via a shared resolver that mirrors `prepare-guide-content.mjs` (chapter-split lookup for `ultimate-guide.md`, flattened `core/security/ecosystem/roles/ops` subdirs, `workflows/`), recomputing the site anchor with the rehype-slug slugger rather than reusing the stored GitHub-style anchor. Anything not published (or with an anchor that matches no real heading) still falls back to the GitHub blob URL.
- **Step by Token in /learning page** (`src/pages/learning/index.astro`): New "Go Deeper: Understand the Model" section with a card linking to stepbytoken.com. 21-chapter free interactive guide by Dimitri Mérault covering LLM mechanics (tokenization, attention, agents/MCP, prompt engineering, KV cache). Positioned between "Ready-to-Use Templates" and Methodologies.

### Fixed

- **Every relative image link in a guide subdirectory file (`guide/ecosystem/`, `guide/core/`, etc.) 404'd on the rendered site** (`scripts/prepare-guide-content.mjs`, `plugins/remark-guide-links.mjs`): user-reported browser console errors and a broken-image icon on the newly-illustrated `local-vs-cloud-inference` page. Root cause: source markdown references images as `../images/x.webp` (correct relative path on GitHub, one directory up from `guide/ecosystem/` to `guide/images/`), but the rendered page's `src` attribute came out as literal `/guide/../images/x.webp`, which the browser normalizes to `/images/x.webp`, a URL that does not exist (the real path is `/guide/images/x.webp`). This affected every image referenced from a guide subdirectory, not just the 3 new ones: `guide/core/architecture.md`'s pre-existing `mcp-architecture-diagram.svg` had been silently broken in production the same way, unnoticed until now. Two fixes attempted before finding the real cause: first patched `resolveGuideLink()` in `remark-guide-links.mjs` to strip leading `../` segments before an `images/` path, but that plugin's own header comment already documented why it wouldn't help (Astro 5's Content Layer API doesn't reliably invoke custom remark plugins on cached content collection files), confirmed by a full rebuild still showing the unfixed `/guide/../images/` output. The actual fix lives at the layer that already handles `.md` cross-links reliably: a new `rewriteRelativeImageLinks()` raw-string replace in `prepare-guide-content.mjs`, called alongside the existing `rewriteRelativeGuideLinks()` at both write sites, rewriting any `![alt](../images/x)`-shaped path (any depth of `../`) to the absolute `/guide/images/x` the file is actually served at. Verified in the built HTML: all 4 previously-broken image `src` attributes (the 3 new local-vs-cloud-inference images plus the pre-existing architecture.md one) now resolve correctly. The `remark-guide-links.mjs` change was kept (harmless, more correct in principle) even though it isn't the operative fix for this content path.
- **`/execute` removed from the site: it is not a Claude Code command** (`src/pages/cheatsheet/index.astro`, `src/content/cheatsheets/m05-plan-mode.md`, `src/data/diagrams-data.ts`, `src/content/questions/06-commands/006-*.md`, `src/content/questions/10-reference/028-*.md`): the command appears nowhere in the official reference at `code.claude.com/docs/en/commands` nor anywhere in the 5,248-line upstream CHANGELOG, yet the site taught it as the way to leave Plan Mode in five places. The quiz contradicted itself: `02-009` correctly stated "there is no /execute slash command in Claude Code" while `06-006` told readers to use it. Plan Mode is exited by approving the plan Claude presents or with `Shift+Tab`. Question `10-028` also described a nonexistent "Execute Mode"; its explanation now walks the real `Shift+Tab` mode cycle.
- **7 quiz questions pointed `official_doc` at a URL that now serves a different page** (`src/content/questions/01-quick-start/003-*.md`, `src/content/questions/06-commands/00{1,2,3,4,5,6}-*.md`): `code.claude.com/docs/en/slash-commands` returns the "Extend Claude with skills" page today, not the commands reference. The three questions about built-in commands now point at `/docs/en/commands`, the four about custom commands at `/docs/en/skills`.
- **`/less-permission-prompts` renamed `/fewer-permission-prompts`** (`src/data/glossary-data.ts`, `src/content/cheatsheets/m09-slash-commands.md`, `src/content/cheatsheets/t03-permission-modes.md`): the old name is what shipped in v2.1.111 and stays correct in `releases.ts` and `rss-entries.ts`, which are historical records. Everywhere the site presents the command as currently usable it now uses the official name. The glossary definition also said "reduce the frequency of permission prompts while maintaining security boundaries", which describes auto mode rather than a skill that writes an allowlist.
- **Cheat card `t03-permission-modes` was two mode-model revisions behind** (`src/content/cheatsheets/t03-permission-modes.md`): its table listed "Auto-accept all" on `Shift+Tab x2` (that cycles to Plan mode), had no `plan`, `auto` or `dontAsk` rows, and presented `/less-permission-prompts` as the way to enter an "Auto (Max users)" mode, conflating a skill that writes an allowlist with a classifier-driven permission mode. The recap-card source in the guide repo had already been corrected in the July 3 pass; this copy had never been regenerated. Now carries the six canonical mode names with their real activation paths.
- **Cheat cards `t01-commandes-essentielles` and `m09-slash-commands` corrected against the official reference** (`src/content/cheatsheets/`): T01 listed a `/sessions` command that does not exist, gave `#file` as "add file to context" when the `#` quick-memory shortcut was removed upstream (the file-reference syntax is `@file`), told readers to add `{"vim": true}` to settings when the key is `editorMode: "vim"`, and mapped `Ctrl+J` / `Cmd+J` to "open Claude Code". M09 described `/undo` as "revert last action" (it is an alias of `/rewind`), `/tui` as "toggle terminal UI mode" (it picks the renderer), `/focus` as "set focus area for current session" (it is a fullscreen-only view toggle), `/proactive` as "toggle proactive suggestions" (alias of `/loop`), and dated `/ultrareview` to v2.1.120 (v2.1.114; v2.1.120 added the CI subcommand). M09 gained `/code-review` and `/doctor` rows plus a link to the official reference.
- **Landing build was failing on invalid JavaScript in `examples-data.ts`** (`src/data/examples-data.ts`, guide repo `scripts/generate-examples-data.py`): the generator emitted category keys unquoted, so the eight keys containing a hyphen (`hooks-bash`, `hooks-powershell`, `claude-md`, `team-config`, `github-actions`, `mcp-configs`, `context-engineering`, `semantic-anchors`) were not valid bare identifiers and esbuild aborted the build with `Expected "}" but found "-"`. The generator now quotes any key that is not a valid identifier, and the file was regenerated. `pnpm build` passes again: 428 pages.
- **Quiz `doc_reference` anchors** (`src/content/questions/**/*.md`, 97 files): Fixed 15 `anchorAlgoMismatch` entries (GitHub-style anchors that keep consecutive hyphens, e.g. `tier-2-specification--architecture`, now collapsed to the site's rehype-slug format `tier-2-specification-architecture`) and 82 of 90 `staleAnchor` entries (anchors pointing at headings renamed, renumbered, or moved since the question was written, verified against the actual heading text in each guide source file). 6 questions were redirected to a different guide file where the exact content they reference now actually lives (`guide/core/memory-systems.md`, `guide/ecosystem/ai-ecosystem.md` ×3, `guide/ops/ai-traceability.md`, `guide/workflows/skeleton-projects.md`). 3 questions (`12-006`, `12-008`, `12-011`) had `doc_reference.file` normalized from `guide/architecture.md` to the real current path `guide/core/architecture.md`. 8 entries (`03-018`, `13-016`, `13-018`, `13-020`, `13-021`, `13-026`, `13-029`, `13-030`) remain flagged: their referenced content (the verification-loops 8-domain checklist, DNS rebinding, the ClawHavoc campaign, the zaycv author, safedep vet, Bitsight stats, the SAFE-MCP framework) was fully removed from `security-hardening.md` in a later rewrite, with no surviving equivalent heading anywhere in the guide.

## [2.9.1] - 2026-03-25

### Fixed

- **Mermaid diagrams in guide pages** (`scripts/prepare-guide-content.mjs`): Mermaid code blocks in guide content pages (`/guide/ai-ecosystem/`, `/guide/sandbox-native/`, `/guide/sandbox-isolation/`, `/guide/workflows/event-driven-agents/`, `/guide/ultimate-guide/09-advanced-patterns/`) were rendering as syntax-highlighted code instead of diagrams. Blocks are now pre-rendered to SVG at build time using `mmdc` (same approach as the `/diagrams/` page). Two SVGs per block (neutral + dark themes) toggle via `[data-theme]` CSS attribute.
- **Shared mermaid helper** (`scripts/lib/render-mermaid.mjs`): Extracted `renderSVG` function from `build-diagrams-data.mjs` into a shared module reused by both scripts.
- **Dark/light theme CSS** (`src/styles/starlight-overrides.css`): Added `.mermaid-diagram` CSS rules that toggle light/dark SVG variants based on Starlight's `data-theme` attribute.

## [2.9.0] - 2026-03-17

### Added

- **3 new AI role profiles** (`/roles/`): MLOps Engineer, AI Developer Advocate, AI Orchestration Engineer added to role cards, salary benchmarks, and career decision matrix. Role count: 13 → 16.
- **Role quiz scoring** (`src/data/role-quiz.ts`): 3 new roles now surface in quiz results. Scores added across 11 existing question options (MLOps: Q1/Q6/Q9/Q11, DevAdvocate: Q2/Q5/Q10, Orchestration: Q7/Q8/Q9). Explanations added for each.

### Changed

- **`/roles/` - "What's Not a Role" section**: Removed "Orchestration Engineer" card - confirmed real job postings at Vista Equity, Zapier, Heidi Health, Adobe (March 2026).
- **`/roles/` - axis tags**: Production-facing axis now includes MLOps Engineer, AI Developer Advocate, Orchestration Engineer.
- **SEO**: Meta description, JSON-LD keywords, `dateModified` updated for roles page.

## [2.8.0] - 2026-03-13

### Added
- **Ecosystem page (`/ecosystem/`)** - interactive browser for 25 community-built tools extending Claude Code
  - Filterable by category (8), status (stable/beta/alpha/watch), and text search
  - Cards with install command, language badge, expandable features/limitations/links
  - URL hash navigation (`#rtk` scrolls to and expands that tool's card)
  - Count-up animation on stats strip (25 tools, 8 categories, 6 languages, 4 stable)
  - "Recommendations by Persona" table (6 personas)
  - "Known Gaps" section (6 missing pieces in the community ecosystem)
  - Source: `src/data/ecosystem-data.ts` (25 tools manually extracted from `guide/ecosystem/third-party-tools.md`)
- **Header "More" dropdown** - added "Ecosystem" link between "AI Roles" and "Context"

## [2.7.0] - 2026-03-10

### Added
- **Section Cheat Sheets (`/cheatsheets/`)** - 57 fiches recap A4 lisibles en ligne
  - Script de conversion `scripts/convert-recap-cards.mjs` : QMD → MD content collection + copie PDFs
  - Collection Astro `cheatsheets` avec schema Zod (`cardNumber`, `category`, `difficulty`, `order`)
  - Page index `/cheatsheets/` : stats, tabs de filtrage (All / Technique / Méthodologie / Conception), grille responsive, badges colorés par série (T=orange, M=bleu, C=vert), pills de difficulté, download PDF inline
  - 57 routes dynamiques `/cheatsheets/[slug]/` : rendu Markdown, navigation prev/next dans la série, bouton download PDF, breadcrumb
  - Navigation header "Cheat Sheet" → "Cheat Sheets" pointant vers `/cheatsheets/` (ancienne page `/cheatsheet/` conservée et liée depuis l'index)
  - Footer mis à jour en cohérence
  - Entrée `page-cheatsheets` ajoutée au search index global (Cmd+K)
  - Script câblé dans `pnpm build:cheatsheets` et dans le build principal

## [2.6.1] - 2026-02-21

### Fixed
- **Broken anchor links in guide chapter pages** - Quick jump links and table of contents in `00-introduction.md` now correctly navigate to the target chapter instead of staying on the same page
  - Root cause: bare anchors (`#11-installation`) were not rewritten because Astro 5 Content Layer API caches rendered content, bypassing the remark plugin entirely
  - Fix: `scripts/prepare-guide-content.mjs` now rewrites cross-chapter bare anchors at content preparation time (before Astro's cache), using the already-built `anchorMap`
  - Same-page anchors (`#before-you-start`, `#tldr-the-5-minute-summary`) are preserved unchanged
  - Applies to all guide files, workflow files, and ultimate-guide chapters

## [2.6.0] - 2026-02-19

### Added
- **Starlight Guide Reader** - Full in-site guide reader at `/guide/`
  - `@astrojs/starlight` integration (replaces `@astrojs/mdx`)
  - `scripts/prepare-guide-content.mjs` - copies guide `.md`, splits `ultimate-guide.md` by chapter, copies images
  - `plugins/remark-guide-links.mjs` - rewrites relative links (`.md` → `/guide/…`, images → `/guide/images/`)
  - Custom Starlight `Header.astro` + `Footer.astro` in `src/components/starlight/`
  - `src/styles/starlight-overrides.css` - matches site design tokens
  - CI pipeline updated: clones guide repo then runs prepare script before build
  - Sitemap: `/guide/` pages at priority 0.85, changefreq weekly

### Changed
- **Navigation**
  - "Guide" added as first main nav link
  - "Learning" promoted from secondary to main nav
  - "Compare" moved to secondary "More" dropdown
  - "Read Guide" CTA now links to `/guide/` (was GitHub repo)
- **Compare page** - major redesign: new Workflow Patterns section with tab navigation
- **Learning page** - section reorder ("Choose Your Path" promoted to top), component extraction (`Onboarding.astro`, `Methodologies.astro`), tagline updated
- **Community section** - removed French community callout (devw.ai)

### Security
- New CVE: `CVE-2026-23744` MCPJam - **Critical**, remediation: audit servers
- New threat campaign: `hightower6eu` Publisher - 314+ malicious skills, credential theft via fake API workflows (Feb 2026)
- Threat DB bumped to **v2.1.0**

## [2.5.1] - 2026-02-19

### Changed
- Synced guide version badge: 3.27.6 → 3.27.8
- Updated template counts: 113/116 → 161 across HeroBanner, GuideComparison, index
- Updated `dateModified` to 2026-02-19 in JSON-LD structured data

## [2.5.0] - 2026-02-19

### Added
- **Floating Feedback FAB** (`FeedbackFab.astro`)
  - Fixed bottom-right button accessible on every page
  - Two GitHub issue templates: bug report & feature request
  - Smooth open/close animation, keyboard-accessible

### Changed
- **Quiz - Full Width Layout**
  - Removed inner `max-width: 800px` constraint on `.quiz-container`
  - Quiz now spans the full container width (1200px), matching the header
- **Quiz - Markdown Rendering in Explanations**
  - `formatExplanation()` now parses `**bold**`, `*italic*`, and newlines (`\n → <br>`)
  - Code blocks and inline code protected via placeholder pattern before transformation
  - Fixes raw `**WHAT**` / `**WHERE**` text visible in explanation boxes

### Fixed
- **Cheatsheet PDF** - Regenerated to fix context-bar height bug on page 7
- **`robots.txt`** - Corrected sitemap URL to `sitemap-index.xml`
- **Cheatsheet PDF static serving** - Moved to `public/` for correct Astro static asset serving

### Sync
- **Claude Code releases** - Updated timeline to v2.1.47
- **Guide v3.27.6** - Sonnet 4.6 as default model, 200K vs 1M context comparison
- **Guide v3.27.5** - Content & search index sync

## [2.4.2] - 2026-02-10

### Fixed
- **Quiz accuracy stat misleading display**
  - Renamed "📊 X% get this right" → "📊 Your accuracy: X%"
  - Hidden accuracy stat until user has 3+ attempts on a question
  - Prevents misleading 0% or 100% display on first attempt
  - Clarifies that stats are personal, not community-wide

## [2.4.1] - 2026-01-21

### Changed
- **Enhanced Cowork CTA in Hero Section**
  - Replaced simple text crosslink with styled box component
  - Added visual prerequisites: "macOS only" and "Pro $20/mo" tags
  - Added "Get Started with Cowork →" button linking to getting-started guide
  - Gradient purple/pink design matching Cowork branding
  - Responsive layout: horizontal tags on desktop, vertical on mobile (<480px)

## [2.4.0] - 2026-01-20

### Added
- **DevOps/SRE Integration**
  - New DevOps/SRE learning path card in "Choose Your Path" section
  - 5 new guide-data.js entries for DevOps content search (FIRE Framework, K8s Troubleshooting, Incident Response, IaC, Security Guardrails)
  - DevOps persona now searchable via Cmd+K with keywords: devops, sre, kubernetes, terraform, incident, fire

### Changed
- **Stats Synchronization from Main Guide**
  - Template count corrected: 63/66 → **61** (aligned with actual count in main repo)
  - Guide lines updated: 11,100+ → **17,600+** (reflects guide growth including devops-sre.md)
  - Agents category: 5 → 6 templates (added DevOps/SRE agent)
  - Scripts category: 7 → 8 templates
  - Search index total: 175 → 184 items (61 templates + 14 FAQ + 6 rules + 78 guide + 25 workflows)

### Fixed
- **Consistency Issues in examples/index.html**
  - Removed stale template counts (49, obsolete value)
  - Unified all template references to 61 across meta tags, schema.org, and body content
  - Schema.org `numberOfItems` now accurate

## [2.3.0] - 2026-01-20

### Added
- **Cowork Workflows Integration**
  - 25 professional workflows now searchable via Cmd+K
  - New `cowork-data.js` index file with bilingual workflow entries
  - Categories: Administrative (6), Commercial (5), Production (5), Communication (5), Organization (4)
  - Target professions: Contractors, Merchants, Small business owners, Freelancers
- **Workflow Search Index**
  - 21 new English workflow translations (.en.md files)
  - `workflows/README.en.md` comprehensive English documentation
  - All workflows include: invoice generation, project planning, social media, customer reviews, knowledge transfer
- **Enhanced Global Search**
  - Cowork workflows integrated into existing Cmd+K search
  - Search now covers: Templates (52) + FAQ (14) + Rules (6) + Guide (78) + Workflows (25) = 175+ entries

### Changed
- Updated `workflows/README.md` with bilingual links (French ↔ English)
- Enhanced `search.js` to include `SEARCH_COWORK` data source
- Improved search coverage for small business automation use cases

## [2.2.0] - 2026-01-20

### Changed
- **Navigation redesign**
  - Reordered navigation links (Cheat Sheet, Quiz, Examples, Learning, FAQ)
  - Added prominent "Read Guide" CTA button in navigation
  - Improved visual separation with `.nav-actions` section
  - Updated search keyboard shortcut display from "⌘K" to "Cmd+K"
- **Color palette update**
  - Primary button colors changed from green to indigo theme
  - Updated accent-secondary from #238636 to #4f46e5
  - Adjusted button drop-shadows to match new color scheme

## [2.1.0] - 2025-01-19

### Added
- **Guide Search Index enrichment** (`guide-data.js`)
  - 22 new entries from reference.yaml analysis
  - Now 78 total searchable guide sections (was 56)
  - New categories: Images & Design, Context Advanced, Workflows, Debug & Troubleshooting

## [2.0.0] - 2025-01-17

### Added
- **Global Search** (Cmd+K / Ctrl+K)
  - MiniSearch fuzzy search engine (lazy-loaded from CDN)
  - Searches templates, FAQ, Golden Rules, and guide sections
  - Keyboard navigation (arrows, Enter, Escape)
  - WCAG 2.1 AA accessible modal
- **Learning Page** (`/learning/`)
  - Personalized onboarding flow
  - Profile-based content recommendations
- **Guide Search Index** (`guide-data.js`)
  - 56 major guide sections indexed
  - Sync script for verification (`scripts/sync-guide-data.sh`)
- **Mobile Hamburger Menu**
  - Responsive navigation for screens < 768px
  - Full-screen overlay with solid background

### Changed
- Quiz questions updated to 217 (from 159)
- Template count synced to 52
- Mobile breakpoint moved from 480px to 768px

### Fixed
- Mobile menu background not displaying (height calculation issue)
- Horizontal scroll on mobile devices

## [1.1.0] - 2025-01-16

### Added
- Interactive Quiz page (`/quiz/`)
- Examples/Templates browser (`/examples/`)
- Cheat Sheet page (`/cheatsheet/`)

### Changed
- UI typography and accessibility improvements
- CTA button styling

## [1.0.0] - 2025-01-16

### Added
- Initial landing page
- Hero section with stats badges
- Features overview
- Golden Rules section
- FAQ with structured data
- GitHub Pages deployment workflow
