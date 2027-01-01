import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import sitemap from '@astrojs/sitemap'
import { changelogArchive } from './plugins/changelog-archive.mjs'
import { compactFrenchGuide } from './plugins/compact-french-guide.mjs'
import tailwind from '@astrojs/tailwind'
import { remarkGuideLinks } from './plugins/remark-guide-links.mjs'
import { remarkHeadingIds } from './plugins/remark-heading-ids.mjs'
import { rehypeTaskListLabels } from './plugins/rehype-task-list-labels.mjs'
import { legacyGuideRedirects } from './src/data/legacy-guide-redirects.mjs'
import { LATEST_CLAUDE_CODE_RELEASE_DATE_ISO } from './src/data/seo-editorial-contract.mjs'
import { readGuideLastmods } from './src/data/guide-lastmod.mjs'
import { resolveLastmod, withLastmod } from './src/data/sitemap-lastmod.mjs'
import { SECTION_DATES } from './src/data/roles-dates.mjs'
import { SUPERSEDED_GUIDE_PAGES, collapseSupersededRedirects } from './src/data/superseded-guide-pages.mjs'
import publicationEdition from './src/data/publication-edition.json'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const SITEMAP_EXCLUDED_ROUTES = new Set([
  '/guide/claude-code-releases/',
  ...Object.keys(SUPERSEDED_GUIDE_PAGES),
])

// Guide pages take their source git date from the generated frontmatter.
const GUIDE_DATES = readGuideLastmods(resolve(process.cwd(), 'src/content/docs'))

// Per-page lastmod dates for key landing pages.
const PAGE_DATES = {
  'https://cc.bruniaux.com/': '2026-08-31',
  'https://cc.bruniaux.com/mcp/': '2026-10-05',
  'https://cc.bruniaux.com/resources/': '2026-08-31',
  // The learning and team-training paths were added on 2026-11-26.
  'https://cc.bruniaux.com/downloads/': [publicationEdition.updatedAt, '2026-11-26'].sort().at(-1),
  'https://cc.bruniaux.com/whitepapers/': publicationEdition.updatedAt,
  'https://cc.bruniaux.com/cheatsheets/': publicationEdition.updatedAt,
  'https://cc.bruniaux.com/projects/': '2026-08-31',
  'https://cc.bruniaux.com/context/': '2026-08-31',
  'https://cc.bruniaux.com/cheatsheet/': publicationEdition.updatedAt,
  'https://cc.bruniaux.com/faq/': '2026-10-31',
  'https://cc.bruniaux.com/releases/': LATEST_CLAUDE_CODE_RELEASE_DATE_ISO,
  'https://cc.bruniaux.com/changelog/': '2026-12-28',
  'https://cc.bruniaux.com/examples/': '2026-10-05',
  'https://cc.bruniaux.com/quiz/': '2026-06-08',
  'https://cc.bruniaux.com/security/': '2026-08-31',
  'https://cc.bruniaux.com/security/threats/': '2026-08-31',
  'https://cc.bruniaux.com/security/cves/': '2026-08-31',
  'https://cc.bruniaux.com/security/sandbox/': '2026-08-31',
  'https://cc.bruniaux.com/security/hardening/': '2026-08-31',
  'https://cc.bruniaux.com/ecosystem/': '2026-03-13',
  'https://cc.bruniaux.com/methodologies/': '2026-04-01',
  'https://cc.bruniaux.com/learning/': '2026-04-15',
  'https://cc.bruniaux.com/team-metrics/': '2026-08-30',
  'https://cc.bruniaux.com/lean-ai/': '2026-10-03',
  'https://cc.bruniaux.com/ai-design-patterns/': '2026-10-27',
  'https://cc.bruniaux.com/context-engineering/': '2026-05-15',
  'https://cc.bruniaux.com/finops/': '2026-09-30',
  'https://cc.bruniaux.com/token-savings/': '2026-09-30',
}

