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
    hashedZipFr: 'recap-cards-technique.fr.v3.46.0.ea387db657c4.zip',
    hashedZipEn: 'recap-cards-technique.en.v3.46.0.793cd6d4b767.zip',
  },
  {
    id: 'M',
    name: 'Methodology',
    description: 'Workflows, agents, hooks, CI/CD, debugging, multi-agent: how to work.',
    color: '#3b82f6',
    cardCount: 22,
    released: true,
    hashedZipFr: 'recap-cards-methodologie.fr.v3.46.0.020f0e6d8f14.zip',
    hashedZipEn: 'recap-cards-methodologie.en.v3.46.0.b54080c81fae.zip',
  },
  {
    id: 'C',
    name: 'Design',
    description: 'Trust calibration, prompting, security, architecture: how to think.',
    color: '#22c55e',
    cardCount: 14,
    released: true,
    hashedZipFr: 'recap-cards-conception.fr.v3.46.0.814e43ee85b0.zip',
    hashedZipEn: 'recap-cards-conception.en.v3.46.0.2821b455d56c.zip',
  },
]

/** Map: card ID (slug) → hashed FR PDF filename on Vercel */
export const CARD_HASHES_FR: Record<string, string> = {
  // ── Conception (C) ──────────────────────────────────────────────────────────
  'c01-trust-calibration': 'c01-trust-calibration.fr.v3.44.1.fd90383d2f0a.pdf',
  'c02-prompting-basics': 'c02-prompting-basics.fr.v3.44.1.387dbf0b714e.pdf',
  'c03-xml-prompting-anchors': 'c03-xml-prompting-anchors.fr.v3.44.1.a044220b8e09.pdf',
  'c04-commands-skills-plugins-agents': 'c04-commands-skills-plugins-agents.fr.v3.44.1.6a53d82ff22e.pdf',
  'c05-memory-stack': 'c05-memory-stack.fr.v3.44.1.e1d953628785.pdf',
  'c06-configuration-decision-guide': 'c06-configuration-decision-guide.fr.v3.44.1.a6a2bc536dd9.pdf',
  'c07-conventions-equipe-scale': 'c07-conventions-equipe-scale.fr.v3.44.1.491e20b0ee7a.pdf',
  'c08-surface-attaque-menaces': 'c08-surface-attaque-menaces.fr.v3.44.1.8451fcbdcc94.pdf',
  'c09-prompt-injection-defenses': 'c09-prompt-injection-defenses.fr.v3.44.1.330591bd14ab.pdf',
  'c10-ai-traceability': 'c10-ai-traceability.fr.v3.44.1.eaed46f8a161.pdf',
  'c11-subscription-vs-api-patterns': 'c11-subscription-vs-api-patterns.fr.v3.44.1.804a79fd7060.pdf',
  'c12-agent-sdk-integrations-ide': 'c12-agent-sdk-integrations-ide.fr.v3.44.1.5abd01248504.pdf',
  'c13-erreurs-courantes': 'c13-erreurs-courantes.fr.v3.44.1.63cc8553f0ef.pdf',
  'c14-agent-harness-map': 'c14-agent-harness-map.fr.v3.46.0.e9c237b2c7b3.pdf',
  // ── Méthodologie (M) ────────────────────────────────────────────────────────
  'm01-workflow-quotidien': 'm01-workflow-quotidien.fr.v3.44.1.3e211f542a90.pdf',
  'm02-context-management': 'm02-context-management.fr.v3.44.1.d2fa8d519c45.pdf',
  'm03-sessions-continuite': 'm03-sessions-continuite.fr.v3.44.1.81359fbc7e0f.pdf',
  'm04-compact-vs-clear': 'm04-compact-vs-clear.fr.v3.44.1.4e3816c55a3d.pdf',
  'm05-plan-mode': 'm05-plan-mode.fr.v3.44.1.74118923f7c2.pdf',
  'm06-task-management-system': 'm06-task-management-system.fr.v3.44.1.a502cabb2cf1.pdf',
  'm07-todowrite-vs-tasks-api': 'm07-todowrite-vs-tasks-api.fr.v3.44.1.962366a525e2.pdf',
  'm08-agents-custom': 'm08-agents-custom.fr.v3.44.1.1a2f900cab52.pdf',
  'm09-slash-commands': 'm09-slash-commands.fr.v3.44.1.89e2985ca5fc.pdf',
  'm10-skills': 'm10-skills.fr.v3.44.1.c3c7c42cf058.pdf',
  'm11-hooks-evenements-systeme': 'm11-hooks-evenements-systeme.fr.v3.44.1.cd22a2841eb3.pdf',
  'm12-hooks-patterns-concrets': 'm12-hooks-patterns-concrets.fr.v3.44.1.c7e619c6f40c.pdf',
  'm13-worktrees': 'm13-worktrees.fr.v3.44.1.ec7ce9d99f9d.pdf',
  'm14-plan-validate-execute': 'm14-plan-validate-execute.fr.v3.44.1.8461a35648b8.pdf',
  'm15-tdd-bdd-sdd': 'm15-tdd-bdd-sdd.fr.v3.44.1.e6f5ad3204f8.pdf',
  'm16-multi-agent-topologie': 'm16-multi-agent-topologie.fr.v3.44.1.8212ead6d067.pdf',
  'm17-multi-agent-communication-trust': 'm17-multi-agent-communication-trust.fr.v3.44.1.9da1f5a56baa.pdf',
  'm18-event-driven-agents': 'm18-event-driven-agents.fr.v3.44.1.79eb05473d1c.pdf',
  'm19-github-actions': 'm19-github-actions.fr.v3.44.1.3f681b6fdb20.pdf',
  'm20-cicd-production': 'm20-cicd-production.fr.v3.44.1.8ff87c0339ba.pdf',
  'm21-debug-methodique': 'm21-debug-methodique.fr.v3.44.1.0cca2bcef7e6.pdf',
  'm22-observabilite-jsonl': 'm22-observabilite-jsonl.fr.v3.44.1.4d9f46405907.pdf',
  // ── Technique (T) ───────────────────────────────────────────────────────────
  't01-commandes-essentielles': 't01-commandes-essentielles.fr.v3.44.1.00cdf1194ce0.pdf',
  't02-mode-non-interactif': 't02-mode-non-interactif.fr.v3.44.1.e4c068ce75ab.pdf',
  't03-permission-modes': 't03-permission-modes.fr.v3.44.1.b235c4ea254a.pdf',
  't04-permissions-glob-patterns': 't04-permissions-glob-patterns.fr.v3.44.1.4bd2002fc89e.pdf',
  't05-hierarchie-configuration': 't05-hierarchie-configuration.fr.v3.44.1.2bf5eb335e36.pdf',
  't06-settings-json': 't06-settings-json.fr.v3.44.1.6ecfe9314983.pdf',
  't07-claudemd-best-practices': 't07-claudemd-best-practices.fr.v3.44.1.e44af9e53332.pdf',
  't08-auto-memories': 't08-auto-memories.fr.v3.44.1.cd7f28de09dd.pdf',
  't09-workspace-hygiene': 't09-workspace-hygiene.fr.v3.44.1.64fdc3156587.pdf',
  't10-config-multi-machine': 't10-config-multi-machine.fr.v3.44.1.5240578acfe7.pdf',
  't11-search-tools-decision': 't11-search-tools-decision.fr.v3.44.1.eddac266ff8b.pdf',
  't12-mcp-servers-overview': 't12-mcp-servers-overview.fr.v3.44.1.581ac8723d8d.pdf',
  't13-context7-sequential': 't13-context7-sequential.fr.v3.44.1.718a16e5197b.pdf',
  't14-grepai-semantic-search': 't14-grepai-semantic-search.fr.v3.44.1.bcd82121d884.pdf',
  't15-mcp-secrets-management': 't15-mcp-secrets-management.fr.v3.44.1.e1299111d0c5.pdf',
  't16-sandbox-natif-architecture': 't16-sandbox-natif-architecture.fr.v3.44.1.a5d74899e47e.pdf',
  't17-sandbox-natif-vs-docker': 't17-sandbox-natif-vs-docker.fr.v3.44.1.d52fb95bbe59.pdf',
  't18-modeles-thinking-modes': 't18-modeles-thinking-modes.fr.v3.44.1.81d345794da0.pdf',
  't19-context-window-200k-1m': 't19-context-window-200k-1m.fr.v3.44.1.cb124446d703.pdf',
  't20-token-optimization': 't20-token-optimization.fr.v3.44.1.8a8d90a99f39.pdf',
  't21-fast-mode-api': 't21-fast-mode-api.fr.v3.44.1.fb9f6b93b8b6.pdf',
  't22-third-party-tools': 't22-third-party-tools.fr.v3.44.1.682d7a0bb144.pdf',
}

