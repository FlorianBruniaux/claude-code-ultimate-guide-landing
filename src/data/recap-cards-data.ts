/**
 * Recap Cards data: 58 printable A4 recap cards, 3 series
 * PDFs hosted on Vercel (florian.bruniaux.com/guides/recap-cards/) with hashed filenames.
 * ZIPs delivered by email via /api/subscribe.
 */

import { PDF_BASE_URL } from './whitepapers-data.ts'

export interface RecapCardSeries {
  id: 'T' | 'M' | 'C'
  name: string                  // EN name
  description: string           // Short description (EN)
  color: string                 // Hex color for series badge
  cardCount: number
  released: boolean
  hashedZipFr: string           // FR ZIP filename sent to /api/subscribe (empty if not released)
  hashedZipEn: string           // EN ZIP filename (empty if not released)
}

export const RECAP_BASE_URL = `${PDF_BASE_URL}/recap-cards`

/** First 3 cards of each released series: direct access, no email required */
export const DIRECT_ACCESS_IDS: ReadonlySet<string> = new Set([
  't01-commandes-essentielles',
  't02-mode-non-interactif',
  't03-permission-modes',
  'm01-workflow-quotidien',
  'm02-context-management',
  'm03-sessions-continuite',
  'c01-trust-calibration',
  'c02-prompting-basics',
  'c03-xml-prompting-anchors',
])

export const RECAP_SERIES: RecapCardSeries[] = [
  {
    id: 'T',
    name: 'Technical',
    description: 'Commands, permissions, config, MCP, sandbox, models: the core toolbox.',
    color: '#d97706',
    cardCount: 22,
    released: true,
    hashedZipFr: 'recap-cards-technique.fr.v3.47.0.9e7bbf41de09.zip',
    hashedZipEn: 'recap-cards-technique.en.v3.47.0.920a63ff4f85.zip',
  },
  {
    id: 'M',
    name: 'Methodology',
    description: 'Workflows, agents, hooks, CI/CD, debugging, multi-agent: how to work.',
    color: '#3b82f6',
    cardCount: 22,
    released: true,
    hashedZipFr: 'recap-cards-methodologie.fr.v3.47.0.e2ad55f6e61f.zip',
    hashedZipEn: 'recap-cards-methodologie.en.v3.47.0.30eefaaf793b.zip',
  },
  {
    id: 'C',
    name: 'Design',
    description: 'Trust calibration, prompting, security, architecture: how to think.',
    color: '#22c55e',
    cardCount: 14,
    released: true,
    hashedZipFr: 'recap-cards-conception.fr.v3.47.0.54a7da2af21e.zip',
    hashedZipEn: 'recap-cards-conception.en.v3.47.0.1ca129eceb15.zip',
  },
]

