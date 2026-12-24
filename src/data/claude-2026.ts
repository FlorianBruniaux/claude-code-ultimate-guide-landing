/**
 * Claude in 2026: data for the /claude-2026/ page.
 *
 * Source of truth: guide/core/claude-2026-year-in-review.md in the guide repo.
 * Every external fact was read at its source on READ_ON. UPDATED_ON adds the
 * Claude Code releases through 2.1.357 (December 23), the Opus 5.6 and
 * Sonnet 5.6 launch and the changelog entries cited for them; stars, downloads
 * and advisory counts stay as read on READ_ON. Release counts come
 * from the npm registry; version dates in the milestones match npm (UTC) and
 * were checked against the official changelog. Edit the guide page first, then
 * mirror the change here.
 */

export const READ_ON = '2026-12-10'
export const UPDATED_ON = '2026-12-24'
export const GUIDE_PAGE = '/guide/claude-2026-year-in-review/'

export interface Sourced {
  source: string
  sourceLabel: string
}

export interface ModelLaunch extends Sourced {
  date: string
  month: number // 1-12
  name: string
  family: 'opus' | 'sonnet' | 'haiku' | 'fable' | 'mythos'
  price?: string
  note: string
}

export const MODEL_LAUNCHES: ModelLaunch[] = [
  { date: 'Feb 5', month: 2, name: 'Opus 4.6', family: 'opus', note: '1M-token context in beta; agent teams preview in Claude Code (v2.1.32).', source: 'https://www.anthropic.com/news/claude-opus-4-6', sourceLabel: 'Anthropic' },
  { date: 'Feb 17', month: 2, name: 'Sonnet 4.6', family: 'sonnet', price: '$3 / $15', note: 'From $3/$15 per MTok.', source: 'https://www.anthropic.com/news/claude-sonnet-4-6', sourceLabel: 'Anthropic' },
  { date: 'Apr 7', month: 4, name: 'Mythos Preview', family: 'mythos', note: 'Unreleased frontier model offered through Project Glasswing. No general availability planned.', source: 'https://www.anthropic.com/glasswing', sourceLabel: 'Project Glasswing' },
  { date: 'Apr 16', month: 4, name: 'Opus 4.7', family: 'opus', note: 'Updated tokenizer, new xhigh effort level, task budgets in public beta.', source: 'https://www.anthropic.com/news/claude-opus-4-7', sourceLabel: 'Anthropic' },
  { date: 'May 28', month: 5, name: 'Opus 4.8', family: 'opus', note: 'Claude Code v2.1.207 made it the default on Bedrock, Vertex and Claude Platform on AWS.', source: 'https://www.anthropic.com/news/claude-opus-4-8', sourceLabel: 'Anthropic' },
  { date: 'Jun 9', month: 6, name: 'Fable 5 + Mythos 5', family: 'fable', price: '$10 / $50', note: 'Suspended for all customers on June 12 after a US export control directive.', source: 'https://www.anthropic.com/news/claude-fable-5-mythos-5', sourceLabel: 'Anthropic' },
  { date: 'Jun 30', month: 6, name: 'Sonnet 5', family: 'sonnet', price: '$2 / $10', note: 'Introductory price made permanent on August 10. Default model in v2.1.197.', source: 'https://www.anthropic.com/news/claude-sonnet-5', sourceLabel: 'Anthropic' },
  { date: 'Jul 24', month: 7, name: 'Opus 5', family: 'opus', price: '$5 / $25', note: 'Default Opus in v2.1.219.', source: 'https://www.anthropic.com/news/claude-opus-5', sourceLabel: 'Anthropic' },
  { date: 'September', month: 9, name: 'Fable 5.1 + Mythos 5.1', family: 'fable', price: '$10 / $50', note: 'The page gives no day. Default Fable model in v2.1.257 (September 1).', source: 'https://www.anthropic.com/claude-fable-and-mythos-5-1', sourceLabel: 'Anthropic' },
  { date: 'Sep 22', month: 9, name: 'Opus 5.5', family: 'opus', price: '$4 / $20', note: 'Default Opus in v2.1.280. Cheaper than Opus 5.', source: 'https://www.anthropic.com/news/claude-opus-5-5', sourceLabel: 'Anthropic' },
  { date: 'Sep 28', month: 9, name: 'Sonnet 5.5', family: 'sonnet', price: '$2 / $10', note: 'Default Sonnet on the Anthropic API in v2.1.284.', source: 'https://www.anthropic.com/news/claude-sonnet-5-5', sourceLabel: 'Anthropic' },
  { date: 'Oct 7', month: 10, name: 'Haiku 5.5', family: 'haiku', price: '$0.10 / $0.50', note: 'Up to 100K prompt tokens; $0.50/$2.50 above. Default Haiku in v2.1.293.', source: 'https://www.anthropic.com/news/claude-haiku-5-5', sourceLabel: 'Anthropic' },
  { date: 'Nov 9', month: 11, name: 'Fable 5.2 + Mythos 5.2', family: 'fable', price: '$8 / $40', note: 'Default Fable model in v2.1.321. Mythos 5.2 for vetted organizations.', source: 'https://www.anthropic.com/claude-fable-and-mythos-5-2', sourceLabel: 'Anthropic' },
  { date: 'Dec 21', month: 12, name: 'Opus 5.6 + Sonnet 5.6', family: 'opus', price: '$4 / $20', note: 'Sonnet 5.6 at $2/$10. Default Opus and Sonnet in v2.1.354, except on Enterprise. Opus 5.6 requires 30-day retention unless eligible for zero data retention.', source: 'https://www.anthropic.com/news/claude-opus-5-6', sourceLabel: 'Anthropic' },
]