/** Backward-compat alias: prefer CARD_HASHES_FR */
export const CARD_HASHES = CARD_HASHES_FR

/** Map: card ID (slug) → hashed EN PDF filename on Vercel */
export const CARD_HASHES_EN: Record<string, string> = {
  // ── Design (C) ──────────────────────────────────────────────────────────────
  'c01-trust-calibration': 'c01-trust-calibration.en.v3.44.1.5ed28c471ff8.pdf',
  'c02-prompting-basics': 'c02-prompting-basics.en.v3.44.1.4b38223f79c3.pdf',
  'c03-xml-prompting-anchors': 'c03-xml-prompting-anchors.en.v3.44.1.9d2687ba81ac.pdf',
  'c04-commands-skills-plugins-agents': 'c04-commands-skills-plugins-agents.en.v3.44.1.036b62cac0a8.pdf',
  'c05-memory-stack': 'c05-memory-stack.en.v3.44.1.24447b7d8d70.pdf',
  'c06-configuration-decision-guide': 'c06-configuration-decision-guide.en.v3.44.1.30fcd6cb0241.pdf',
  'c07-conventions-equipe-scale': 'c07-conventions-equipe-scale.en.v3.44.1.0d4f62b522e9.pdf',
  'c08-surface-attaque-menaces': 'c08-surface-attaque-menaces.en.v3.44.1.6f69c2aa093d.pdf',
  'c09-prompt-injection-defenses': 'c09-prompt-injection-defenses.en.v3.44.1.d3d8699e2464.pdf',
  'c10-ai-traceability': 'c10-ai-traceability.en.v3.44.1.6123ec78f17b.pdf',
  'c11-subscription-vs-api-patterns': 'c11-subscription-vs-api-patterns.en.v3.44.1.45c536834cc6.pdf',
  'c12-agent-sdk-integrations-ide': 'c12-agent-sdk-integrations-ide.en.v3.44.1.0b3dbb17c608.pdf',
  'c13-erreurs-courantes': 'c13-erreurs-courantes.en.v3.44.1.a075f25a747c.pdf',
  'c14-agent-harness-map': 'c14-agent-harness-map.en.v3.46.0.6e2764038d04.pdf',
  // ── Methodology (M) ─────────────────────────────────────────────────────────
  'm01-workflow-quotidien': 'm01-workflow-quotidien.en.v3.44.1.c5d5ebf0ebe9.pdf',
  'm02-context-management': 'm02-context-management.en.v3.44.1.711e579c4af4.pdf',
  'm03-sessions-continuite': 'm03-sessions-continuite.en.v3.44.1.b010251cf3de.pdf',
  'm04-compact-vs-clear': 'm04-compact-vs-clear.en.v3.44.1.3b6d6748cc9f.pdf',
  'm05-plan-mode': 'm05-plan-mode.en.v3.44.1.f7e329cd2559.pdf',
  'm06-task-management-system': 'm06-task-management-system.en.v3.44.1.e413acb04c46.pdf',
  'm07-todowrite-vs-tasks-api': 'm07-todowrite-vs-tasks-api.en.v3.44.1.0a5fc4a5a0f2.pdf',
  'm08-agents-custom': 'm08-agents-custom.en.v3.44.1.b81131d12a7e.pdf',
  'm09-slash-commands': 'm09-slash-commands.en.v3.44.1.ec865b7f7911.pdf',
  'm10-skills': 'm10-skills.en.v3.44.1.03305c3431f4.pdf',
  'm11-hooks-evenements-systeme': 'm11-hooks-evenements-systeme.en.v3.44.1.7640cbf8c04f.pdf',
  'm12-hooks-patterns-concrets': 'm12-hooks-patterns-concrets.en.v3.44.1.33fac3a7b82c.pdf',
  'm13-worktrees': 'm13-worktrees.en.v3.44.1.a6b28894acac.pdf',
  'm14-plan-validate-execute': 'm14-plan-validate-execute.en.v3.44.1.f5fefad72a99.pdf',
  'm15-tdd-bdd-sdd': 'm15-tdd-bdd-sdd.en.v3.44.1.3fbfab28de87.pdf',
  'm16-multi-agent-topologie': 'm16-multi-agent-topologie.en.v3.44.1.d0df588a0d87.pdf',
  'm17-multi-agent-communication-trust': 'm17-multi-agent-communication-trust.en.v3.44.1.24ddef966f41.pdf',
  'm18-event-driven-agents': 'm18-event-driven-agents.en.v3.44.1.b5af83abce8e.pdf',
  'm19-github-actions': 'm19-github-actions.en.v3.44.1.2207e14eabb0.pdf',
  'm20-cicd-production': 'm20-cicd-production.en.v3.44.1.3a52fe841515.pdf',
  'm21-debug-methodique': 'm21-debug-methodique.en.v3.44.1.a2ed61251afa.pdf',
  'm22-observabilite-jsonl': 'm22-observabilite-jsonl.en.v3.44.1.3651a49be7f8.pdf',
  // ── Technical (T) ───────────────────────────────────────────────────────────
  't01-commandes-essentielles': 't01-commandes-essentielles.en.v3.44.1.7d9531e19797.pdf',
  't02-mode-non-interactif': 't02-mode-non-interactif.en.v3.44.1.927445af9d5a.pdf',
  't03-permission-modes': 't03-permission-modes.en.v3.44.1.de8c7b15c454.pdf',
  't04-permissions-glob-patterns': 't04-permissions-glob-patterns.en.v3.44.1.2b85df3b3f7f.pdf',
  't05-hierarchie-configuration': 't05-hierarchie-configuration.en.v3.44.1.f11b297c10b9.pdf',
  't06-settings-json': 't06-settings-json.en.v3.44.1.85fcc7976b49.pdf',
  't07-claudemd-best-practices': 't07-claudemd-best-practices.en.v3.44.1.30b927d91c8c.pdf',
  't08-auto-memories': 't08-auto-memories.en.v3.44.1.216a6c8a7fea.pdf',
  't09-workspace-hygiene': 't09-workspace-hygiene.en.v3.44.1.f4032d468813.pdf',
  't10-config-multi-machine': 't10-config-multi-machine.en.v3.44.1.9ea5bce7ccce.pdf',
  't11-search-tools-decision': 't11-search-tools-decision.en.v3.44.1.c3389d461994.pdf',
  't12-mcp-servers-overview': 't12-mcp-servers-overview.en.v3.44.1.380aa760e597.pdf',
  't13-context7-sequential': 't13-context7-sequential.en.v3.44.1.66852aeb48a6.pdf',
  't14-grepai-semantic-search': 't14-grepai-semantic-search.en.v3.44.1.0acacad87de1.pdf',
  't15-mcp-secrets-management': 't15-mcp-secrets-management.en.v3.44.1.00393ad1e3c0.pdf',
  't16-sandbox-natif-architecture': 't16-sandbox-natif-architecture.en.v3.44.1.e17dc0e5073b.pdf',
  't17-sandbox-natif-vs-docker': 't17-sandbox-natif-vs-docker.en.v3.44.1.8bbe216c01ec.pdf',
  't18-modeles-thinking-modes': 't18-modeles-thinking-modes.en.v3.44.1.3d7311422586.pdf',
  't19-context-window-200k-1m': 't19-context-window-200k-1m.en.v3.44.1.6aa8472500d6.pdf',
  't20-token-optimization': 't20-token-optimization.en.v3.44.1.4eb18405d036.pdf',
  't21-fast-mode-api': 't21-fast-mode-api.en.v3.44.1.b15ebb7a5462.pdf',
  't22-third-party-tools': 't22-third-party-tools.en.v3.44.1.110be5752486.pdf',
}

/** localStorage key for shared subscriber flag */
export const LS_SUBSCRIBER = 'cc-subscriber'

/** localStorage key for a given series unlock, e.g. cc-unlocked-T */
export const lsUnlockKey = (seriesId: 'T' | 'M' | 'C') => `cc-unlocked-${seriesId}`