/** Map: card ID (slug) → hashed FR PDF filename on Vercel */
export const CARD_HASHES_FR: Record<string, string> = {
  // ── Conception (C) ──────────────────────────────────────────────────────────
  'c01-trust-calibration': 'c01-trust-calibration.fr.v3.44.1.0c552eadd2ec.pdf',
  'c02-prompting-basics': 'c02-prompting-basics.fr.v3.44.1.c9c73fa32e45.pdf',
  'c03-xml-prompting-anchors': 'c03-xml-prompting-anchors.fr.v3.44.1.13961be00607.pdf',
  'c04-commands-skills-plugins-agents': 'c04-commands-skills-plugins-agents.fr.v3.44.1.f5cb682f9876.pdf',
  'c05-memory-stack': 'c05-memory-stack.fr.v3.44.1.dc80db8c62c0.pdf',
  'c06-configuration-decision-guide': 'c06-configuration-decision-guide.fr.v3.44.1.c5e503f53c7c.pdf',
  'c07-conventions-equipe-scale': 'c07-conventions-equipe-scale.fr.v3.44.1.9bd13b3870b6.pdf',
  'c08-surface-attaque-menaces': 'c08-surface-attaque-menaces.fr.v3.44.1.7bcbbf4365c7.pdf',
  'c09-prompt-injection-defenses': 'c09-prompt-injection-defenses.fr.v3.44.1.a81de8f5b263.pdf',
  'c10-ai-traceability': 'c10-ai-traceability.fr.v3.44.1.104a609ef84d.pdf',
  'c11-subscription-vs-api-patterns': 'c11-subscription-vs-api-patterns.fr.v3.44.1.28e35ecab979.pdf',
  'c12-agent-sdk-integrations-ide': 'c12-agent-sdk-integrations-ide.fr.v3.44.1.8259a4275ba6.pdf',
  'c13-erreurs-courantes': 'c13-erreurs-courantes.fr.v3.44.1.217df25afb2a.pdf',
  'c14-agent-harness-map': 'c14-agent-harness-map.fr.v3.46.0.531775128ba0.pdf',
  // ── Méthodologie (M) ────────────────────────────────────────────────────────
  'm01-workflow-quotidien': 'm01-workflow-quotidien.fr.v3.44.1.df76e3a04eb6.pdf',
  'm02-context-management': 'm02-context-management.fr.v3.44.1.456f3458bab6.pdf',
  'm03-sessions-continuite': 'm03-sessions-continuite.fr.v3.44.1.9fe08dbecc97.pdf',
  'm04-compact-vs-clear': 'm04-compact-vs-clear.fr.v3.44.1.d74c2977bea3.pdf',
  'm05-plan-mode': 'm05-plan-mode.fr.v3.44.1.a702dd0c5163.pdf',
  'm06-task-management-system': 'm06-task-management-system.fr.v3.44.1.fecd8ca217ae.pdf',
  'm07-todowrite-vs-tasks-api': 'm07-todowrite-vs-tasks-api.fr.v3.44.1.f8822a194554.pdf',
  'm08-agents-custom': 'm08-agents-custom.fr.v3.44.1.c2ca643ad973.pdf',
  'm09-slash-commands': 'm09-slash-commands.fr.v3.44.1.a7c83720cb3f.pdf',
  'm10-skills': 'm10-skills.fr.v3.44.1.c332cb1403b8.pdf',
  'm11-hooks-evenements-systeme': 'm11-hooks-evenements-systeme.fr.v3.44.1.dd8bfda9995f.pdf',
  'm12-hooks-patterns-concrets': 'm12-hooks-patterns-concrets.fr.v3.44.1.211f82b548a2.pdf',
  'm13-worktrees': 'm13-worktrees.fr.v3.44.1.65a995fe0c0a.pdf',
  'm14-plan-validate-execute': 'm14-plan-validate-execute.fr.v3.44.1.054938123da4.pdf',
  'm15-tdd-bdd-sdd': 'm15-tdd-bdd-sdd.fr.v3.44.1.42c63594811c.pdf',
  'm16-multi-agent-topologie': 'm16-multi-agent-topologie.fr.v3.44.1.83826b426178.pdf',
  'm17-multi-agent-communication-trust': 'm17-multi-agent-communication-trust.fr.v3.44.1.835b7ef63906.pdf',
  'm18-event-driven-agents': 'm18-event-driven-agents.fr.v3.44.1.573f35f33032.pdf',
  'm19-github-actions': 'm19-github-actions.fr.v3.44.1.1ee1f6d377c0.pdf',
  'm20-cicd-production': 'm20-cicd-production.fr.v3.44.1.9b7e7772dff5.pdf',
  'm21-debug-methodique': 'm21-debug-methodique.fr.v3.44.1.f6a6fdc69d06.pdf',
  'm22-observabilite-jsonl': 'm22-observabilite-jsonl.fr.v3.44.1.91e0ea735caa.pdf',
  // ── Technique (T) ───────────────────────────────────────────────────────────
  't01-commandes-essentielles': 't01-commandes-essentielles.fr.v3.44.1.8f1f6748f5cf.pdf',
  't02-mode-non-interactif': 't02-mode-non-interactif.fr.v3.44.1.57bceb9a18db.pdf',
  't03-permission-modes': 't03-permission-modes.fr.v3.44.1.ed1688b86993.pdf',
  't04-permissions-glob-patterns': 't04-permissions-glob-patterns.fr.v3.44.1.da1c74f477c5.pdf',
  't05-hierarchie-configuration': 't05-hierarchie-configuration.fr.v3.44.1.969fe28ab42f.pdf',
  't06-settings-json': 't06-settings-json.fr.v3.44.1.f1b38d0f0c79.pdf',
  't07-claudemd-best-practices': 't07-claudemd-best-practices.fr.v3.44.1.f372a7d0c4ba.pdf',
  't08-auto-memories': 't08-auto-memories.fr.v3.44.1.7d1ea7bd5eba.pdf',
  't09-workspace-hygiene': 't09-workspace-hygiene.fr.v3.44.1.2edf5af7d833.pdf',
  't10-config-multi-machine': 't10-config-multi-machine.fr.v3.44.1.032eff6d2945.pdf',
  't11-search-tools-decision': 't11-search-tools-decision.fr.v3.44.1.2f8783ea1208.pdf',
  't12-mcp-servers-overview': 't12-mcp-servers-overview.fr.v3.44.1.1f6b85fe501b.pdf',
  't13-context7-sequential': 't13-context7-sequential.fr.v3.44.1.406578e6c8fb.pdf',
  't14-grepai-semantic-search': 't14-grepai-semantic-search.fr.v3.44.1.42461f4c8ef0.pdf',
  't15-mcp-secrets-management': 't15-mcp-secrets-management.fr.v3.44.1.063f054fcce8.pdf',
  't16-sandbox-natif-architecture': 't16-sandbox-natif-architecture.fr.v3.44.1.888c1f21cdc8.pdf',
  't17-sandbox-natif-vs-docker': 't17-sandbox-natif-vs-docker.fr.v3.44.1.7e62ad5f08ab.pdf',
  't18-modeles-thinking-modes': 't18-modeles-thinking-modes.fr.v3.44.1.643c16aff239.pdf',
  't19-context-window-200k-1m': 't19-context-window-200k-1m.fr.v3.44.1.6162db7de550.pdf',
  't20-token-optimization': 't20-token-optimization.fr.v3.44.1.7cafee69aea4.pdf',
  't21-fast-mode-api': 't21-fast-mode-api.fr.v3.44.1.8a406a3ba40a.pdf',
  't22-third-party-tools': 't22-third-party-tools.fr.v3.44.1.566276723576.pdf',
}