export default defineConfig({
  site: 'https://cc.bruniaux.com',
  trailingSlash: 'always',

  redirects: collapseSupersededRedirects({
    ...legacyGuideRedirects,

    // Keep links to the old permission skill name working on GitHub Pages.
    '/glossary/lesspermissionprompts/': '/glossary/fewerpermissionprompts/',

    // Security section path change
    '/guide/security/security-hardening/': '/guide/security-hardening/',
    '/guide/security/data-privacy/': '/guide/data-privacy/',

    // Architecture path change
    '/guide/core/architecture/': '/guide/architecture/',

    // Role slugs follow titles since 2026-08-31; Search Console still reports the id-based URLs as 404
    '/roles/ai-safety-eval-engineer/': '/roles/ai-safety-engineer/',
    '/roles/ai-eval-engineer/': '/roles/ai-evaluation-engineer/',
    '/roles/platform-engineer/': '/roles/ai-platform-engineer/',

    // Workflow pages moved from /guide/{slug}/ to /guide/workflows/{slug}/
    '/guide/code-review/': '/guide/workflows/code-review/',
    '/guide/github-actions/': '/guide/workflows/github-actions/',
    '/guide/exploration-workflow/': '/guide/workflows/exploration-workflow/',
    '/guide/task-management/': '/guide/workflows/task-management/',
    '/guide/plan-pipeline/': '/guide/workflows/plan-pipeline/',
    '/guide/agent-teams-quick-start/': '/guide/workflows/agent-teams-quick-start/',
    '/guide/iterative-refinement/': '/guide/workflows/iterative-refinement/',
    '/guide/tdd-with-claude/': '/guide/workflows/tdd-with-claude/',
    '/guide/dual-instance-planning/': '/guide/workflows/dual-instance-planning/',
    '/guide/search-tools-cheatsheet/': '/guide/workflows/search-tools-mastery/',
    '/guide/search-tools-mastery/': '/guide/workflows/search-tools-mastery/',

    // Example files linked as guide pages → redirect to examples or parent section
    '/guide/git-worktree/': '/examples/',
    '/guide/git-worktree-status/': '/examples/',
    '/guide/git-worktree-remove/': '/examples/',
    '/guide/git-worktree-clean/': '/examples/',
    '/guide/tdd-workflow/': '/guide/workflows/tdd-with-claude/',
    '/guide/database-branch-setup/': 'https://github.com/FlorianBruniaux/claude-code-ultimate-guide/blob/main/examples/workflows/database-branch-setup.md',

    // Supplementary docs not published as standalone pages → nearest section
    '/guide/audit-prompt/': '/guide/adoption-approaches/',
    '/guide/015-everything-claude-code-github-repo/': '/guide/ultimate-guide/11-ai-ecosystem/',
    '/guide/ultimate-guide/09-advanced-patterns/workflows/': '/guide/ultimate-guide/09-advanced-patterns/',
    '/guide/anthropic-2026-agentic-coding-trends/': '/guide/ultimate-guide/09-advanced-patterns/',
    '/guide/06-development-workflows/': '/guide/ultimate-guide/09-advanced-patterns/',
    '/guide/agents-md-empirical-study-2602-11988/': '/guide/ultimate-guide/09-advanced-patterns/',

    // Short command aliases → cheatsheet
    '/undo/': '/cheatsheet/',
    '/tui/': '/cheatsheet/',
    '/clear/': '/cheatsheet/',

    // Old URL formats
    '/quiz.html': '/quiz/',

    // Cannibalisation fix: /guide/claude-code-releases/ → /releases/ (canonical winner)
    '/guide/claude-code-releases/': '/releases/',

    // Missing workflow pages (not yet in redirect list)
    '/guide/event-driven-agents/': '/guide/workflows/event-driven-agents/',
    '/guide/spec-first/': '/guide/workflows/spec-first/',
    '/guide/changelog-fragments/': '/guide/workflows/changelog-fragments/',

    // Old ecosystem URL structure
    '/guide/ecosystem/context-engineering-tools/': '/guide/context-engineering-tools/',

    // Old numbered URL structure (pre-Starlight migration)
    '/guide/02-core-loop/': '/guide/ultimate-guide/02-core-workflow/',
    '/guide/04-agents/': '/guide/ultimate-guide/04-agents/',
    '/guide/04-architecture-internals/': '/guide/architecture/',
    '/guide/06-hooks/': '/guide/ultimate-guide/07-hooks/',
    '/guide/07-advanced/': '/guide/ultimate-guide/09-advanced-patterns/',

    // Non-existent role pages → roles section
    '/guide/security-auditor/': '/roles/',
    '/guide/security-patcher/': '/roles/',

    // Non-existent guide pages → nearest relevant section
    '/guide/watch-list/': '/guide/',
    '/guide/security-checklist/': '/guide/security-hardening/',
    '/guide/README/': '/guide/',

    // Short command alias
    '/focus/': '/cheatsheet/',

    // /ultrareview is a deprecated slash-command alias → releases page
    '/ultrareview': '/releases/',

    // 404 fixes (GSC batch inspection, 2026-06-25)
    '/guide/team-knowledge-infrastructure/': '/guide/team-knowledge-base/',
    '/guide/claude-md-best-practices/': '/claude-md-best-practices/',

    // Cannibalization fixes: guide sub-pages vs standalone landing pages
    ...SUPERSEDED_GUIDE_PAGES,
  }),

  integrations: [
    changelogArchive(),
    compactFrenchGuide(),
    starlight({
      title: 'Claude Code Guide',
      description: 'The Ultimate Claude Code Guide — comprehensive documentation for Claude Code power users.',
      disable404Route: true,
      routeMiddleware: './src/starlightRouteData.ts',
      customCss: [
        './src/styles/global.css',
        './src/styles/components.css',
        './src/styles/starlight-overrides.css',
        './src/styles/portfolio-system.css',
        './src/styles/guide-visuals.css',
      ],
      components: {
        Head: './src/components/starlight/Head.astro',
        Header: './src/components/starlight/Header.astro',
        Footer: './src/components/starlight/Footer.astro',
        PageTitle: './src/components/starlight/PageTitle.astro',
        MobileMenuToggle: './src/components/starlight/MobileMenuToggle.astro',
        MobileTableOfContents: './src/components/starlight/MobileTableOfContents.astro',
        TableOfContents: './src/components/starlight/TableOfContents.astro',
      },
      head: [
        {
          // Sync our localStorage 'theme' key with Starlight's 'starlight-theme' key
          // so both systems respect the user's dark/light preference.
          tag: 'script',
          attrs: {},
          content: `(function(){var t=localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);localStorage.setItem('starlight-theme',t);})();`,
        },
      ],
      sidebar: [
        {
          label: 'Ultimate Guide',
          autogenerate: { directory: 'guide/ultimate-guide' },
        },
        {
          // CX-03: the beginner path promised by the home page had no sidebar
          // entry, so its eight pages showed no current location and no next module.
          label: 'Learning Path',
          autogenerate: { directory: 'guide/learning-path' },
        },
        {
          label: 'Core Reference',
          items: [
            { label: 'Cheatsheet', link: '/cheatsheet/' },
            { slug: 'guide/translations' },
            { slug: 'guide/architecture' },
            { slug: 'guide/methodologies' },
            { slug: 'guide/visual-reference' },
            { label: 'Claude Code Releases', link: '/releases/' },
            { slug: 'guide/known-issues' },
          ],
        },
        {
          label: 'Security',
          items: [
            { slug: 'guide/security-hardening' },
            { slug: 'guide/sandbox-isolation' },
            { slug: 'guide/sandbox-native' },
            { slug: 'guide/production-safety' },
            { slug: 'guide/data-privacy' },
            { slug: 'guide/agentic-pentesting' },
            { slug: 'guide/darkmoon-strix-agentic-pentesting' },
          ],
        },
        {
          label: 'Ecosystem',
          items: [
            { label: 'AI Ecosystem: Maximizing Claude Code with Complementary Tools', link: '/ecosystem/' },
            { slug: 'guide/agentic-tools' },
            { slug: 'guide/agent-harness-landscape' },
            { slug: 'guide/mcp-servers-ecosystem' },
            { slug: 'guide/third-party-tools' },
            { slug: 'guide/remarkable-ai' },
          ],
        },
        {
          label: 'Roles & Adoption',
          items: [
            { label: 'AI Roles & Career Paths: The New Engineering Landscape', link: '/roles/' },
            { slug: 'guide/adoption-approaches' },
            { slug: 'guide/learning-with-ai' },
            { slug: 'guide/agent-evaluation' },
          ],
        },
        {
          label: 'Operations',
          items: [
            { slug: 'guide/devops-sre' },
            { slug: 'guide/observability' },
            { slug: 'guide/ai-traceability' },
          ],
        },
        {
          label: 'Workflows',
          autogenerate: { directory: 'guide/workflows' },
        },
      ],
    }),
    tailwind({ applyBaseStyles: false }),
    sitemap({
      serialize(item) {
        if (item.url.includes('/sitemap/')) return undefined
        if (item.url.includes('/ultimate-guidefr/')) return undefined

        const normalizedUrl = item.url.endsWith('/') ? item.url : item.url + '/'
        if (SITEMAP_EXCLUDED_ROUTES.has(new URL(normalizedUrl).pathname)) return undefined
        const lastmod = resolveLastmod(normalizedUrl, PAGE_DATES, GUIDE_DATES, SECTION_DATES)

        if (item.url === 'https://cc.bruniaux.com/') {
          return withLastmod({ ...item, priority: 1.0, changefreq: 'weekly' }, lastmod)
        }
        if (normalizedUrl === 'https://cc.bruniaux.com/mcp/') {
          return withLastmod({ ...item, priority: 0.9, changefreq: 'monthly' }, lastmod)
        }
        if (item.url.includes('/quiz/')) {
          return withLastmod({ ...item, priority: 0.9, changefreq: 'monthly' }, lastmod)
        }
        if (
          item.url.includes('/learning/') ||
          item.url.includes('/security/') ||
          item.url.includes('/diagrams/')
        ) {
          return withLastmod({ ...item, priority: 0.85, changefreq: 'weekly' }, lastmod)
        }
        if (
          item.url.includes('/cheatsheet/') ||
          item.url.includes('/examples/') ||
          item.url.includes('/faq/') ||
          item.url.includes('/compare/') ||
          item.url.includes('/releases/')
        ) {
          return withLastmod({ ...item, priority: 0.8, changefreq: 'monthly' }, lastmod)
        }
        if (item.url.includes('/guide/')) {
          return withLastmod({ ...item, priority: 0.85, changefreq: 'weekly' }, lastmod)
        }
        return withLastmod({ ...item, priority: 0.7, changefreq: 'monthly' }, lastmod)
      },
    }),
  ],

  markdown: {
    remarkPlugins: [remarkGuideLinks, remarkHeadingIds],
    rehypePlugins: [rehypeTaskListLabels],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },

  vite: {
    resolve: {
      alias: {
        // just-bash's browser bundle statically imports node:zlib for its
        // gzip/gunzip/zcat commands, which this site's bash playground
        // never exposes. See src/shims/node-zlib-browser-stub.ts.
        'node:zlib': resolve(__dirname, 'src/shims/node-zlib-browser-stub.ts'),
      },
    },
  },
})
