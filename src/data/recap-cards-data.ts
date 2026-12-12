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
    hashedZipFr: 'recap-cards-technique.fr.v3.47.0.a286f533f4e1.zip',
    hashedZipEn: 'recap-cards-technique.en.v3.47.0.a8dac6d48501.zip',
  },
  {
    id: 'M',
    name: 'Methodology',
    description: 'Workflows, agents, hooks, CI/CD, debugging, multi-agent: how to work.',
    color: '#3b82f6',
    cardCount: 22,
    released: true,
    hashedZipFr: 'recap-cards-methodologie.fr.v3.47.0.d0dfe90a7c7b.zip',
    hashedZipEn: 'recap-cards-methodologie.en.v3.47.0.ecd3692d5e75.zip',
  },
  {
    id: 'C',
    name: 'Design',
    description: 'Trust calibration, prompting, security, architecture: how to think.',
    color: '#22c55e',
    cardCount: 14,
    released: true,
    hashedZipFr: 'recap-cards-conception.fr.v3.47.0.6f515a1199f5.zip',
    hashedZipEn: 'recap-cards-conception.en.v3.47.0.ab3cf5234845.zip',
  },
]

/** Map: card ID (slug) → hashed FR PDF filename on Vercel */
export const CARD_HASHES_FR: Record<string, string> = {
  // ── Conception (C) ──────────────────────────────────────────────────────────
  'c01-trust-calibration': 'c01-trust-calibration.fr.v3.44.1.1f6ea8d10ee8.pdf',
  'c02-prompting-basics': 'c02-prompting-basics.fr.v3.44.1.452c9948b076.pdf',
  'c03-xml-prompting-anchors': 'c03-xml-prompting-anchors.fr.v3.44.1.5ed2b818cbc9.pdf',
  'c04-commands-skills-plugins-agents': 'c04-commands-skills-plugins-agents.fr.v3.44.1.4e7bc5751297.pdf',
  'c05-memory-stack': 'c05-memory-stack.fr.v3.44.1.8131745cf3ec.pdf',
  'c06-configuration-decision-guide': 'c06-configuration-decision-guide.fr.v3.44.1.0ad65837c5cb.pdf',
  'c07-conventions-equipe-scale': 'c07-conventions-equipe-scale.fr.v3.44.1.f97d9bfd6c76.pdf',
  'c08-surface-attaque-menaces': 'c08-surface-attaque-menaces.fr.v3.44.1.eee3bc741da5.pdf',
  'c09-prompt-injection-defenses': 'c09-prompt-injection-defenses.fr.v3.44.1.748e43ad2e83.pdf',
  'c10-ai-traceability': 'c10-ai-traceability.fr.v3.44.1.3bbcea0ea608.pdf',
  'c11-subscription-vs-api-patterns': 'c11-subscription-vs-api-patterns.fr.v3.44.1.c30354a80ed6.pdf',
  'c12-agent-sdk-integrations-ide': 'c12-agent-sdk-integrations-ide.fr.v3.44.1.e67de20135fb.pdf',
  'c13-erreurs-courantes': 'c13-erreurs-courantes.fr.v3.44.1.d6bbaf2f53dc.pdf',
  'c14-agent-harness-map': 'c14-agent-harness-map.fr.v3.46.0.8eed6290c943.pdf',
  // ── Méthodologie (M) ────────────────────────────────────────────────────────
  'm01-workflow-quotidien': 'm01-workflow-quotidien.fr.v3.44.1.0d612d2d1cd6.pdf',
  'm02-context-management': 'm02-context-management.fr.v3.44.1.bd7290f8a60a.pdf',
  'm03-sessions-continuite': 'm03-sessions-continuite.fr.v3.44.1.c588d4a1c289.pdf',
  'm04-compact-vs-clear': 'm04-compact-vs-clear.fr.v3.44.1.3eef94b900ec.pdf',
  'm05-plan-mode': 'm05-plan-mode.fr.v3.44.1.c40f87b0565b.pdf',
  'm06-task-management-system': 'm06-task-management-system.fr.v3.44.1.3eeba0d79cc4.pdf',
  'm07-todowrite-vs-tasks-api': 'm07-todowrite-vs-tasks-api.fr.v3.44.1.4453f8647a31.pdf',
  'm08-agents-custom': 'm08-agents-custom.fr.v3.44.1.751c58cd14f4.pdf',
  'm09-slash-commands': 'm09-slash-commands.fr.v3.44.1.2ba1be13b2ec.pdf',
  'm10-skills': 'm10-skills.fr.v3.44.1.f41ebaf505c4.pdf',
  'm11-hooks-evenements-systeme': 'm11-hooks-evenements-systeme.fr.v3.44.1.a3cd6cd440d6.pdf',
  'm12-hooks-patterns-concrets': 'm12-hooks-patterns-concrets.fr.v3.44.1.9b8c1a49ff0b.pdf',
  'm13-worktrees': 'm13-worktrees.fr.v3.44.1.70a77a27a4ca.pdf',
  'm14-plan-validate-execute': 'm14-plan-validate-execute.fr.v3.44.1.03346d63ba53.pdf',
  'm15-tdd-bdd-sdd': 'm15-tdd-bdd-sdd.fr.v3.44.1.c5638e3cedd0.pdf',
  'm16-multi-agent-topologie': 'm16-multi-agent-topologie.fr.v3.44.1.62ecf4c3db07.pdf',
  'm17-multi-agent-communication-trust': 'm17-multi-agent-communication-trust.fr.v3.44.1.5334198ae289.pdf',
  'm18-event-driven-agents': 'm18-event-driven-agents.fr.v3.44.1.c0d3be6ffd40.pdf',
  'm19-github-actions': 'm19-github-actions.fr.v3.44.1.777cfa2e68d0.pdf',
  'm20-cicd-production': 'm20-cicd-production.fr.v3.44.1.82d12580574e.pdf',
  'm21-debug-methodique': 'm21-debug-methodique.fr.v3.44.1.27cff41d4789.pdf',
  'm22-observabilite-jsonl': 'm22-observabilite-jsonl.fr.v3.44.1.83aa08a5986e.pdf',
  // ── Technique (T) ───────────────────────────────────────────────────────────
  't01-commandes-essentielles': 't01-commandes-essentielles.fr.v3.44.1.5de0c4c00932.pdf',
  't02-mode-non-interactif': 't02-mode-non-interactif.fr.v3.44.1.78d665ab1de6.pdf',
  't03-permission-modes': 't03-permission-modes.fr.v3.44.1.0d2a49c6b949.pdf',
  't04-permissions-glob-patterns': 't04-permissions-glob-patterns.fr.v3.44.1.a217bcda0c30.pdf',
  't05-hierarchie-configuration': 't05-hierarchie-configuration.fr.v3.44.1.6a88cec5b33e.pdf',
  't06-settings-json': 't06-settings-json.fr.v3.44.1.882d8abdb311.pdf',
  't07-claudemd-best-practices': 't07-claudemd-best-practices.fr.v3.44.1.9d9248ac3cad.pdf',
  't08-auto-memories': 't08-auto-memories.fr.v3.44.1.a5b760e6df50.pdf',
  't09-workspace-hygiene': 't09-workspace-hygiene.fr.v3.44.1.b89f9d9687e2.pdf',
  't10-config-multi-machine': 't10-config-multi-machine.fr.v3.44.1.09ed0f0c78bc.pdf',
  't11-search-tools-decision': 't11-search-tools-decision.fr.v3.44.1.b27208832123.pdf',
  't12-mcp-servers-overview': 't12-mcp-servers-overview.fr.v3.44.1.a5a58f12d7cf.pdf',
  't13-context7-sequential': 't13-context7-sequential.fr.v3.44.1.3529eb80eba4.pdf',
  't14-grepai-semantic-search': 't14-grepai-semantic-search.fr.v3.44.1.fed06df7a417.pdf',
  't15-mcp-secrets-management': 't15-mcp-secrets-management.fr.v3.44.1.ebae7e5127af.pdf',
  't16-sandbox-natif-architecture': 't16-sandbox-natif-architecture.fr.v3.44.1.f06ed92d7a50.pdf',
  't17-sandbox-natif-vs-docker': 't17-sandbox-natif-vs-docker.fr.v3.44.1.e45f021a02eb.pdf',
  't18-modeles-thinking-modes': 't18-modeles-thinking-modes.fr.v3.44.1.213ad210cbd5.pdf',
  't19-context-window-200k-1m': 't19-context-window-200k-1m.fr.v3.44.1.a993798e3e94.pdf',
  't20-token-optimization': 't20-token-optimization.fr.v3.44.1.c2a10f0725ce.pdf',
  't21-fast-mode-api': 't21-fast-mode-api.fr.v3.44.1.3d8ec9472091.pdf',
  't22-third-party-tools': 't22-third-party-tools.fr.v3.44.1.db5799e61e6d.pdf',
}