/** Backward-compat alias: prefer CARD_HASHES_FR */
export const CARD_HASHES = CARD_HASHES_FR

/** Map: card ID (slug) → hashed EN PDF filename on Vercel */
export const CARD_HASHES_EN: Record<string, string> = {
  // ── Design (C) ──────────────────────────────────────────────────────────────
  'c01-trust-calibration': 'c01-trust-calibration.en.v3.44.1.01081cb6f46e.pdf',
  'c02-prompting-basics': 'c02-prompting-basics.en.v3.44.1.b6bb7df0e838.pdf',
  'c03-xml-prompting-anchors': 'c03-xml-prompting-anchors.en.v3.44.1.1c04e4a100a6.pdf',
  'c04-commands-skills-plugins-agents': 'c04-commands-skills-plugins-agents.en.v3.44.1.e549c3b3fb8b.pdf',
  'c05-memory-stack': 'c05-memory-stack.en.v3.44.1.56273ca3412d.pdf',
  'c06-configuration-decision-guide': 'c06-configuration-decision-guide.en.v3.44.1.8b695b44cd6d.pdf',
  'c07-conventions-equipe-scale': 'c07-conventions-equipe-scale.en.v3.44.1.2e9e99f5555b.pdf',
  'c08-surface-attaque-menaces': 'c08-surface-attaque-menaces.en.v3.44.1.cc3bdc0cafdb.pdf',
  'c09-prompt-injection-defenses': 'c09-prompt-injection-defenses.en.v3.44.1.330053fe699a.pdf',
  'c10-ai-traceability': 'c10-ai-traceability.en.v3.44.1.57959305eb5a.pdf',
  'c11-subscription-vs-api-patterns': 'c11-subscription-vs-api-patterns.en.v3.44.1.975d0ae4ad23.pdf',
  'c12-agent-sdk-integrations-ide': 'c12-agent-sdk-integrations-ide.en.v3.44.1.b4580981700e.pdf',
  'c13-erreurs-courantes': 'c13-erreurs-courantes.en.v3.44.1.4f48209ffa5e.pdf',
  'c14-agent-harness-map': 'c14-agent-harness-map.en.v3.46.0.d7a33600ce47.pdf',
  // ── Methodology (M) ─────────────────────────────────────────────────────────
  'm01-workflow-quotidien': 'm01-workflow-quotidien.en.v3.44.1.716d1da42cf8.pdf',
  'm02-context-management': 'm02-context-management.en.v3.44.1.3064affb53fd.pdf',
  'm03-sessions-continuite': 'm03-sessions-continuite.en.v3.44.1.82bf5fac57fd.pdf',
  'm04-compact-vs-clear': 'm04-compact-vs-clear.en.v3.44.1.40009695e164.pdf',
  'm05-plan-mode': 'm05-plan-mode.en.v3.44.1.c3e0a3275b59.pdf',
  'm06-task-management-system': 'm06-task-management-system.en.v3.44.1.5e9af434cbeb.pdf',
  'm07-todowrite-vs-tasks-api': 'm07-todowrite-vs-tasks-api.en.v3.44.1.d3d60690d1eb.pdf',
  'm08-agents-custom': 'm08-agents-custom.en.v3.44.1.eace546bb4d9.pdf',
  'm09-slash-commands': 'm09-slash-commands.en.v3.44.1.228485a703f2.pdf',
  'm10-skills': 'm10-skills.en.v3.44.1.c4f63fd460e3.pdf',
  'm11-hooks-evenements-systeme': 'm11-hooks-evenements-systeme.en.v3.44.1.f84fbb5dda53.pdf',
  'm12-hooks-patterns-concrets': 'm12-hooks-patterns-concrets.en.v3.44.1.13ae32f75f95.pdf',
  'm13-worktrees': 'm13-worktrees.en.v3.44.1.a319c1415fdf.pdf',
  'm14-plan-validate-execute': 'm14-plan-validate-execute.en.v3.44.1.c383e2af00b3.pdf',
  'm15-tdd-bdd-sdd': 'm15-tdd-bdd-sdd.en.v3.44.1.a1dbf0efe193.pdf',
  'm16-multi-agent-topologie': 'm16-multi-agent-topologie.en.v3.44.1.307a80b6038c.pdf',
  'm17-multi-agent-communication-trust': 'm17-multi-agent-communication-trust.en.v3.44.1.b228e8591b7e.pdf',
  'm18-event-driven-agents': 'm18-event-driven-agents.en.v3.44.1.47bd11916e9a.pdf',
  'm19-github-actions': 'm19-github-actions.en.v3.44.1.6811f461807b.pdf',
  'm20-cicd-production': 'm20-cicd-production.en.v3.44.1.0c51cc9cecb2.pdf',
  'm21-debug-methodique': 'm21-debug-methodique.en.v3.44.1.ef206b00a96c.pdf',
  'm22-observabilite-jsonl': 'm22-observabilite-jsonl.en.v3.44.1.123c3873744b.pdf',
  // ── Technical (T) ───────────────────────────────────────────────────────────
  't01-commandes-essentielles': 't01-commandes-essentielles.en.v3.44.1.9ce82b555095.pdf',
  't02-mode-non-interactif': 't02-mode-non-interactif.en.v3.44.1.749db478d14b.pdf',
  't03-permission-modes': 't03-permission-modes.en.v3.44.1.08918fdb124b.pdf',
  't04-permissions-glob-patterns': 't04-permissions-glob-patterns.en.v3.44.1.c7c83024a2f3.pdf',
  't05-hierarchie-configuration': 't05-hierarchie-configuration.en.v3.44.1.b5e82d97772b.pdf',
  't06-settings-json': 't06-settings-json.en.v3.44.1.a7cfac7c9b1f.pdf',
  't07-claudemd-best-practices': 't07-claudemd-best-practices.en.v3.44.1.dea026b35929.pdf',
  't08-auto-memories': 't08-auto-memories.en.v3.44.1.73a48cdaced9.pdf',
  't09-workspace-hygiene': 't09-workspace-hygiene.en.v3.44.1.e6fc65ffea48.pdf',
  't10-config-multi-machine': 't10-config-multi-machine.en.v3.44.1.5466a9f51e43.pdf',
  't11-search-tools-decision': 't11-search-tools-decision.en.v3.44.1.85bcf2371ea7.pdf',
  't12-mcp-servers-overview': 't12-mcp-servers-overview.en.v3.44.1.00a500ca2e47.pdf',
  't13-context7-sequential': 't13-context7-sequential.en.v3.44.1.48f470fcf27c.pdf',
  't14-grepai-semantic-search': 't14-grepai-semantic-search.en.v3.44.1.568cc268f2cc.pdf',
  't15-mcp-secrets-management': 't15-mcp-secrets-management.en.v3.44.1.7529517f6413.pdf',
  't16-sandbox-natif-architecture': 't16-sandbox-natif-architecture.en.v3.44.1.54a367df4b80.pdf',
  't17-sandbox-natif-vs-docker': 't17-sandbox-natif-vs-docker.en.v3.44.1.e7a3303e9566.pdf',
  't18-modeles-thinking-modes': 't18-modeles-thinking-modes.en.v3.44.1.4b6697e68a78.pdf',
  't19-context-window-200k-1m': 't19-context-window-200k-1m.en.v3.44.1.fc76f7108467.pdf',
  't20-token-optimization': 't20-token-optimization.en.v3.44.1.6ab5572fe849.pdf',
  't21-fast-mode-api': 't21-fast-mode-api.en.v3.44.1.7cb35a910c0a.pdf',
  't22-third-party-tools': 't22-third-party-tools.en.v3.44.1.ef928dfeded8.pdf',
}

/** localStorage key for shared subscriber flag */
export const LS_SUBSCRIBER = 'cc-subscriber'

/** localStorage key for a given series unlock, e.g. cc-unlocked-T */
export const lsUnlockKey = (seriesId: 'T' | 'M' | 'C') => `cc-unlocked-${seriesId}`