export const RETIREMENTS: { date: string; models: string }[] = [
  { date: 'Jan 5', models: 'Opus 3' },
  { date: 'Feb 19', models: 'Sonnet 3.7, Haiku 3.5' },
  { date: 'Apr 20', models: 'Haiku 3' },
  { date: 'Jun 15', models: 'Sonnet 4, Opus 4' },
  { date: 'Aug 5', models: 'Opus 4.1' },
  { date: 'Nov 30', models: 'Sonnet 4.5 (Anthropic-operated platforms)' },
]
export const RETIREMENTS_SOURCE = 'https://platform.claude.com/docs/en/about-claude/model-deprecations'
export const RETIRED_MODEL_COUNT = 8

/**
 * Stable @anthropic-ai/claude-code versions published to npm per UTC month,
 * read from https://registry.npmjs.org/@anthropic-ai/claude-code on UPDATED_ON.
 * Includes 2.1.88, later unpublished. December runs to December 23 (2.1.357).
 */
export const NPM_REGISTRY = 'https://registry.npmjs.org/@anthropic-ai/claude-code'
export const RELEASE_RANGE = { first: '2.0.77', firstDate: 'January 6', last: '2.1.357', lastDate: 'December 23' }
export const RELEASE_CADENCE: { month: string; count: number }[] = [
  { month: 'Jan', count: 29 }, { month: 'Feb', count: 29 }, { month: 'Mar', count: 24 },
  { month: 'Apr', count: 29 }, { month: 'May', count: 27 }, { month: 'Jun', count: 30 },
  { month: 'Jul', count: 23 }, { month: 'Aug', count: 29 }, { month: 'Sep', count: 27 },
  { month: 'Oct', count: 27 }, { month: 'Nov', count: 16 }, { month: 'Dec', count: 20 },
]
export const RELEASES_2026 = RELEASE_CADENCE.reduce((total, m) => total + m.count, 0)

export interface Milestone extends Sourced {
  date: string
  version?: string
  title: string
  text: string
}