/** Backward-compat alias: prefer CARD_HASHES_FR */
export const CARD_HASHES = CARD_HASHES_FR

/** Map: card ID (slug) → hashed EN PDF filename on Vercel */
export const CARD_HASHES_EN: Record<string, string> = {
  // ── Design (C) ──────────────────────────────────────────────────────────────
  'c01-trust-calibration': 'c01-trust-calibration.en.v3.44.1.24424816320e.pdf',
  'c02-prompting-basics': 'c02-prompting-basics.en.v3.44.1.000d8cb77fb5.pdf',
  'c03-xml-prompting-anchors': 'c03-xml-prompting-anchors.en.v3.44.1.cd572e5a4db1.pdf',
  'c04-commands-skills-plugins-agents': 'c04-commands-skills-plugins-agents.en.v3.44.1.4043903c9e52.pdf',
  'c05-memory-stack': 'c05-memory-stack.en.v3.44.1.e1086da0eff8.pdf',
  'c06-configuration-decision-guide': 'c06-configuration-decision-guide.en.v3.44.1.8983874dcbd6.pdf',
  'c07-conventions-equipe-scale': 'c07-conventions-equipe-scale.en.v3.44.1.99810770f315.pdf',
  'c08-surface-attaque-menaces': 'c08-surface-attaque-menaces.en.v3.44.1.1826c172e954.pdf',
  'c09-prompt-injection-defenses': 'c09-prompt-injection-defenses.en.v3.44.1.f725dc69d2f7.pdf',
  'c10-ai-traceability': 'c10-ai-traceability.en.v3.44.1.c2af95a22fde.pdf',
  'c11-subscription-vs-api-patterns': 'c11-subscription-vs-api-patterns.en.v3.44.1.4819a065fd00.pdf',
  'c12-agent-sdk-integrations-ide': 'c12-agent-sdk-integrations-ide.en.v3.44.1.3e6e1b3426e6.pdf',
  'c13-erreurs-courantes': 'c13-erreurs-courantes.en.v3.44.1.415e5caba92c.pdf',
  'c14-agent-harness-map': 'c14-agent-harness-map.en.v3.46.0.93516990a8e9.pdf',
  // ── Methodology (M) ─────────────────────────────────────────────────────────
  'm01-workflow-quotidien': 'm01-workflow-quotidien.en.v3.44.1.6cb48cbc857c.pdf',
  'm02-context-management': 'm02-context-management.en.v3.44.1.bcb23db27d8c.pdf',
  'm03-sessions-continuite': 'm03-sessions-continuite.en.v3.44.1.62062721c71b.pdf',
  'm04-compact-vs-clear': 'm04-compact-vs-clear.en.v3.44.1.da1d03382f6c.pdf',
  'm05-plan-mode': 'm05-plan-mode.en.v3.44.1.dc65a75ab6ad.pdf',
  'm06-task-management-system': 'm06-task-management-system.en.v3.44.1.34dc98939bc1.pdf',
  'm07-todowrite-vs-tasks-api': 'm07-todowrite-vs-tasks-api.en.v3.44.1.2fb84de812e7.pdf',
  'm08-agents-custom': 'm08-agents-custom.en.v3.44.1.752047e76202.pdf',
  'm09-slash-commands': 'm09-slash-commands.en.v3.44.1.20ca1b5bde34.pdf',
  'm10-skills': 'm10-skills.en.v3.44.1.5ce6f362c189.pdf',
  'm11-hooks-evenements-systeme': 'm11-hooks-evenements-systeme.en.v3.44.1.697b27c11363.pdf',
  'm12-hooks-patterns-concrets': 'm12-hooks-patterns-concrets.en.v3.44.1.7957bf8d6fcd.pdf',
  'm13-worktrees': 'm13-worktrees.en.v3.44.1.a445be0a2d18.pdf',
  'm14-plan-validate-execute': 'm14-plan-validate-execute.en.v3.44.1.91abe5665cc3.pdf',
  'm15-tdd-bdd-sdd': 'm15-tdd-bdd-sdd.en.v3.44.1.96651b9b65cc.pdf',
  'm16-multi-agent-topologie': 'm16-multi-agent-topologie.en.v3.44.1.eccb21178fdc.pdf',
  'm17-multi-agent-communication-trust': 'm17-multi-agent-communication-trust.en.v3.44.1.6848b539d4a2.pdf',
  'm18-event-driven-agents': 'm18-event-driven-agents.en.v3.44.1.2c8b4bf56500.pdf',
  'm19-github-actions': 'm19-github-actions.en.v3.44.1.b50385facfd4.pdf',
  'm20-cicd-production': 'm20-cicd-production.en.v3.44.1.f32cd683bb03.pdf',
  'm21-debug-methodique': 'm21-debug-methodique.en.v3.44.1.d5330128106a.pdf',
  'm22-observabilite-jsonl': 'm22-observabilite-jsonl.en.v3.44.1.4010d7769d7c.pdf',
  // ── Technical (T) ───────────────────────────────────────────────────────────
  't01-commandes-essentielles': 't01-commandes-essentielles.en.v3.44.1.476df09b351e.pdf',
  't02-mode-non-interactif': 't02-mode-non-interactif.en.v3.44.1.7b4502695fe0.pdf',
  't03-permission-modes': 't03-permission-modes.en.v3.44.1.b1a4ce47195c.pdf',
  't04-permissions-glob-patterns': 't04-permissions-glob-patterns.en.v3.44.1.bbfe2d15de1b.pdf',
  't05-hierarchie-configuration': 't05-hierarchie-configuration.en.v3.44.1.4bab525d0847.pdf',
  't06-settings-json': 't06-settings-json.en.v3.44.1.85393762de04.pdf',
  't07-claudemd-best-practices': 't07-claudemd-best-practices.en.v3.44.1.89bd4e00eea3.pdf',
  't08-auto-memories': 't08-auto-memories.en.v3.44.1.8fd337ced79a.pdf',
  't09-workspace-hygiene': 't09-workspace-hygiene.en.v3.44.1.559778374edf.pdf',
  't10-config-multi-machine': 't10-config-multi-machine.en.v3.44.1.03fc5ab8f71d.pdf',
  't11-search-tools-decision': 't11-search-tools-decision.en.v3.44.1.5f6e9f3ce0f2.pdf',
  't12-mcp-servers-overview': 't12-mcp-servers-overview.en.v3.44.1.ee31878eed68.pdf',
  't13-context7-sequential': 't13-context7-sequential.en.v3.44.1.b407cb2e5323.pdf',
  't14-grepai-semantic-search': 't14-grepai-semantic-search.en.v3.44.1.e7e6cf63eead.pdf',
  't15-mcp-secrets-management': 't15-mcp-secrets-management.en.v3.44.1.0654f871ec5c.pdf',
  't16-sandbox-natif-architecture': 't16-sandbox-natif-architecture.en.v3.44.1.e572c9671e93.pdf',
  't17-sandbox-natif-vs-docker': 't17-sandbox-natif-vs-docker.en.v3.44.1.ba7178b14964.pdf',
  't18-modeles-thinking-modes': 't18-modeles-thinking-modes.en.v3.44.1.bed7f80464b7.pdf',
  't19-context-window-200k-1m': 't19-context-window-200k-1m.en.v3.44.1.d33dd95f02ab.pdf',
  't20-token-optimization': 't20-token-optimization.en.v3.44.1.8b4ddf6418b1.pdf',
  't21-fast-mode-api': 't21-fast-mode-api.en.v3.44.1.1de22d9b9864.pdf',
  't22-third-party-tools': 't22-third-party-tools.en.v3.44.1.a979a347fb1b.pdf',
}

/** localStorage key for shared subscriber flag */
export const LS_SUBSCRIBER = 'cc-subscriber'

/** localStorage key for a given series unlock, e.g. cc-unlocked-T */
export const lsUnlockKey = (seriesId: 'T' | 'M' | 'C') => `cc-unlocked-${seriesId}`
