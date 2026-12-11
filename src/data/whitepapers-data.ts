/**
 * Whitepapers & Ebooks data
 * 13 whitepapers, FR + EN, PDF + EPUB
 *
 * PDFs hosted on Vercel (florian.bruniaux.com/guides/).
 * Versioned content hashes identify the export and preserve prior downloads.
 * The email API validates filenames against ALLOWED_GUIDES.
 * EPUBs are hosted on the landing (public/ebooks/epub/) as secondary format.
 */

export interface Whitepaper {
  num: string          // "00", "01", ..., "10"
  titleEn: string
  titleFr: string
  subtitle: string     // 1-line hook (EN)
  audience: string
  pages: number        // approximate FR or shared page count
  pagesEn?: number     // set when the EN render differs materially
  tags: string[]
  gated: boolean       // false = direct download, true = email required
  comingSoon?: boolean // true = not yet released, hashes empty
  badge?: string
  formats: ('pdf' | 'epub')[]
  // Hashed PDF filenames (served from florian.bruniaux.com/guides/)
  hashedFileFr: string
  hashedFileEn: string
  // EPUB slugs (served from landing /ebooks/epub/{lang}/)
  slugFr: string
  slugEn: string
}


export const WHITEPAPERS: Whitepaper[] = [
  {
    num: '00',
    titleEn: 'Introduction & Fundamentals',
    titleFr: 'Introduction & Fondamentaux',
    subtitle: 'Installation, first tasks, and the core Claude Code workflow.',
    audience: 'Everyone',
    pages: 19,
    pagesEn: 19,
    tags: ['foundations', 'setup', 'beginner'],
    gated: false,
    badge: 'Open',
    formats: ['pdf', 'epub'],
    hashedFileFr: '00-introduction-serie.fr.v3.44.1.bb5a71c6b84f.pdf',
    hashedFileEn: '00-series-introduction.en.v3.44.1.c34e3ff245c3.pdf',
    slugFr: '00-introduction-serie',
    slugEn: '00-series-introduction',
  },
  {
    num: '01',
    titleEn: 'Effective Prompts',
    titleFr: 'Prompts Efficaces',
    subtitle: 'Structured prompts, acceptance criteria, and context for clearer exchanges.',
    audience: 'All developers',
    pages: 35,
    pagesEn: 34,
    tags: ['prompts', 'methodology', 'productivity'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '01-prompts-efficaces.fr.v3.44.1.a0a57b3e639c.pdf',
    hashedFileEn: '01-effective-prompts.en.v3.44.1.00fda98b7b2e.pdf',
    slugFr: '01-prompts-efficaces',
    slugEn: '01-effective-prompts',
  },
  {
    num: '02',
    titleEn: 'Customization & Configuration',
    titleFr: 'Personnalisation & Configuration',
    subtitle: 'CLAUDE.md, hooks, MCP, and settings: the full configuration system.',
    audience: 'Intermediate–Advanced',
    pages: 40,
    pagesEn: 37,
    tags: ['config', 'hooks', 'mcp', 'claude.md'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '02-personnalisation.fr.v3.44.1.e6e75093684e.pdf',
    hashedFileEn: '02-customization.en.v3.44.1.4d7de0ef12f2.pdf',
    slugFr: '02-personnalisation',
    slugEn: '02-customization',
  },
  {
    num: '03',
    titleEn: 'Security in Production',
    titleFr: 'Sécurité en Production',
    subtitle: 'Threat model, sandboxing, and hardening guide for production deployments.',
    audience: 'DevSecOps',
    pages: 38,
    pagesEn: 38,
    tags: ['security', 'production', 'hardening', 'sandbox'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '03-securite.fr.v3.44.1.e566862b0bbf.pdf',
    hashedFileEn: '03-security.en.v3.44.1.a1782c36e67f.pdf',
    slugFr: '03-securite',
    slugEn: '03-security',
  },
  {
    num: '04',
    titleEn: 'Internal Architecture',
    titleFr: 'Architecture Interne',
    subtitle: 'How Claude Code works under the hood: tool loop, context, and pipeline.',
    audience: 'Senior developers',
    pages: 32,
    pagesEn: 33,
    tags: ['architecture', 'internals', 'advanced'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '04-architecture.fr.v3.44.1.ba45fef00c93.pdf',
    hashedFileEn: '04-architecture.en.v3.44.1.ed42fc75d282.pdf',
    slugFr: '04-architecture',
    slugEn: '04-architecture',
  },
  {
    num: '05',
    titleEn: 'Team Adoption',
    titleFr: 'Adoption en Équipe',
    subtitle: 'Rollout playbook: from pilot to org-wide adoption with metrics.',
    audience: 'Tech leads & managers',
    pages: 39,
    pagesEn: 36,
    tags: ['team', 'adoption', 'management', 'rollout'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '05-equipe.fr.v3.44.1.9d41b50603aa.pdf',
    hashedFileEn: '05-team.en.v3.44.1.5ddfe9005dda.pdf',
    slugFr: '05-equipe',
    slugEn: '05-team',
  },
  {
    num: '06',
    titleEn: 'Privacy & Compliance',
    titleFr: 'Privacy & Conformité',
    subtitle: 'GDPR, data flows, and compliance checklist for regulated environments.',
    audience: 'Compliance & legal',
    pages: 26,
    pagesEn: 25,
    tags: ['privacy', 'gdpr', 'compliance', 'data'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '06-privacy.fr.v3.44.1.37d95159f6cd.pdf',
    hashedFileEn: '06-privacy.en.v3.44.1.eef3e0944637.pdf',
    slugFr: '06-privacy',
    slugEn: '06-privacy',
  },
  {
    num: '07',
    titleEn: 'Condensed Reference Guide',
    titleFr: 'Guide de Référence Condensé',
    subtitle: 'Dense cheat book: every command, flag, and pattern in one place.',
    audience: 'All levels',
    pages: 65,
    pagesEn: 69,
    tags: ['reference', 'commands', 'cheatsheet', 'dense'],
    gated: true,
    badge: 'Popular',
    formats: ['pdf', 'epub'],
    hashedFileFr: '07-guide-reference.fr.v3.44.1.7efdb6f77f36.pdf',
    hashedFileEn: '07-reference-guide.en.v3.44.1.8f2208f7798f.pdf',
    slugFr: '07-guide-reference',
    slugEn: '07-reference-guide',
  },
  {
    num: '08',
    titleEn: 'Agent Teams & Sub-Agents',
    titleFr: "Teams d'Agents & Sub-Agents",
    subtitle: 'Orchestration patterns for parallel multi-agent workflows.',
    audience: 'Advanced developers',
    pages: 46,
    pagesEn: 60,
    tags: ['agents', 'multi-agent', 'orchestration', 'parallel'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '08-agent-teams.fr.v3.44.1.cee876405faf.pdf',
    hashedFileEn: '08-agent-teams.en.v3.44.1.68a3dd6acebd.pdf',
    slugFr: '08-agent-teams',
    slugEn: '08-agent-teams',
  },
  {
    num: '09',
    titleEn: 'Learning with AI (UVAL)',
    titleFr: "Apprendre avec l'IA (UVAL)",
    subtitle: 'The UVAL method: structure AI-assisted practice and check retained understanding.',
    audience: 'Learners & coaches',
    pages: 38,
    pagesEn: 34,
    tags: ['learning', 'uval', 'pedagogy', 'ai-tutor'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '09-apprendre-avec-ia.fr.v3.44.1.f6188207c654.pdf',
    hashedFileEn: '09-learning-with-ai.en.v3.44.1.00e483362104.pdf',
    slugFr: '09-apprendre-avec-ia',
    slugEn: '09-learning-with-ai',
  },
  {
    num: '10',
    titleEn: 'AI Budget & ROI',
    titleFr: 'Budget IA & ROI',
    subtitle: 'Token cost models, ROI calculation, and budget justification templates.',
    audience: 'CTOs & decision-makers',
    pages: 25,
    pagesEn: 25,
    tags: ['roi', 'budget', 'cost', 'management'],
    gated: true,
    formats: ['pdf', 'epub'],
    hashedFileFr: '10-budget-ia.fr.v3.44.1.355d128f6d9c.pdf',
    hashedFileEn: '10-ai-budget.en.v3.44.1.eb6e216899d5.pdf',
    slugFr: '10-budget-ia',
    slugEn: '10-ai-budget',
  },
  {
    num: '11',
    titleEn: 'Team Metrics in the AI Era',
    titleFr: "Piloter une Équipe à l'Ère de l'IA",
    subtitle: 'DORA, SPACE, and accepted delivery outcomes for AI-assisted teams.',
    audience: 'Engineering Managers, Tech Leads, CTOs',
    pages: 31,
    pagesEn: 31,
    tags: ['metrics', 'dora', 'space', 'management', 'team'],
    gated: true,
    badge: 'New',
    formats: ['pdf', 'epub'],
    hashedFileFr: '11-team-metrics.fr.v3.44.1.dc5e620599d1.pdf',
    hashedFileEn: '11-team-metrics.en.v3.44.1.1d4e5066ba9d.pdf',
    slugFr: '11-team-metrics',
    slugEn: '11-team-metrics',
  },
  {
    num: '12',
    titleEn: 'Software Engineering in the Age of Autonomous Agents',
    titleFr: "L'Ingénierie Logicielle à l'Ère des Agents Autonomes",
    subtitle: 'Harnesses, agentic CI/CD, and honest productivity measurement.',
    audience: 'Tech leads & staff engineers',
    pages: 34,
    pagesEn: 26,
    tags: ['agents', 'harness', 'loop', 'graph', 'cicd', 'productivity'],
    gated: true,
    badge: 'New',
    formats: ['pdf', 'epub'],
    hashedFileFr: '12-agent-engineering.fr.v3.46.0.ae5dc207a4fc.pdf',
    hashedFileEn: '12-agent-engineering.en.v3.46.0.fa6083bfc272.pdf',
    slugFr: '12-agent-engineering',
    slugEn: '12-agent-engineering',
  },
]

export const TOTAL_PAGES = WHITEPAPERS.reduce((sum, wp) => sum + wp.pages, 0)
export const FREE_WPS = WHITEPAPERS.filter(wp => !wp.gated)
export const GATED_WPS = WHITEPAPERS.filter(wp => wp.gated)

/** Base URL for hashed PDFs on Vercel (overridable via PUBLIC_PDF_BASE env var) */
const publicPdfBase = (import.meta as ImportMeta & { env?: Record<string, string> }).env?.PUBLIC_PDF_BASE
export const PDF_BASE_URL = publicPdfBase ?? 'https://www.florian.bruniaux.com/guides'