const RELEASES = '/releases/'
export const MILESTONES: Milestone[] = [
  { date: 'Feb 5', version: '2.1.32', title: 'Agent teams and automatic memory', text: 'Opus 4.6 arrives with an agent teams preview and automatic memory.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Feb 19', version: '2.1.49', title: 'Worktree isolation', text: '--worktree starts Claude in an isolated git worktree, and subagents accept isolation: "worktree".', source: 'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md', sourceLabel: 'Claude Code changelog' },
  { date: 'May 11', version: '2.1.139', title: '/goal and agent view', text: '/goal keeps Claude working across turns until a condition is met. Agent view (research preview) lists every session with claude agents.', source: 'https://claude.com/changelog/claude-code-agent-view', sourceLabel: 'Changelog' },
  { date: 'Jun 18', title: 'Artifacts', text: 'Claude Code turns its work into shareable live web pages (beta, Team and Enterprise).', source: 'https://claude.com/changelog/claude-code-artifacts-beta', sourceLabel: 'Changelog' },
  { date: 'Oct 30', version: '2.1.314', title: 'Writes stay in the project', text: 'blockWritesOutsideWorkingDirectories keeps Write, Edit and NotebookEdit inside the working directories in every mode. Shell commands, MCP tools and hooks are not covered.', source: 'https://claude.com/changelog/claude-code-block-outside-edits', sourceLabel: 'Changelog' },
  { date: 'Nov 6', version: '2.1.319', title: 'Deny instead of prompting', text: 'denyInsteadOfPrompting denies a call that would wait on a prompt and the turn continues. User or managed settings only.', source: 'https://claude.com/changelog/claude-code-deny-instead-of-prompting', sourceLabel: 'Changelog' },
  { date: 'May 28', title: 'Dynamic workflows', text: 'Tens to hundreds of subagents in parallel in one session (research preview on Max, Team and Enterprise).', source: 'https://claude.com/changelog/claude-code-dynamic-workflows', sourceLabel: 'Changelog' },
  { date: 'Jul 1', version: '2.1.198', title: 'Background subagents', text: 'Subagents run in the background by default.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Jul 3', version: '2.1.200', title: '"default" becomes Manual', text: 'The default permission mode is renamed Manual.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Aug 6', version: '2.1.224', title: 'Self-hosted environments', text: 'Public beta for Team and Enterprise: sessions run inside your own network.', source: 'https://claude.com/changelog/claude-code-self-hosted-environments', sourceLabel: 'Changelog' },
  { date: 'Aug 7', title: 'Auto mode by default', text: 'Announced: from August 14, new sessions on Pro, Max and Team start in auto mode. Enterprise stays opt-in at that stage.', source: 'https://claude.com/changelog/claude-code-auto-mode-default', sourceLabel: 'Changelog' },
  { date: 'Aug 13', version: '2.1.232', title: 'Subagent forking', text: 'A fork inherits the conversation and its prompt cache.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Sep 18', version: '2.1.277', title: 'AGENTS.md fallback', text: 'Claude Code reads AGENTS.md in a project with no CLAUDE.md.', source: 'https://claude.com/changelog/claude-code-reads-agents-md', sourceLabel: 'Changelog' },
  { date: 'Sep 23', title: 'Cloud sessions GA', text: 'Claude Code on the web becomes cloud sessions, generally available on Pro, Max and Team, and to Enterprise premium or Chat + Claude Code seats.', source: 'https://claude.com/changelog/claude-code-cloud-sessions-generally-available', sourceLabel: 'Changelog' },
  { date: 'Sep 28', version: '2.1.284', title: 'Auto mode when unset', text: 'Interactive sessions start in auto mode when no permission mode is configured.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Oct 1', version: '2.1.287', title: 'Mods', text: 'Plugins can change how Claude Code behaves.', source: 'https://claude.com/changelog/claude-code-mods', sourceLabel: 'Changelog' },
  { date: 'Nov 12', version: '2.1.323', title: 'Code Mode', text: 'Experimental and off by default: the model calls tools from a script.', source: 'https://claude.com/changelog/claude-code-code-mode', sourceLabel: 'Changelog' },
  { date: 'Nov 20', version: '2.1.330', title: '30-day loops', text: 'Scheduled tasks and /loop run for up to 30 days.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Nov 24', version: '2.1.332', title: 'Skills from MCP servers', text: 'An MCP server can bring its own skills (beta). Off for Team and Enterprise /login members until an admin turns it on.', source: 'https://claude.com/changelog/mcp-servers-now-deliver-skills', sourceLabel: 'Changelog' },
  { date: 'Dec 9', version: '2.1.341', title: 'Sandbox hides saved logins', text: 'Sandboxed commands stop reading saved SSH, cloud and similar logins by default. Paused for now in Claude Desktop.', source: 'https://code.claude.com/docs/en/changelog', sourceLabel: 'Claude Code changelog' },
  { date: 'Dec 14', version: '2.1.347', title: '/eval-builder', text: 'Beta: builds a test set from past pull requests whose bugs were fixed later, and reports which ones /code-review would have caught. rm refuses the home folder, the whole disk and top-level system folders.', source: 'https://claude.com/changelog/eval-builder-for-code-review-beta', sourceLabel: 'Changelog' },
  { date: 'Dec 16', version: '2.1.349', title: 'MCP events', text: 'Opt-in beta on Pro, Max and Ultra (announced Dec 15): Claude Code subscribes to MCP server events, such as a finished build, and acts on them. Up to 64 subagents run at once by default, up from 20.', source: 'https://claude.com/changelog/mcp-event-subscriptions-in-claude-code', sourceLabel: 'Changelog' },
  { date: 'Dec 17', version: '2.1.352', title: 'Stacked code review', text: '/code-review --stack reviews a branch and the branches under it in one run. Permission rules can target one MCP tool parameter.', source: RELEASES, sourceLabel: 'Release history' },
  { date: 'Dec 18', version: '2.1.353', title: 'Skills from MCP servers GA', text: 'On by default on Pro, Max and Ultra. Team and Enterprise follow on January 21, 2027 unless an admin keeps them off.', source: 'https://claude.com/changelog/skills-from-mcp-servers-are-generally-available', sourceLabel: 'Changelog' },
  { date: 'Dec 21', version: '2.1.354', title: 'Opus 5.6 and Sonnet 5.6 by default', text: 'New default Opus and Sonnet on most plans and providers. Connectors send and receive local files, and sandbox.filesystem.ask prompts before listed paths open.', source: RELEASES, sourceLabel: 'Release history' },
].sort((a, b) => Date.parse(`${a.date} 2026`) - Date.parse(`${b.date} 2026`))

export const APRIL_REGRESSION = {
  source: 'https://www.anthropic.com/research/april-23-postmortem',
  rows: [
    { change: 'Default effort lowered from high to medium', shipped: 'Mar 4', undone: 'Reverted Apr 7' },
    { change: 'Clearing older thinking, with a bug', shipped: 'Mar 26', undone: 'Fixed Apr 10' },
    { change: 'System prompt line to reduce verbosity', shipped: 'Apr 16', undone: 'Reverted Apr 20' },
  ],
}

export interface Surface extends Sourced {
  date: string
  name: string
  text: string
}

export const SURFACES: Surface[] = [
  { date: 'Apr 8', name: 'Managed Agents', text: 'Beta of a hosted service in the Claude Platform that runs long-horizon agents.', source: 'https://platform.claude.com/docs/en/release-notes/overview', sourceLabel: 'API release notes' },
  { date: 'Jul 28', name: 'MCP 2026-07-28', text: 'Stateless core: the initialize exchange and Mcp-Session-Id are retired; an extensions framework arrives.', source: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/', sourceLabel: 'MCP blog' },
  { date: 'Aug 19', name: 'Computer use GA', text: 'The computer use tool leaves beta on the Claude API with a new toolset version.', source: 'https://claude.com/changelog/computer-use-generally-available', sourceLabel: 'Changelog' },
  { date: 'Aug 26', name: 'Claude in Chrome', text: 'Out of beta on every paid plan.', source: 'https://claude.com/changelog/claude-in-chrome-generally-available', sourceLabel: 'Changelog' },
  { date: 'Sep 16', name: 'One Claude', text: 'Cowork and chat merge, rolled out in stages from Pro, Max and Ultra.', source: 'https://claude.com/changelog/cowork-and-chat-are-one-claude', sourceLabel: 'Changelog' },
  { date: 'Oct 15', name: 'Code Review GA', text: 'Generally available for Team and Enterprise.', source: 'https://claude.com/resources/articles/code-review-is-now-generally-available', sourceLabel: 'Anthropic' },
  { date: 'Oct 22', name: 'Agent Skills to AAIF', text: 'The Agent Skills standard is donated to the Agentic AI Foundation.', source: 'https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation', sourceLabel: 'Anthropic' },
  { date: 'Nov 23', name: 'Claude Ship', text: 'In beta on Team and Enterprise for GitHub: reviews pull requests, fixes them, approves those a team policy allows.', source: 'https://claude.com/resources/articles/introducing-claude-ship', sourceLabel: 'Anthropic' },
  { date: 'Dec 8', name: 'Claude Tag GA', text: 'Claude in Slack channels, generally available on Team and Enterprise (beta since June 23).', source: 'https://claude.com/changelog/claude-tag-in-slack-is-generally-available', sourceLabel: 'Changelog' },
  { date: 'Dec 15', name: 'Voice in Claude Code', text: 'Voice conversations on web and desktop, in cloud and local sessions. Beta on Pro, Max, Ultra and Team.', source: 'https://claude.com/changelog/voice-conversations-in-claude-code', sourceLabel: 'Changelog' },
  { date: 'Dec 18', name: 'Agent Proxy beta', text: 'A Linux proxy in your network checks each request from self-hosted Claude Code sessions with Anthropic and adds your credentials to allowed ones. Needs Claude Tag.', source: 'https://claude.com/changelog/proxy-for-self-hosted-claude-code', sourceLabel: 'Changelog' },
]

export const API_CHANGES: (Sourced & { date: string; title: string; text: string })[] = [
  { date: 'Apr 7', title: 'Messages API on Bedrock', text: 'Research preview at /anthropic/v1/messages, with the same request shape as the first-party API.', source: 'https://platform.claude.com/docs/en/release-notes/overview', sourceLabel: 'API release notes' },
  { date: 'May 4', title: 'Workload Identity Federation', text: 'Workloads authenticate with short-lived OIDC tokens from their own identity provider instead of long-lived API keys.', source: 'https://platform.claude.com/docs/en/release-notes/overview', sourceLabel: 'API release notes' },
  { date: 'May 11', title: 'Claude Platform on AWS', text: 'Generally available.', source: 'https://claude.com/changelog/claude-platform-on-aws', sourceLabel: 'Changelog' },
  { date: 'Jun 26', title: 'Start, Build, Scale', text: 'Sonnet and Haiku rate limits match Opus at every tier, and the usage tiers become Start, Build and Scale.', source: 'https://claude.com/changelog/api-rate-limits-raised', sourceLabel: 'Changelog' },
  { date: 'Aug 19', title: 'Files and Skills APIs GA', text: 'Both APIs leave beta.', source: 'https://claude.com/changelog/files-and-skills-apis-out-of-beta', sourceLabel: 'Changelog' },
  { date: 'Aug 20', title: 'Python SDK 1.0', text: 'httpx2 replaces httpx, Python 3.10 or later, and Text Completions plus temperature, top_p and top_k on Messages methods are removed.', source: 'https://platform.claude.com/docs/en/release-notes/overview', sourceLabel: 'API release notes' },
  { date: 'Oct 21', title: 'API version 2026-10-21', text: 'New SDK majors send it by default (Python 2.0.0, TypeScript 1.0.0, Go 2.0.0, Java 3.0.0 and others) and move from MIT to Apache 2.0.', source: 'https://platform.claude.com/docs/en/api/migration-2026-10-21', sourceLabel: 'Migration guide' },
  { date: 'Oct 22', title: 'Claude Models on Google Cloud', text: 'Generally available.', source: 'https://claude.com/changelog/claude-models-on-google-cloud', sourceLabel: 'Changelog' },
  { date: 'Nov 10', title: 'Ramp limits', text: 'After a sharp traffic jump, a request can return 429 with ramp_limit_exceeded even under the rate limits.', source: 'https://claude.com/changelog/claude-api-adds-ramp-limits', sourceLabel: 'Changelog' },
  { date: 'Dec 1', title: 'Managed Agents on Bedrock', text: 'In beta.', source: 'https://claude.com/changelog/claude-managed-agents-on-amazon-bedrock', sourceLabel: 'Changelog' },
  { date: 'Dec 16', title: 'Rust SDK', text: 'In public beta. OpenTelemetry export for the Claude Platform leaves beta the same day.', source: 'https://platform.claude.com/docs/en/release-notes/overview', sourceLabel: 'API release notes' },
  { date: 'Dec 21', title: '5.6 breaks some 5.5 code', text: 'Code that edits a conversation\'s system prompt, tools or earlier messages can break. Sonnet 5.6 always thinks, and schema_enforcement_failed is a new stop reason.', source: 'https://platform.claude.com/docs/en/release-notes/overview', sourceLabel: 'API release notes' },
]

export const PLANS: (Sourced & { date: string; text: string })[] = [
  { date: 'May 6', text: 'Five-hour Claude Code limits doubled for Pro, Max, Team and seat-based Enterprise.', source: 'https://www.anthropic.com/news/higher-limits-spacex', sourceLabel: 'Anthropic' },
  { date: 'May 13 to Sep 13', text: 'Weekly Claude Code limits 50% higher during a promotion on Pro, Max, Team and legacy seat-based Enterprise.', source: 'https://support.claude.com/en/articles/15910845-claude-code-may-august-2026-weekly-limits-promotion', sourceLabel: 'Support' },
  { date: 'Sep 14', text: 'Weekly limits settle 25% above their pre-promotion level on Pro, Max, Ultra, Team and seat-based Enterprise.', source: 'https://support.claude.com/en/articles/15910845-claude-code-may-august-2026-weekly-limits-promotion', sourceLabel: 'Support' },
  { date: 'Oct 30', text: 'Max 20x renamed Ultra, with no price change.', source: 'https://claude.com/changelog/ultra-plan', sourceLabel: 'Changelog' },
]

export interface Incident extends Sourced {
  date: string
  title: string
  text: string
}

export const INCIDENTS: Incident[] = [
  { date: 'Mar 31', title: 'Source map leak', text: 'Claude Code 2.1.88, published to npm on March 30 at 22:36 UTC, shipped a 60 MB cli.js.map holding its source, about 1,900 files. Line counts differ by outlet: about 500,000 or 512,000.', source: 'https://www.bleepingcomputer.com/news/artificial-intelligence/claude-code-source-code-accidentally-leaked-in-npm-package/', sourceLabel: 'BleepingComputer' },
  { date: 'Jul 21', title: 'FakeGit', text: 'About 7,600 malicious GitHub repositories, more than 800 posing as AI skills or MCP servers, delivering SmartLoader.', source: 'https://www.helpnetsecurity.com/2026/07/21/github-repos-malware-campaign-fakegit-ai-agents/', sourceLabel: 'Help Net Security' },
  { date: 'Oct 29', title: 'Tampered extension', text: 'A tampered anthropic.claude-code (2.1.312 and 2.1.313) was served in the Cursor extension marketplace for hours, with a persistent reverse SSH backdoor.', source: 'https://www.microsoft.com/en-us/security/blog/2026/10/30/inside-malicious-claude-code-branded-cursor-extension-persistent-ssh-backdoor/', sourceLabel: 'Microsoft Security' },
  { date: 'Nov 1', title: '"Yes Mode"', text: 'A researcher reports an AGENTS.md prompt injection that nullifies the auto mode classifier, still effective on v2.1.316. No CVE cited; fix status not found.', source: 'https://matanbt.github.io/post/yesmode2026/', sourceLabel: 'Researcher write-up' },
]

export const ADVISORIES = {
  source: 'https://github.com/anthropics/claude-code/security/advisories',
  total: 23,
  bySeverity: [{ label: 'high', count: 17 }, { label: 'medium', count: 4 }, { label: 'low', count: 2 }],
  desktop: 4,
  rows: [
    { date: 'Feb 6', id: 'CVE-2026-25725', issue: 'Sandbox escape through configuration injection in settings.json', fixed: '2.1.2' },
    { date: 'Mar 18', id: 'CVE-2026-33068', issue: 'Trust dialog bypass through a repository-controlled settings file', fixed: '2.1.53' },
    { date: 'Apr 20', id: 'CVE-2026-39861', issue: 'Sandbox escape through symlink following', fixed: '2.1.64' },
    { date: 'Apr 24', id: 'CVE-2026-40068', issue: 'Trust dialog bypass through git worktree spoofing', fixed: '2.1.84' },
    { date: 'Jun 25', id: 'CVE-2026-55607', issue: 'Sandbox escape through git worktree path confusion', fixed: '2.1.163' },
    { date: 'Oct 5', id: 'CVE-2026-103435', issue: 'File write through symlink following at write time', fixed: '2.1.129' },
    { date: 'Oct 9', id: 'CVE-2026-86063', issue: 'Plugin commit SHA pin bypass', fixed: '2.1.179' },
    { date: 'Oct 26', id: 'CVE-2026-88968', issue: 'TOCTOU race in the Edit tool, writing outside the workspace', fixed: '2.1.251' },
  ],
}

export const POLICY: (Sourced & { date: string; title: string; text: string })[] = [
  { date: 'Jun 12', title: 'Fable 5 suspended', text: 'A US export control directive forced Anthropic to disable Fable 5 and Mythos 5 for all customers. Fable 5 returned on July 1.', source: 'https://www.anthropic.com/news/fable-mythos-access', sourceLabel: 'Anthropic' },
  { date: 'Oct 6', title: 'Cyber Verification tiers', text: 'Three tiers: Defense, Red Team and Specialized Access, which absorbs Project Glasswing. Generally available models block most cyber work. Enrollment requires data retention, unless the organization already has it waived on Fable or Mythos.', source: 'https://www.anthropic.com/news/cyber-verification-program', sourceLabel: 'Anthropic' },
  { date: 'Nov 9', title: 'Fable retention', text: 'Eligible customers keep zero data retention on Fable 5.2 and Mythos 5.2 until they implement Frontier Safeguards. Others have 30-day retention for safety monitoring.', source: 'https://www.anthropic.com/claude-fable-and-mythos-5-2', sourceLabel: 'Anthropic' },
  { date: 'Nov 23', title: 'Frontier Safeguards beta', text: 'Misuse detection compatible with zero data retention, on storage the customer provides.', source: 'https://claude.com/changelog/enterprise-frontier-safeguards-is-now-available-in-beta', sourceLabel: 'Changelog' },
  { date: 'Dec 8', title: 'Cryptanalysis rule', text: 'The Usage Policy prohibits developing novel or improved methods to break widely used cryptography.', source: 'https://claude.com/changelog/cyber-safeguards-cryptanalysis', sourceLabel: 'Changelog' },
  { date: 'Dec 15', title: 'Defense Access MFA', text: 'Announced: Cyber Verification Defense Access requires phishing-resistant MFA and no longer allows static or long-lived API keys.', source: 'https://support.claude.com/en/articles/14604842-cyber-verification-program', sourceLabel: 'Support' },
  { date: 'Dec 21', title: 'Opus 5.6 retention', text: 'Opus 5.6 requires 30-day data retention unless the organization is eligible for zero data retention. No change for Free, Pro, Max and Ultra plans, Claude Code included.', source: 'https://claude.com/changelog/claude-opus-5-6-data-retention', sourceLabel: 'Changelog' },
]

export const RESEARCH: (Sourced & { date: string; figure: string; text: string })[] = [
  { date: 'Feb 5', figure: '16 agents', text: 'built a 100,000-line Rust C compiler that builds Linux 6.9, over nearly 2,000 sessions and just under $20,000.', source: 'https://www.anthropic.com/research/building-c-compiler', sourceLabel: 'Anthropic' },
  { date: 'Feb 5', figure: '6 points', text: 'gap on Terminal-Bench 2.0 between the most and least resourced setups (p < 0.01).', source: 'https://www.anthropic.com/research/infrastructure-noise', sourceLabel: 'Anthropic' },
  { date: 'Feb 18', figure: '45+ min', text: '99.9th percentile Claude Code turn in January 2026, up from under 25 minutes in October 2025.', source: 'https://www.anthropic.com/research/measuring-agent-autonomy', sourceLabel: 'Anthropic' },
  { date: 'Oct 13', figure: '30,000/day', text: 'code changes merged at Anthropic by September, up from about 2,500 a day in May.', source: 'https://www.anthropic.com/research/redesigning-source-control', sourceLabel: 'Anthropic' },
  { date: 'Dec 7', figure: '+14%', text: 'more empirical projects started by 400 social scientists given Claude Code, with no more papers submitted after six months.', source: 'https://www.anthropic.com/research/social-science-rct', sourceLabel: 'Anthropic' },
]

export interface EcosystemProject {
  name: string
  repo: string
  what: string
  stars: number
  created: string
  usage?: { value: number; kind: 'npm' | 'Homebrew' | 'plugin installs' }
}

/** Stars read through the GitHub API on 2026-12-10, rounded to thousands. npm downloads cover 2026-11-09 to 2026-12-08. */
export const ECOSYSTEM: EcosystemProject[] = [
  { name: 'Superpowers', repo: 'obra/superpowers', what: 'Skills framework and methodology, "Anthropic verified" plugin', stars: 336, created: 'Oct 2025', usage: { value: 1009371, kind: 'plugin installs' } },
  { name: 'ECC', repo: 'affaan-m/ECC', what: 'Harness of skills, memory and security rules', stars: 321, created: 'Jan 2026', usage: { value: 68935, kind: 'npm' } },
  { name: 'Orca', repo: 'stablyai/orca', what: 'Runs a fleet of coding agents', stars: 172, created: 'Mar 2026' },
  { name: 'cc-switch', repo: 'farion1231/cc-switch', what: 'Desktop provider and settings switcher', stars: 160, created: 'Aug 2025' },
  { name: 'Graphify', repo: 'Graphify-Labs/graphify', what: 'Codebase as a queryable knowledge graph', stars: 159, created: 'Apr 2026' },
  { name: 'gstack', repo: 'garrytan/gstack', what: 'Review, QA and a destructive-command guard', stars: 143, created: 'Mar 2026' },
  { name: 'Caveman', repo: 'JuliusBrussee/caveman', what: 'Shorter answers and smaller tool output', stars: 126, created: 'Apr 2026', usage: { value: 87842, kind: 'npm' } },
  { name: 'claude-mem', repo: 'thedotmack/claude-mem', what: 'Persistent context across sessions', stars: 122, created: 'Aug 2025', usage: { value: 699659, kind: 'npm' } },
  { name: 'Paperclip', repo: 'paperclipai/paperclip', what: 'Manages teams of agents', stars: 121, created: 'Mar 2026', usage: { value: 281754, kind: 'npm' } },
  { name: 'OmniRoute', repo: 'cheaper-inference/OmniRoute', what: 'One endpoint across many providers', stars: 93, created: 'Feb 2026', usage: { value: 299501, kind: 'npm' } },
  { name: 'RTK', repo: 'rtk-ai/rtk', what: 'Filters command output before the model reads it', stars: 89, created: 'Jan 2026', usage: { value: 26298, kind: 'Homebrew' } },
  { name: 'ruflo', repo: 'ruvnet/ruflo', what: 'Multi-agent swarm orchestration (formerly claude-flow)', stars: 84, created: 'Jun 2025', usage: { value: 286411, kind: 'npm' } },
  { name: 'Headroom', repo: 'headroomlabs-ai/headroom', what: 'Compresses tool outputs and logs', stars: 82, created: 'Jan 2026', usage: { value: 128241, kind: 'npm' } },
  { name: 'CodeGraph', repo: 'colbymchenry/codegraph', what: 'Pre-indexed code graph', stars: 80, created: 'Jan 2026', usage: { value: 840905, kind: 'npm' } },
  { name: 'claude-code-router', repo: 'musistudio/claude-code-router', what: 'Routes agent requests across models', stars: 39, created: 'Feb 2025', usage: { value: 181945, kind: 'npm' } },
  { name: 'ccusage', repo: 'ccusage/ccusage', what: 'Token and cost reports from local logs', stars: 20, created: 'May 2025', usage: { value: 1032127, kind: 'npm' } },
]
export const CLAUDE_CODE_NPM_MONTH = 68988487

export const COMMUNITY_FIRST: { idea: string; community: string; native: string }[] = [
  { idea: 'Parallel agents in worktrees', community: 'Claude Squad, March 2025', native: '--worktree and isolation: "worktree", 2.1.49 (Feb 19)' },
  { idea: 'Memory across sessions', community: 'claude-mem, August 2025', native: 'Auto-memory with /memory, 2.1.59 (Feb 25)' },
  { idea: 'Cost reports by model', community: 'ccusage, May 2025', native: 'Per-model breakdown in /cost, 2.1.92 (Apr 4)' },
  { idea: 'Curated plugin collections', community: 'Superpowers and awesome-claude-code, 2025', native: 'Claude Marketplace, 2,000+ connectors and plugins (Sep 23)' },
  { idea: 'Less tool output in context', community: 'RTK and Headroom, January 2026', native: 'Code Mode, 2.1.323 (Nov 12), a different mechanism' },
  { idea: 'Terse answers', community: 'Caveman, April 2026', native: 'Not shipped' },
]

export const ECOSYSTEM_ADVISORIES: { name: string; text: string; source: string }[] = [
  { name: 'ruflo', text: '13, two critical', source: 'https://github.com/ruvnet/ruflo/security/advisories' },
  { name: 'Paperclip', text: '12, five critical', source: 'https://github.com/paperclipai/paperclip/security/advisories' },
  { name: 'RTK', text: '3', source: 'https://github.com/rtk-ai/rtk/security/advisories' },
  { name: 'Headroom', text: '2', source: 'https://github.com/headroomlabs-ai/headroom/security/advisories' },
  { name: 'Graphify', text: '2, both high', source: 'https://github.com/Graphify-Labs/graphify/security/advisories' },
  { name: 'OmniRoute', text: '1, critical', source: 'https://github.com/cheaper-inference/OmniRoute/security/advisories' },
]

export const CHECKLIST: { check: string; why: string }[] = [
  { check: 'What /model and /status report', why: 'The default Opus changed three times in 2026: Opus 5 (v2.1.219), Opus 5.5 (v2.1.280), then Opus 5.6 (v2.1.354). Enterprise stays on Opus 5.5 for now.' },
  { check: 'Data retention with the default Opus', why: 'Since v2.1.354 the default Opus requires data retention unless your organization is confirmed for zero data retention with it. ANTHROPIC_DEFAULT_OPUS_MODEL keeps Opus 5.5.' },
  { check: 'Pinned model IDs in scripts, CI and agents', why: 'Eight models retired on Anthropic-operated platforms in 2026. Opus 4.5 retires January 22, 2027.' },
  { check: 'Permission mode in shared settings', why: 'Interactive sessions start in auto mode when no mode is set, and "default" is now called Manual.' },
  { check: 'Settings for unattended runs', why: 'blockWritesOutsideWorkingDirectories keeps file tools in the project; denyInsteadOfPrompting turns an unanswered prompt into a denial. Neither limits shell commands.' },
  { check: 'CLAUDE.md or only AGENTS.md', why: 'Claude Code falls back to AGENTS.md, so an AGENTS.md in a cloned repository can become instructions.' },
  { check: 'Sandbox access to logins after 2.1.341', why: 'Sandboxed commands no longer read saved SSH and cloud logins by default. Claude Desktop pauses this for now. Since 2.1.349, project-only shell aliases and functions no longer load in the sandbox.' },
  { check: 'Strict rules in MEMORY.md', why: 'Since v2.1.348, auto memory is no longer presented to Claude as instructions to follow exactly. Strict rules belong in CLAUDE.md.' },
  { check: 'Claude Code version on every machine', why: '23 security advisories were published in 2026, sometimes months after the fix shipped.' },
]

export const SIGNALS: (Sourced & { text: string })[] = [
  { text: 'Anthropic\'s CEO wrote in November that the company paused the general release of new frontier models until its misuse classifiers improve, and delayed pretraining of its next model by at least six weeks, from November to January. The essay names no model.', source: 'https://darioamodei.com/post/we-must-pace-the-frontier-part-2', sourceLabel: 'Essay' },
  { text: 'From January 5, 2027, the experimental advisor turns off in Claude Code on Anthropic\'s own API and apps, except Claude Enterprise in AWS Marketplace. Turned back on, its calls count toward usage limits or are billed.', source: 'https://claude.com/changelog/claude-code-advisor-turns-off-by-default', sourceLabel: 'Changelog' },
  { text: 'From January 5, 2027, paid subscriptions behind a proxy or custom certificate authority send some requests under /v1/messages/. Proxy rules should match the /v1/messages prefix.', source: RELEASES, sourceLabel: 'Release history' },
  { text: 'On January 21, 2027, skills from MCP servers turn on by default for eligible Team and Enterprise members unless an admin changes two settings first.', source: 'https://claude.com/changelog/skills-from-mcp-servers-are-generally-available', sourceLabel: 'Changelog' },
  { text: 'Claude Opus 4.5 retires on January 22, 2027. Move any pinned claude-opus-4-5 reference before then.', source: RETIREMENTS_SOURCE, sourceLabel: 'Deprecations' },
  { text: 'From February 16, 2027, auto mode requires server-side safety checks and needs Claude Code 2.1.345 or later. Scripts, CI and self-hosted runners need updating too.', source: 'https://claude.com/changelog/auto-mode-changes-february-16', sourceLabel: 'Changelog' },
]
