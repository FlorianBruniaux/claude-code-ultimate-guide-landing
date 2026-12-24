import { LATEST_CLAUDE_CODE_RELEASE_DATE } from './seo-editorial-contract.mjs'

export interface Release {
  version: string
  date: string
  highlights: string[]
  breaking?: string[]
  latest?: boolean
  initiallyVisible?: boolean
  featured?: boolean
  featuredLabel?: string
}

export interface BreakingChange {
  badge: string
  description: string
}

export const releases: Release[] = [
  {
    version: 'v2.1.358',
    date: LATEST_CLAUDE_CODE_RELEASE_DATE,
    highlights: [
      "Windows: auto mode checks an rm in Git Bash whose target isn't written out, such as cd out && rm -rf *, instead of asking or refusing",
    ],
    latest: true,
    initiallyVisible: true,
  },
  {
    version: 'v2.1.357',
    date: "Dec 23, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: true,
  },
  {
    version: 'v2.1.356',
    date: "Dec 22, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: true,
  },
  {
    version: 'v2.1.355',
    date: "Dec 22, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: true,
  },
  {
    version: 'v2.1.354',
    date: "Dec 21, 2026",
    highlights: [
      "⭐ Claude Opus 5.6 (claude-opus-5-6, $4/$20 per Mtok) and Sonnet 5.6 (claude-sonnet-5-6, $2/$10 per Mtok) become the default Opus and Sonnet on most plans and providers, both with 1M context; effort starts at medium on both",
      "Local files can go to connectors that support it and files they offer are saved in connector-downloads; Shift+Up/Down sets effort, sandbox.filesystem.ask prompts before sandboxed commands open listed paths, and a warning shows when MEMORY.md passes its 200-line or 25KB load limit",
      "/goal takes up to 8,000 characters, subagents resumed after a usage limit are told that files may have changed, and Code Review gains monthly spend limits per repository",
      "Fixed /usage Stats counting tokens two to three times too high, claude -p exiting before background subagents reported back, and /code-review --base <branch> reviewing that branch instead of your changes (regression in 2.1.349)",
    ],
    breaking: [
      "Saved Opus 5.5 and Sonnet 5.5 picks move to 5.6 (model IDs in settings stay; on Enterprise, once an admin turns 5.6 on), and effort levels or auto-compact windows saved for 5.5 don't carry over. The default Opus requires data retention unless your organization is confirmed for zero data retention with it. sonnet and opusplan become Sonnet 5.6 in most Bedrock regions and on Claude Platform on AWS, which turns the to-do list off (CLAUDE_CODE_ENABLE_TODO_TOOLS=1 keeps it), and Sonnet 5.6 gives an error when CLAUDE_CODE_EXTRA_BODY sets thinking to disabled or between_tools. Without 5.6 quota on Google Cloud's Agent Platform or Bedrock, requests fail or hang: set ANTHROPIC_DEFAULT_OPUS_MODEL and ANTHROPIC_DEFAULT_SONNET_MODEL. Plugins installed from npm need npm 7 or later.",
    ],
    initiallyVisible: true,
  },
  {
    version: 'v2.1.353',
    date: "Dec 18, 2026",
    highlights: [
      "⭐ Skills from MCP servers are generally available; claude -p --output-format json adds earlier_results, and ctrl+x d denies a blocked site or command and moves to the next prompt",
      "Auto mode shows Claude the block rules from your settings (permissions.deny, autoMode.soft_deny, autoMode.hard_deny) on every provider, and the folder trust dialog shows only the folder, one warning and a docs link",
      "Retirement warnings for Claude Opus 4.1 (retiring on Bedrock on January 8, 2027); self-hosted runners gain Claude Tag configurations and --hide-token-from-sandbox",
      "Fixed find with both -prune and -delete deleting files in the pruned folder (such commands are now refused), /rewind overwriting files that only the previous conversation edited, and an invalid managed sandbox value blocking all sites on macOS (regression in 2.1.352)",
    ],
    breaking: [
      "With ANTHROPIC_AUTH_TOKEN and a custom ANTHROPIC_BASE_URL, only ANTHROPIC_API_KEY, apiKeyHelper or a custom header sets x-api-key; set one if your proxy answers 401. disableAllHooks, disableSkillShellExecution and \"skipWebFetchPreflight\": false in user settings win over a project's .claude/settings.json, not over settings.local.json. mcp_tool hooks block their action in some cases when their server's connection is lost (\"onFailure\": \"continue\" lets it go ahead). claude plugin disable --all leaves default-on built-in plugins alone. From January 6, 2027, native installs stay on their version when a release channel moves back before 2.1.353. Self-hosted runner git reads without workspace trust fail on a split index and refuse to search submodules.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.352',
    date: "Dec 17, 2026",
    highlights: [
      "⭐ /code-review --stack reviews a branch and those it is stacked on in one run, with findings grouped by branch; settings accept deny and ask rules on one MCP tool parameter, such as mcp__github__create_pull_request(repo:acme*)",
      "pluginRedirects managed setting moves users to a vetted plugin copy, sandbox.network.allowLocalPorts opens specific localhost ports on macOS, OTEL_LOG_TOOL_NAMES logs MCP, skill and plugin names, and /diff gains per-repository tabs",
      "Fixed headless, SDK and cloud sessions losing their earlier conversation on resume, workflow agents starting over after a usage limit reset, and removing a worktree deleting the files of a disk mounted inside it (Linux and WSL)",
    ],
    breaking: [
      "Auto mode blocks a flagged recursive delete even when an ask rule covers it. Commands over a minute old move to the background when a subagent has a message on Bedrock, Vertex and Foundry or with telemetry off, and PostToolUse hooks then see an empty success. Pro, Max and Ultra sessions with custom certificate or TLS settings send some requests to paths under /v1/messages/, as all paid subscriptions behind a proxy or custom CA will from January 5, 2027: proxy rules should match the /v1/messages prefix. Fullscreen scroll acceleration is off by default in Terminal.app, Ghostty and Rex. The experimental CLAUDE_CODE_ENABLE_XAA MCP sign-in is removed. Self-hosted runner log text and EnterWorktree rules change.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.351',
    date: "Dec 16, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.350',
    date: "Dec 16, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.349',
    date: "Dec 16, 2026",
    highlights: [
      "Subscribing to events from MCP servers (opt-in beta on Pro, Max and Ultra), a built-in Claude Platform plugin that searches the Claude API docs as you build, and CLAUDE_CODE_WEB_SEARCH_MODEL to choose the web search model",
      "The default limit on subagents running at once rises from 20 to 64 (32 with 4 GB of memory or less), and commands with a long sleep run and move to the background at their timeout on every provider",
      "Fixed a resumed session running a command or edit again after a crash mid-reply, Claude Code turning written unicode escapes such as \\u00e9 into characters, and OpenTelemetry cost_usd including earlier tries (each try now has its own event)",
    ],
    breaking: [
      "The sandbox's network prompt fails a command to an unallowed site at once and asks after the turn (Ctrl+X O allows it for the session, Ctrl+X Y always). Sandboxed sessions on macOS and Linux run shell startup files in an empty folder, so project-only aliases and functions don't load, and allowRead and allowWrite paths ending in a space match only that exact name. Claude's git status, diff and log ask first, outside auto mode, where you trust only a folder inside the repository. Interactive sessions stop loading uninstalled plugins from a project's enabledPlugins once its extraKnownMarketplaces are set up. /design-login, /design consent and /design revoke are removed now that standalone Claude Design has closed.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.348',
    date: "Dec 15, 2026",
    highlights: [
      "UserPromptSubmit hooks receive attachments (images and documents, with a file path for each image), Shift+Left and Ctrl+] select text and open links in fullscreen, and CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP lets claude -p restore a damaged ~/.claude.json",
      "Auto memory's MEMORY.md is no longer presented to Claude as instructions it must follow exactly (put strict rules in CLAUDE.md), and /code-review below max effort on Opus 5.5 and Fable hides minor findings (--include-nits, --include-pre-existing)",
      "Fixed Claude restarting background work you had stopped after a restart, plugin marketplace updates deleting unpushed changes in the marketplace folder, and Claude Code signing you out of the GitHub CLI (gh 2.103+)",
    ],
    breaking: [
      "VS Code and claude -p stop before a Claude plan's chat continues on a Console API key (/fork, --fork-session or --allow-account-switch goes on). OpenTelemetry cost, token and request data name third-party plugins and their skills (OTEL_LOG_TOOL_DETAILS=0 keeps them out). Signing out in a container that mounts .credentials.json also signs out the host. In claude -p and piped runs, ! shell lines in skills and commands that use piped arguments beyond one plain word are left for Claude to run. Self-hosted runner git reads without workspace trust skip most clone filters and change what a git wrapper must allow.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.347',
    date: "Dec 14, 2026",
    highlights: [
      "⭐ /eval-builder (beta on paid plans) tests /code-review on your past pull requests, and a prompt allows an action that auto mode blocked (ctrl+x y always, ctrl+x o once)",
      "A check on macOS, Linux and WSL refuses to rm your home folder, the whole disk or a top-level system folder, even in a script; company sign-in through device management with inferenceIdpOidc and ANTHROPIC_BASE_URL",
      "Skills from MCP servers (beta) on Bedrock, Vertex and Foundry once an admin sets disableDirectMcpSkills to false, and MCP tasks in forks and subagents",
      "Fixed Claude told to carry on and ask nothing after /compact, auto mode ignoring what you say when it decides what to allow, and subagents unable to write .md files whose names start with report, summary, findings or analysis",
    ],
    breaking: [
      "When CLAUDE_CONFIG_DIR is set, ~/.claude instructions stop loading (add @~/.claude/CLAUDE.md to its CLAUDE.md and link its rules). TLS refuses trusted certificates not marked as a certificate authority or limited to another use. Bash allow rules such as Bash(rm *) no longer cover commands that xargs runs. Agent SDK apps and Claude Code GitHub Actions need permission or a Bash allow rule for read-only commands with shell syntax. $N in skills and commands is one digit ($ARGUMENTS[10] for later ones). Bedrock, Google Cloud and Claude apps gateway requests carry one more beta header (CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1 drops them all), and the first-response wait on gateways and cloud providers ends at 5 minutes.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.346',
    date: "Dec 11, 2026",
    highlights: [
      "sandbox.allowNewRepositories lets sandboxed commands on macOS clone or create git repositories inside the project, and OTEL_LOG_SYSTEM_PROMPTS puts custom and appended system prompts on trace spans",
      "OpenTelemetry spans gain error.type, request settings and tool names, failed turns get the error status, and claude mcp get hides secret header and environment values",
      "Fixed deleting a background session also deleting a worktree that another session uses, Grep missing matches at line ends in CRLF files, and commands with a timeout over 10 minutes stopped early in claude -p",
    ],
    breaking: [
      "claude -p with text or JSON output exits 1 when a skill or custom command can't build its prompt. Results of background MCP tools over 50,000 characters are saved to a file. The macOS and Linux sandbox keeps Claude Code's own program read-only: run npm ci or update outside the sandbox when the project installs Claude Code or the Agent SDK. On Linux, the sandbox starts the system's bwrap and socat even if others come first on PATH. Failed turns now carry the OpenTelemetry error status, so check dashboards and alerts that count it.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.345',
    date: "Dec 10, 2026",
    highlights: [
      "⭐ Press p in /workflows to resume a workflow that failed or that you stopped (finished agents don't run again), and Shift-click selects text in fullscreen mode",
      "/login offers Workforce Identity (Vertex AI) and Microsoft Entra ID (Foundry) sign-in to Enterprise Admin Console organizations; new managed settings permissions.webFetchAllowRulesSkipAsk and sandbox.allowManagedExcludedCommandsOnly",
      "Hooks receive model and context_window.context_window_size, /release-notes becomes /changelog, and messages that safeguards flag as cryptanalysis switch Fable 5.2 to Fable 5.1 and Opus 5.5 to Opus 5",
      "Fixed npm install on Node.js 18 and 20 installing 2.1.197, conversations stuck on \"Prompt is too long\" when MCP tools are too large for one request, and background hooks failing silently",
    ],
    breaking: [
      "Auto mode ignores approvals from hooks of skills, commands and agents, and checks sandboxed Bash commands like any other: sandbox.autoAllowBashIfSandboxed no longer approves them. After Claude asks you a question, the other actions planned in the same reply no longer run. Managed sandbox settings holding an invalid value are no longer ignored and can restrict commands or stop startup (since 2.1.283). claude login and claude logout point to claude auth login and claude auth logout. Self-hosted runners get several breaking changes, including what Claude Code passes to git and who can edit --base-dir.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.341',
    date: "Dec 9, 2026",
    highlights: [
      "customHeadersHelper setting runs a command that adds HTTP headers to model requests, for gateways that need a short-lived token",
      "/compact, auto-compact and /rewind write the summary directly, without a draft first; finished agents stay ready in the agents view for up to 4 hours",
      "Fixed sessions starting in auto mode when \"defaultMode\": \"default\" is set at the top level, memory growing by a gigabyte or more on repeated large-file edits, and Vertex requests refused since 2.1.340",
    ],
    breaking: [
      "Sandboxed commands no longer read saved SSH, cloud and similar logins by default: allow one with sandbox.filesystem.allowRead, or all with sandbox.credentials.preset set to \"none\". Demo mode (IS_DEMO) and background sessions ask for folder trust. claude -p stops before continuing another account's or API key's session (rolling out; --allow-account-switch lets it continue). Dialog key hints are lower case, such as enter to confirm. MDM and managed-settings.json rules are no longer ignored when server settings hold nothing valid. On Windows, Bash refuses most commands whose backslashes a PreToolUse hook doubled.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.340',
    date: "Dec 8, 2026",
    highlights: [
      "lockedEffortLevel managed setting lets admins lock the effort level, and /login offers Google sign-in to Vertex AI organizations managed in the Enterprise Admin Console",
      "Computer use on macOS 15 or later works in the background (\"How Claude uses the apps you allow\" in /config switches back)",
      "Fixed messages missing from a conversation resumed after a kill, hangs when git doesn't respond, and auto mode refusing many actions a hook had changed",
    ],
    breaking: [
      "Accept edits mode asks before every mv; headless, background and scheduled runs in that mode need an allow rule such as Bash(mv *). Project and plugin skills, commands and agents whose frontmatter is over 64 KB no longer load. Auto mode blocks flagged MCP browser and simulator actions even when a rule allows them. Windows Bash commands treat backslashes as Git Bash does. A Team or Enterprise session usually stops when its login expires. Self-hosted runner sessions use the cloud provider and sign-in command in managed-settings.json.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.339',
    date: "Dec 7, 2026",
    highlights: [
      "⭐ The terminal asks before a conversation continues on a different account or organization (exit, change login or continue in a copy), with a \"don't ask again\" choice and CLAUDE_CODE_DISABLE_ACCOUNT_DIALOG=1 to turn the dialog off",
      "Haiku 5.5 in /model on Bedrock, Vertex and Foundry, and Remote Control, /background and /fork in Code Mode",
      "Warnings that auto mode's built-in safety check is ending for direct and gateway sessions, including what changes for hooks that edit tool input",
      "Fixed worktrees removed despite fresh work, Edit rewriting line endings in mixed CRLF and LF files, and the first message after a pause or resume being sent and counted twice",
    ],
    breaking: [
      "Binaries are compiled ahead of time: they ignore BUN_INSPECT and most BUN_OPTIONS flags and need a stack limit of at least 540 KB on Linux and macOS; on Linux they may not start with vm.overcommit_memory=2 or some ulimit -d values under 7 GB. Remote Control asks before turning on by default, and getting it back where it is now off means removing disableRemoteControl: true. Numeric env vars read 64k as 64000 and ignore durations such as 60s. Permission prompts wait while you have an unsent message. Self-hosted runners get several breaking config changes.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.337',
    date: "Dec 4, 2026",
    highlights: [
      "/plugin install accepts a git address (git@, https:// or owner/repo) and makes the plugin usable right away",
      "\"Run in background\" for a running skill in Desktop, cloud and Remote Control sessions (background: false in frontmatter keeps it in the conversation)",
      "Most warnings, errors and notices in the conversation start with a ∷ mark",
      "Fixed --allowedTools and --tools launches stopping on old tool names or a bare * (regression in 2.1.333), and /code-review skipping some REVIEW.md rules",
    ],
    breaking: [
      "claude -p and SDK runs end with is_error: true and exit 1 when auto mode could not check an action (CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1 opts out). ← and /background refuse a session that uses CLAUDE_CODE_OAUTH_TOKEN from the shell when the saved login belongs to another organization.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.336',
    date: "Dec 3, 2026",
    highlights: [
      "Enterprise Admin Console organizations can apply hooks and a status line, set base URLs for Bedrock, Mantle, Agent Platform and Foundry, and sign in to a Bedrock proxy through their identity provider",
      "New allowedAdminConsoleOrgUUIDs managed setting and BASH_DEFAULT_BACKGROUND_TIMEOUT_MS for background shell commands in SDK and cloud sessions",
      "Glob searches only the folder a pattern names, and WebFetch gives up after 30 seconds without data (CLAUDE_CODE_WEBFETCH_SILENCE_MS)",
      "Fixed a freeze on edits that change thousands of lines, and worktree exits hanging up to 10 minutes on slow git",
    ],
    breaking: [
      "Status line used_percentage and remaining_percentage count against the auto-compact window, like /context (use total_input_tokens / context_window_size for the full window). Managed hooks, managed MCP servers and credential helpers no longer get an ANTHROPIC_BASE_URL set by an Enterprise Admin Console organization.",
    ],
  },
  {
    version: 'v2.1.335',
    date: "Dec 2, 2026",
    highlights: [
      "⭐ claude mcp add --web adds a remote MCP server as a claude.ai connector, and a new Interrupt hook event says who stopped a turn",
      "In fullscreen, clicking a file path shows the file beside the chat; Tab completes arguments of /model, /effort, /mcp and others",
      "/claude-api harness-audit finds agent harness code written for older models, and /desktop arrives on Linux",
      "Fixed ~/.claude.json being reset to defaults after a drive I/O error, and /import destroying a CLAUDE.md not saved as UTF-8",
    ],
    breaking: [
      "In Enterprise Admin Console organizations, local MCP servers stop when \"Allow local MCP servers\" is off unless an admin's allowlist names them. ssh.bitbucket.org is treated as Bitbucket Cloud: update self-hosted runners whose --git-ssh-rewrite lists only those hosts before users' CLIs update. Computer use approvals end after 2 hours without use and always 24 hours after approval.",
    ],
  },
  {
    version: 'v2.1.334',
    date: "Dec 1, 2026",
    highlights: [
      "/code-review also follows REVIEW.md files in folders above a committed change",
      "Search box in /model past 25 models, and an Auto-compact window row in /config",
      "Fixed requests failing on models that refuse thinking turned off, sessions stuck behind gateways that rewrite API errors, and Code Mode subagents stalling again in 2.1.333",
    ],
    breaking: [
      "Auto-compact's per-model auto setting moves to near 400K on most current 1M models, -p and SDK runs included (rolling out; see /autocompact). Grep applies fewer ignore files in some sessions. Managed PostToolUse hooks whose rewrite a tool can't use make Claude get an error.",
    ],
  },
  {
    version: 'v2.1.333',
    date: "Nov 30, 2026",
    highlights: [
      "⭐ Local /code-review follows the root REVIEW.md on the repository's default branch",
      "Claude can stop one running agent of a workflow while the others continue, and /plugin gains a Built-in tab",
      "Large set of new mod APIs: session loading, file and store compare-and-set, model streaming, HTTP streaming and new render sites",
      "Fixed many hangs, high CPU and memory growth issues, including claude -p losing the end of piped output on macOS and Linux",
    ],
    breaking: [
      "Compaction no longer re-attaches uploaded files, downloads or saved tool results. --allowedTools and --tools stop the launch on some lists given as several values. SDK sessions end background work once the host is gone and no subagent runs (CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0 opts out).",
    ],
  },
  {
    version: 'v2.1.332',
    date: "Nov 24, 2026",
    highlights: [
      "⭐ Skills from MCP servers (beta), shown as server:skill in the / menu",
      "New PreSkillShellCommand hook event can refuse a skill or command's inline shell commands (2.1.331 and older open a dialog at start on a settings file naming it)",
      "Fixed several freezes and runaway memory cases with endless hook output, flooding MCP servers and complex permission wildcards",
      "Fixed CLAUDE.md and rules files being sent twice, in most cases, after moving into a worktree",
    ],
    breaking: [
      "The sonnet alias becomes Sonnet 5.5 on Google Cloud's Agent Platform and Microsoft Foundry (Foundry's opus becomes Opus 5.5 and its default model Sonnet 5.5, which needs a deployment or a pin); on Bedrock Mantle it means Sonnet 5; on Amazon Bedrock it stays Sonnet 4.5. Desktop Code tab OpenTelemetry service.name becomes claude-code-desktop, and computer-use is reserved as a skill name on Macs with computer use on.",
    ],
  },
  {
    version: 'v2.1.331',
    date: "Nov 23, 2026",
    highlights: [
      "Code Mode works in terminal sessions on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and Claude Platform on AWS",
      "Plugin manifests accept optionalDependencies, and claude doctor reports API connectivity",
      "Fixed MCP tool calls hanging up to 30 minutes on some malformed replies, and compaction losing part of summaries that quoted certain XML tags",
    ],
    breaking: [
      "Announced: on or after November 30, 2026, a future release auto-updates marketplaces in managed extraKnownMarketplaces by default (\"autoUpdate\": false opts one out). A PermissionDenied hook's retry: true now tells Claude to retry only if you asked for the call. On Windows, check registry managed settings before upgrading.",
    ],
  },
  {
    version: 'v2.1.330',
    date: "Nov 20, 2026",
    highlights: [
      "⭐ After claude auth login, organizations managed in Anthropic's Enterprise Admin Console apply their settings and their cloud provider or gateway",
      "Added easel, a built-in mod that draws charts on request and under MCP metrics results (automatic charts can be turned off in /config)",
      "Recurring scheduled tasks and /loop run up to 30 days instead of 7 while their session keeps running",
      "Fixed ExitWorktree deleting a worktree another running session was using, and restored the max_tokens automatic retry removed in 2.1.329",
    ],
    breaking: [
      "More rm commands aimed at the root, home, a top-level folder or the working folder ask for approval, and are refused where nobody can answer. deniedMcpServers name entries hide only the named claude.ai connector; deny its exact URL to block every connector at that URL.",
    ],
  },
  {
    version: 'v2.1.329',
    date: "Nov 19, 2026",
    highlights: [
      "The trust dialog says where a folder's hooks are declared, and non-interactive hosts warn when managed hooks fail to load",
      "/tasks lists scheduled tasks, /loop wakeups, the goal and forks; Code Mode can run with OpenTelemetry events and metrics enabled",
      "/code-review with no target reviews the whole branch against the default branch",
    ],
    breaking: [
      "In Code Mode, a PreToolUse hook that errors no longer refuses a script's tool call; set \"onFailure\": \"block\" on a hook that must refuse. In new signed-in sessions, most scheduled tasks saved by earlier versions need scheduling again.",
    ],
  },
  {
    version: 'v2.1.328',
    date: "Nov 18, 2026",
    highlights: [
      "⭐ Auto mode for Opus 4.6 and Sonnet 4.6 on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and the Claude apps gateway",
      "mcp_tool hooks accept \"onFailure\": \"block\", and /status and claude doctor flag an OpenTelemetry exporter with no endpoint",
      "/code-review reports only bugs and CLAUDE.md violations, labelled Important, Pre-existing or Nit; /simplify handles cleanups",
    ],
    breaking: [
      "Managed PostToolUse hooks no longer fire for calls refused before they ran, and Code Mode no longer runs UserPromptSubmit hooks on scripts' output (use PostToolUse with updatedToolOutput). A command that a PermissionRequest hook rewrites to a sandbox-excluded command runs outside the sandbox.",
    ],
  },
  {
    version: 'v2.1.327',
    date: "Nov 17, 2026",
    highlights: [
      "claude mcp add-json <name> - reads the server JSON from stdin so tokens stay off the command line",
      "/status lists broken agent, skill, command and output style files, an unavailable sandbox, ignored permission settings and hook matchers that never match",
      "Claude is told not to commit files that likely contain secrets, and Claude in Chrome refuses to upload some credential files",
    ],
    breaking: [
      "permissions.blockReadsOutsideWorkingDirectories asks about or refuses more Bash commands, path checks refuse some symbolic links, and some paths no longer count as inside a working directory. Auto mode ignores more allow rules that run any package, such as Bash(pnpm dlx *). ExitWorktree asks before removing a worktree that may hold unsaved work.",
    ],
  },
  {
    version: 'v2.1.326',
    date: "Nov 16, 2026",
    highlights: [
      "⭐ Code Mode can run alongside agent teams",
      "Startup warns about malformed tool rules, and /status reports when the provider or environment disables features",
      "Fixed missing permission-denial telemetry for managed PreToolUse hooks and tightened sandbox checks",
      "Fixed background sessions losing their configured gateway and resumed sessions losing conversation history",
    ],
    breaking: [
      "More shell and PowerShell calls can require approval or be denied, including some calls in bypass permissions mode. A hook that returns decision: block can now block in more cases.",
      "Remote Control now requires the proxy to accept CONNECT tunnels. HTTP hooks ignore configured Content-Length and Transfer-Encoding headers.",
    ],
  },
  {
    version: 'v2.1.325',
    date: "Nov 13, 2026",
    highlights: [
      "Fixed a security issue in zstd response decoding",
      "Fixed subagents using the wrong model in plan mode and compaction failures on many third-party gateways and Foundry",
      "Fixed background sessions picking up credentials from the service's shell and resumed sessions losing recent turns after an abrupt exit",
    ],
  },
  {
    version: 'v2.1.323',
    date: "Nov 12, 2026",
    highlights: [
      "⭐ Introduced experimental, opt-in Code Mode, where Claude calls tools from JavaScript",
      "Plugins can declare a Claude Code version range, and claude plugin validate now type-checks TypeScript hooks",
      "Added a 30-second progress heartbeat during long hooks in claude -p and SDK sessions, and DOCX support for artifact assets",
    ],
    breaking: [
      "Unrecognized model IDs now default to a 1M context window. Set CLAUDE_CODE_DISABLE_1M_CONTEXT=1 to keep the 200K default when a smaller third-party model needs it.",
      "Removed the v1 MCP client. MCP_SDK_GENERATION=v1 now selects v2 compatibility mode. Completing MCP sign-in through a tool requires confirmation, including in auto and bypass modes.",
      "Outside auto and bypass modes, /security-review asks before running. The Bash sandbox blocks worktree creation, moves and removal on macOS and Linux.",
    ],
  },
  {
    version: 'v2.1.322',
    date: "Nov 10, 2026",
    highlights: [
      "Added fast mode on Vertex AI in the global, us and eu regions, falling back to standard speed if Vertex refuses it",
    ],
  },
  {
    version: 'v2.1.321',
    date: "Nov 9, 2026",
    highlights: [
      "⭐ Added Claude Fable 5.2 (claude-fable-5-2), now the default Fable model, with 1M context at $8/$40 per Mtok and $0.20/Mtok cache reads",
      "Added --settings <file> to claude remote-control, applied to every session it starts (a changed file applies after restarting claude remote-control)",
      "Fixed MCP OAuth requests sending secrets such as refresh tokens to another host on a redirect, a read-only Bash command running outside the sandbox without a prompt, Bash permission checks judging a write from the wrong folder, and deny rules and protected-file prompts missing the file a cp or mv into a directory writes",
      "Fixed Edit and NotebookEdit on network paths (UNC shares, WSL folders, /net mounts) changing the wrong match, replacing a whole file on an empty old_string or overwriting a notebook's first cell; fast mode now tries standard speed on the same model first when fast serving is rate-limited or failing",
    ],
  },
  {
    version: 'v2.1.319',
    date: "Nov 6, 2026",
    highlights: [
      "⭐ Added permissions.denyInsteadOfPrompting: a tool call that would wait on a permission prompt is denied and the turn continues, in terminal sessions, subagents and teammates",
      "Added MCP tasks in the terminal: a tool call an MCP server runs as a task moves to the background and Claude gets the result when it finishes (CLAUDE_CODE_DISABLE_MCP_TASK_BACKGROUND waits instead, CLAUDE_CODE_DISABLE_MCP_TASKS=1 turns them off), plus CLAUDE_CODE_DISABLE_FEATURE_FLAGS and /claude-api latency-optimize",
      "Changed nested skill loading: with the Bash sandbox on, .claude/skills folders below the starting folder load only if you start or /cd there; which with flags outside a lookup set now asks, and an exact Bash or PowerShell ask rule is refused when a broader deny rule covers the command",
      "Added an \"Earlier in this session\" row to /tasks that lists finished subagents you can reopen and message, even after a restart",
    ],
    breaking: [
      "Auto mode with telemetry or feature flags off, including behind LLM gateways, no longer falls back to the built-in classifier: calls the server can't check are asked about or denied; set CLAUDE_CODE_AUTO_MODE_SERVER=0 to keep the built-in classifier (Bedrock, Vertex and Foundry are unchanged).",
      "Self-paced /loop ends when a turn finishes without rescheduling instead of scheduling a fallback wakeup; CLAUDE_CODE_LOOP_KEEPALIVE=1 keeps the old behavior. shortcuts_list and shortcuts_execute were removed from the built-in Claude in Chrome tools.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.318',
    date: "Nov 3, 2026",
    highlights: [
      "Added loginExpiresAt to claude auth status, credential_expires_at to claude -p JSON results, and a stderr warning in claude -p text output starting 10 days before a stored claude.ai sign-in ends",
      "Added an effort option to a mod's $.model.fork and assume_role on mantle upstreams of the Claude apps gateway",
      "Changed deniedMcpServers URL entries to also block Anthropic-provided servers and cloud-session connectors whose upstream URL matches, background subagents to move a shell command to the background after 3 minutes on all providers, and subagents to stop instead of switching models when the flagged-message switch is set to \"Ask each time\"",
      "Improved how ~/.claude.json, settings files and the stored login survive saves on shared network home directories, and unattended runs (claude -p, SDK apps) no longer rewrite ~/.claude.json when nothing changed",
    ],
    breaking: [
      "Claude Code no longer installs or updates the IDE extension when started in an IDE terminal; use /ide from an outside terminal or the editor's extensions view. The 2.1.288 fix that kept earlier thinking when resuming a conversation started on 2.1.286 or earlier was removed, so that thinking can be dropped.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.317',
    date: "Nov 2, 2026",
    highlights: [
      "Added a check that asks before a web or shell tool call sends your account email address to the network, and onFailure: \"block\" for Agent SDK hook callbacks",
      "Added anthropic.plan, anthropic.seat_type, anthropic.provider and anthropic.custom_base_url to OTel metrics, events and spans, and a cost report (GET /v1/organizations/analytics/cost) to the Claude apps gateway admin API",
      "Changed subagents and teammates on a different model from the main conversation to use that model's saved effort level or its default, and SendMessage to a running background agent to arrive earlier by moving its running command to the background",
      "Removed the Read tool's \"file unchanged since your last Read\" stub: reading an unchanged file again returns its content",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.316',
    date: "Oct 31, 2026",
    highlights: [
      "Added CLAUDE_CODE_SUBAGENT_EFFORT to set the effort level subagents run at when nothing else names one, CLAUDE_CODE_DISABLE_ULTRATHINK to turn the ultrathink keyword off, and pooled group budgets plus managed.policy_mode: layered on the Claude apps gateway",
      "Fixed --restricted sessions uploading files from outside the working directories under a Read allow rule, PowerShell hooks not blocking on exit code 2 when the command starts with a type cast, param, using or an attribute, and the Claude apps gateway not checking every model a request names against availableModels, deniedModels and models",
      "Fixed shell commands left running on macOS and Linux when Claude Code exits by itself, Bash tool scripts stopping after their first command when SHELLOPTS is exported, and sub-agents moving to the main model when a background job or message woke them",
      "Changed server-managed settings for Team and Enterprise logins to apply without an approval prompt (a stored copy that does not verify is refused), and ultrathink in VS Code to run its turn at xhigh effort as in the terminal",
    ],
    breaking: [
      "Fast mode for Opus 4.8 is deprecated as of October 30, 2026 and scheduled for removal on November 30, 2026. After removal, fast mode requests on Opus 4.8 return an error and do not fall back to standard Opus 4.8; migrate to Opus 5.5 to keep the speedup.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.314',
    date: "Oct 30, 2026",
    highlights: [
      "Added permissions.blockWritesOutsideWorkingDirectories: Write, Edit and NotebookEdit refuse paths outside the working directories in every permission mode",
      "Added idle compaction to VS Code and the Claude Desktop Code tab for 200K+ token conversations left idle, an IdP groups list on Claude apps gateway upstreams, and guardrail_trace logging on its Bedrock upstreams",
      "Fixed sandbox protections not applying to a worktree entered by claude -p --resume or --continue, Bash-matching hooks not running on Monitor tool commands, a file excluded with --setting-sources still supplying auto mode rules and permission consents, and remote-only forceRemoteSettingsRefresh lapsing once the stored copy expired",
      "Fixed \"Invalid effort level\" failures when an admin caps a model's effort (Claude Code lowers the effort and retries), claude -p exiting 0 with no output when startup failed (it now exits 1), and \"Continue automatically at usage limit\" continuing more than three times without a prompt",
    ],
    breaking: [
      "Hooks matching Bash now also run on shell commands started by the Monitor tool; they can block or ask, but not approve or rewrite those commands. Each PreCompact hook's output is cut at 10,000 characters. With CI set, claude ultrareview and claude remote-control refuse an untrusted folder at once instead of asking.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.312',
    date: "Oct 27, 2026",
    highlights: [
      "Added oidc.user_id_claim to the Claude apps gateway, to identify people by an id_token claim other than sub such as Microsoft Entra ID's oid, and click to send for queued messages in fullscreen",
      "Fixed Claude overwriting a very large CLAUDE.md, rules file or @-included file after seeing only its start (Write now asks it to read the whole file or edit in place), and per-directory and paths: skills not being found after a Bash cd deeper into a git repository",
      "Fixed managed settings and organization policy not being fetched for the rest of the session after signing in from the VS Code extension, and a command with an invalid name stopping all commands from loading",
      "Changed prompt and agent hooks to run at most 24 at a time per session plus 12 overdue, and a subagent's autoCompactWindow to lower the window set by CLAUDE_CODE_AUTO_COMPACT_WINDOW",
    ],
    breaking: [
      "Claude Code no longer sends the claude_code.safety_event OpenTelemetry event added in 2.1.307. Bedrock, Vertex, Foundry and Mantle use the shorter system prompt for model names Claude Code does not recognize, such as custom deployment names and inference profile ARNs (CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT=0 keeps the full prompt), and automatic model switches after a flagged message cover those names (CLAUDE_CODE_DISABLE_REFUSAL_FALLBACK=1 turns them off). A hook timeout under 1 second counts as 1 second.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.311',
    date: "Oct 26, 2026",
    highlights: [
      "Changed ultrathink in the interactive terminal to run its turn at xhigh effort on Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable 5.1 through Anthropic's API, and added --hold-idle-file and --max-hold-min to self-hosted-runner",
      "Fixed standard-context sessions stopping with \"Usage credits required for 1M context\" over 200K tokens (Claude Code now compacts and continues), stale MEMORY.md and CLAUDE.md content right after automatic compaction, and subagents unable to use MCP tools from servers that finish connecting after they start",
      "Fixed SubagentStop hooks running about twice a minute per running subagent instead of once when it finishes, Claude Code retrying requests the API marked not to retry (which could hold unattended retry mode indefinitely), and long startup freezes caused by a very long CLAUDE.md list item",
      "Improved timed-out shell commands to return the output so far and say the command still runs in the background, and compaction to ask once more for a summary missing from the model's reply",
    ],
    breaking: [
      "Bedrock, Mantle, Vertex and Foundry load model settings from a signed file on downloads.claude.ai (CLAUDE_CODE_MODEL_CATALOG=off turns this off). --output-format json and stream-json write DEL, C1 control and Unicode format characters inside strings as \\uXXXX escapes; parsed values are unchanged. DISABLE_COMPACT in settings files and in a mod's $.env.set can only turn compaction off. VS Code starts sessions with DISABLE_TELEMETRY set while its telemetry setting is off.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.310',
    date: "Oct 23, 2026",
    highlights: [
      "Added the Monitor tool and plugin monitors on Bedrock, Vertex and Foundry and in sessions with telemetry or nonessential traffic disabled, where long foreground sleeps are now blocked too",
      "Fixed requests failing behind gateways that reject the effort-2025-11-24 beta value or mid-conversation system messages (Claude Code retries without them), background cleanup deleting recent files such as pasted images when cleanupPeriodDays is very large, and compaction after \"Prompt is too long\" keeping too much dense text such as base64 or SVG",
      "Fixed Windows PreToolUse and PermissionRequest hooks letting a tool call through when Git Bash is missing and the hook command is only quoted strings, and file read permission prompts not showing where a symbolic link leads",
      "Improved the Linux /sandbox warning to name Ubuntu's AppArmor restriction on user namespaces when it keeps bubblewrap from starting, and added cloud sessions and Remote Control permissions to Enterprise custom roles",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.309',
    date: "Oct 22, 2026",
    highlights: [
      "Fixed sandboxed Bash commands on macOS and Linux running the shell's startup files outside the sandbox before each command, macOS denyWrite globs not applying through a symlinked folder, sandboxed commands and auto-accepted edits modifying the --mcp-config file, and Linux sandbox write denies lifting when a background command outlived the session",
      "Fixed Bash permission checks trusting a variable set by a command whose redirect can fail, not prompting for a wrapped or prefixed cd before git, and an Edit(path) deny rule not blocking a redirect to that path inside a subshell; worktree isolation now refuses some locale-prefixed and zsh arithmetic commands",
      "Fixed Claude notifying unrelated GitHub users by writing role names and placeholders as mentions, PowerShell hooks not blocking on exit code 2, a nested CLAUDE.md over the size limit causing repeated compaction (only its start now loads), and an --add-dir skill hidden by a same-named skill (now offered as <folder>:<name>)",
      "Changed sed -i to get the standard Bash prompt and run as written instead of a simulated file-edit preview, and the Desktop app and VS Code to deny a dangerous rm or rmdir in bypass permissions mode at once with a rewrite hint",
    ],
    breaking: [
      "sed -i edits are no longer restored by /rewind, like other Bash edits. claude ultrareview requires workspace trust: it asks on a terminal, else refuses; scripts pass --trust-workspace or set CLAUDE_CODE_DISABLE_ULTRAREVIEW_TRUST_CHECK=1.",
      "Commands the settings exclude from the sandbox ask before writing to its write-list paths when the sandbox is enabled but cannot run, and the unsandboxed fallback is refused there. Worktree creation and reuse no longer fetch git objects on demand, and the /claude-api skill builds Managed Agents subagent teams on multiagent_20261001 instead of coordinator.",
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Sandbox startup files',
  },
  {
    version: 'v2.1.308',
    date: "Oct 22, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.307',
    date: "Oct 21, 2026",
    highlights: [
      "Added the claude_code.safety_event OpenTelemetry event for each tool call a permission rule, auto mode, a safety check, a hook or the sandbox stopped, prompted or sent back, /claude-api api-version to move code to API version 2026-10-21, and @claude review stop (also off and pause) to end a Code Review subscription on a pull request",
      "Fixed HTTP MCP tool calls being sent twice when the connection closed mid-call (only read-only or idempotent tools are now retried), MCP servers reported as timed out after the computer slept while they were connecting, and claude -p MCP servers showing \"needs authentication\" while the macOS login keychain was locked",
      "Fixed model-not-found errors with CLAUDE_CODE_DISABLE_1M_CONTEXT and a [1m] alias, some \"Autocompact is thrashing\" errors after many large tool results, a /cleared conversation coming back after a cloud or self-hosted runner restart, and /permissions > Recently denied hiding the denied shell command",
      "Improved recovery from unparseable tool calls (retried up to twice before the turn ends) and fork subagents launched together, each now told which launch is its own",
    ],
    breaking: [
      "The axScreenReader setting and CLAUDE_AX_SCREEN_READER in a settings env block apply only from user, managed or --settings settings (since 2.1.305). Self-hosted runner checkout hooks stop after 30 minutes by default and fail the session's setup; raise --checkout-hook-timeout-min or set it to 0.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.306',
    date: "Oct 21, 2026",
    highlights: [
      "Fixed claude -p inside cloud sessions reporting \"Not logged in\" when started without the session's environment variables, and an API error replaced by \"prompt is too long\" with an unneeded compaction in sessions with many MCP tools",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.305',
    date: "Oct 20, 2026",
    highlights: [
      "Added sandbox.allowNestedUserNamespaces so sandboxed Linux commands can create user namespaces (Chromium, rootless podman), which lets them get around the sandbox's file protections, and CLAUDE_CODE_RETRY_WATCHDOG_USAGE_LIMIT_RECHECK_MS so unattended retry mode notices a usage limit lifted before its reset",
      "Fixed every request failing on Vertex, Bedrock and gateways that reject or disallow tool search (a 2.1.304 regression; Claude Code now retries without it), /effort and /autocompact not applying when the model name differed from a modelOverrides value by case or a [1m] tag, and Workflow resume re-running completed pipeline() and parallel() agents",
      "Fixed an MCP server passed by a cloud session or the SDK's setMcpServers being replaced by a same-named server from your settings, new bare-repository worktrees starting from local HEAD instead of the default branch, and Bash on a full disk failing with a raw ENOSPC path",
      "Improved /usage warnings into one-line fixes that name their source (f applies them; the same fixes appear in VS Code and /doctor)",
    ],
    breaking: [
      "allowedMcpServers no longer filters managed-mcp.json stdio servers that use ${VAR} only in env: one your allowlist left out now loads on upgrade; use deniedMcpServers to keep it off. Plugins Claude Desktop mounts by path lose their allowed-tools under allowManagedPermissionRulesOnly, and the /artifacts delete confirmation takes 1 or Enter to keep and 2 to delete (y and n no longer answer it).",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.304',
    date: "Oct 19, 2026",
    highlights: [
      "Added /auto-mode-setup, a guided setup that reads your project and recent sessions to teach auto mode about your environment (also on Bedrock, Vertex, Foundry, the Claude apps gateway and telemetry-disabled sessions), /claude-api managed-agents-secure, and a Pro and Max warning when resuming an inactive conversation would use a noticeable share of the 5-hour usage limit",
      "Added Code Review levels (Quick, Standard, Deep) per organization or repository, an option to review every repository in a GitHub organization, and decider: \"person\" plus e.isReadOnly for a mod's tool.check",
      "Fixed claude --worktree removing the worktree and its branch without asking at exit when HEAD was detached or on another branch, rm -r of a mounted drive (/Volumes, /media, WSL /mnt/c) skipping the safety prompt, a plugin keeping a headless run going past --max-turns, and CLAUDE_CODE_AUTO_COMPACT_WINDOW=200k silently setting a 100K window",
      "Fixed self-paced /loop wakeups at the 1-hour maximum firing just after the prompt cache expired, subagents forgetting their latest work when messaged right after finishing, and approving an agent teams shutdown request exiting the whole CLI",
    ],
    breaking: [
      "Tool search is on by default behind a custom ANTHROPIC_BASE_URL (a 400 or 422 is retried without it; a remaining failure case was fixed in 2.1.305). The skills of one source can register at most 1,024 hooks and 16,384 matcher characters per session, and under a policy that allows hooks from plugins only, a skill whose hooks are kept out loses its allowed-tools.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.303',
    date: "Oct 18, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.302',
    date: "Oct 16, 2026",
    highlights: [
      "Added CLAUDE_CODE_AUTO_MODE_MODEL to choose the model of the client-side auto mode classifier, an Idle compaction row in /config to turn idle compaction off or on, and a notice in /design-sync and /design-login that standalone Claude Design (claude.ai/design) closes by December 14, 2026",
      "Fixed a \"Prompt is too long\" error when stopping a turn during compaction, Vertex or Bedrock requests failing after a mid-session switch, the Read tool loading an image of any size into memory (image sources over 128 MB are now refused), a prompt cache miss when a mid-session tool was reloaded through ToolSearch, and claude plugin subcommands exiting before a queued settings write finished",
      "Fixed MCP servers showing no tools when they negotiate protocol 2026-07-28 but omit resultType, ttlMs or cacheScope, prompt suggestions spending usage credits, worktree isolation refusing to start under git 2.56+ with a stray .git file, and Windows refusing every file write on exFAT or FAT32 drives",
      "Changed prompt and agent hooks to run at most 12 of one event at a time, the desktop app and VS Code to always run main-conversation subagents in the background, and the server-side auto mode classifier to compact a conversation too long for its safety check instead of denying every checked tool call",
    ],
    breaking: [
      "claude -p and Agent SDK sessions with no permission mode start in default mode on third-party providers, with telemetry off or on a fresh install (--permission-mode auto keeps auto). Fork subagents are on by default in claude -p, the Agent SDK, the desktop app and VS Code (CLAUDE_CODE_FORK_SUBAGENT=0 turns them off).",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.301',
    date: "Oct 15, 2026",
    highlights: [
      "Added CLAUDE_CODE_RETRY_WATCHDOG_MAX_USAGE_LIMIT_WAIT_MS so unattended retry mode ends a request at a usage limit that resets too far away, classifier_verdict, permission_mode and classifier_category on OpenTelemetry tool_decision events, the vim % motion and multi-line rows on a mod's Input",
      "Fixed quitting removing a WorktreeCreate hook worktree that may hold unpushed commits without asking, Grep and Glob reporting no matches when the search program failed, and workflow agents skipping their step while the run still reported success",
      "Fixed the fable and best aliases erroring when the newest Fable model is not available to the organization (Claude Code retries once on the previous Fable model), a switch to a smaller-context model spending usage credits on a summary without asking, and repeated compaction behind gateways that rename the model",
      "Fixed the Read tool reading binary files such as .xlsm, .parquet, .epub and .heic as text, skills no longer listed to the model after /rewind, and skills or commands with very many or very long argument names stalling for seconds",
    ],
    breaking: [
      "Skills and commands fill in only the first 64 argument names, each up to 64 characters. A mod hook's .catch handler runs only when the hook throws or times out, and a mod's $.env.set resolves with {} or { deny }.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.300',
    date: "Oct 14, 2026",
    highlights: [
      "Added cache_creation_5m_tokens and cache_creation_1h_tokens to the OpenTelemetry api_request event, GenAI semantic-convention attributes on trace spans, /advisor on Claude Platform on AWS, and virtualText, $.ui.view, the prompt.change hook and workflow-agent rewrites in agent.spawn for mods",
      "Fixed SessionEnd hooks sometimes not running on exit with a background command, plugin WorktreeCreate and WorktreeRemove hooks skipped under --worktree, agent hooks ignoring their model, and a login refused by forceLoginOrgUUID leaving that organization's token stored",
      "Fixed a conversation failing every turn with a 400 error when the API rejected an MCP tool's input schema, automatic tool search turning off mid-conversation, headless and SDK resumes losing compaction state, and Write, Edit and NotebookEdit in Cowork cloud sessions reporting success for files that never arrived",
      "Changed PreToolUse and PermissionRequest hook updatedInput to be validated like Claude's own input, exit to force-kill background commands still running after 1.5 seconds, large api.anthropic.com requests to use gzip even with telemetry off, and local transcripts to record each request's system prompt, tools and parameters",
    ],
    breaking: [
      "updatedInput from PreToolUse and PermissionRequest hooks is validated like Claude's own input: unknown keys are dropped and input the tool rejects denies the call. claude remote-control --sandbox and --no-sandbox now exit with an error; set sandbox.enabled in settings instead.",
      "claude gateway stops at start on a desktop: policy key that Claude Desktop cannot use from a gateway, CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST sessions ignore CA-bundle, tool-proxy, git TLS and git config variables in settings, and a setMode update in a Cowork cloud PermissionRequest hook's allow is ignored.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.299',
    date: "Oct 14, 2026",
    highlights: [
      "Added idle compaction in the terminal: a conversation of 200K+ tokens left idle for about 54 minutes is compacted before its one-hour prompt cache expires (CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS changes the minimum, \"idleCompaction\": false turns it off)",
      "Added CLAUDE_CODE_DISABLE_FILE_MENTIONS, /effort and /fast defaults in agent view, /usage warnings for max effort, workflows, always-on context and large tool results, and --disallow-tools for claude plugin eval",
      "Fixed a sandboxed command writing into a --plugin-dir folder that runs outside the sandbox, macOS sandbox denied paths reachable through a symlink, glob allowRead/allowWrite grants not re-checked after a symlink swap, and plan mode running a write that a PreToolUse or tool.check hook allowed",
      "Fixed requests to Anthropic carrying a third-party gateway's API key when ANTHROPIC_BASE_URL is set, MCP servers connected or started before policy checks ran, Windows PreToolUse and PermissionRequest hooks failing open without Git for Windows, and Write silently converting non-UTF-8 files",
    ],
    breaking: [
      "MCP allow rules and agent tools: lists reach only the server they name: mcp__a no longer covers a server named a__b or a_; write mcp__<server>__* with the whole normalized name. Write refuses Windows-1252, Shift-JIS, GBK or UTF-16BE files instead of converting them to UTF-8.",
      "UserPromptSubmit hooks run before a skill or custom slash command expands, and a skill's own front-matter UserPromptSubmit hook first runs on the prompt after the one that invokes it. Actions a plugin hook can block are refused when the hook cannot receive them or answer, and skills or commands whose names carry hidden, direction-changing or blank-like characters, < or > are not offered until renamed.",
      "Requests to claude.ai's connector proxy, Anthropic-hosted MCP servers and the cloud MCP proxy no longer follow HTTP redirects, and cloud session and Remote Control MCP connectors negotiate protocol 2026-07-28 by default (MCP_PROTOCOL_NEGOTIATION=legacy opts out). claude plugin test render trees carry part: { plugin }, and the resume command printed at exit names the session by its ID.",
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Idle compaction',
  },
  {
    version: 'v2.1.296',
    date: "Oct 9, 2026",
    highlights: [
      "Added autoCompactWindow in subagent frontmatter and --agents, CLAUDE_CODE_WORKFLOW_SUBAGENT_MODEL for workflow agents, an allow_large option on the Read tool and a code key in Claude apps gateway managed.policies[] for Claude Desktop's Code tab",
      "Fixed Bash permission checks auto-approving commands that assign and use BASH_ARGV0, managed PreToolUse deny hooks with \"continue\": false refusing the call without ending the turn, and Git Bash rm -rf /c/Users/<name> not asking in bypass permissions mode on Windows",
      "Fixed Edit and NotebookEdit corrupting non-ASCII characters in non-UTF-8 files (such edits are now refused), PowerShell commands over about 1 KB always asking for permission, and headless sessions starting MCP servers switched off for the folder",
      "Changed the default limit on up-front MCP tool descriptions and server instructions from 2,048 to 4,096 characters, and Sonnet 5.5 cache reads are priced at $0.10 per Mtok in /cost, the status line and --max-budget-usd",
    ],
    breaking: [
      "Edit and NotebookEdit refuse to edit files that are not valid UTF-8 (Windows-1252, Shift-JIS, GBK) instead of replacing their non-ASCII characters. A turn or ! command started while ← moves the session to the background is now stopped instead of finishing out of sight.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.295',
    date: "Oct 8, 2026",
    highlights: [
      "Added onFailure: \"block\" for command and HTTP hooks (a hook that can't start, times out or exits unexpectedly blocks the action), Program Status Protocol (OSC 7501) terminal status and CLAUDE_CODE_RETRY_WATCHDOG_MAX_WAIT_MS",
      "Added per-upstream models lists, timeouts.upstream_ttfb_ms on cloud upstreams and upstream_request_id audit fields to the Claude apps gateway, plus $.ui.notify and richer Button children for mods",
      "Fixed every request failing on a [1m] model when a gateway or cloud provider refuses the context-1m beta, --tools and --restricted not covering built-in tools that register after launch, Claude in Chrome deny rules written with port 80, and a terminal freeze on responses of tens of thousands of lines",
      "Changed subagents to preload at most 32 skills from the skills field, claude.ai connectors to negotiate MCP protocol 2026-07-28 by default, and MCP tool descriptions loaded through tool search to be cut at 16,384 characters instead of 2,048",
    ],
    breaking: [
      "claude.ai connectors negotiate MCP protocol version 2026-07-28 by default on installs that fetch no flags; MCP_PROTOCOL_NEGOTIATION=legacy opts out. WebSocket (ws) MCP messages over 16 MiB close the connection.",
      "Subagents preload at most 32 skills from the skills field, each once; a subagent with the Skill tool can still invoke the rest. Ctrl+C at the idle prompt of an attached background session leaves a pending /loop wakeup alone; press Esc to stop it.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.294',
    date: "Oct 8, 2026",
    highlights: [
      "Fixed prompt and agent hooks written as instructions (such as \"Block commands that...\") allowing what they should block, and improved how instruction-style Stop and SubagentStop prompt hooks are judged",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.293',
    date: "Oct 7, 2026",
    highlights: [
      "Added Claude Haiku 5.5 (claude-haiku-5-5), now the default Haiku model on the Anthropic API, with a 1M context window and $0.10/$0.50 per Mtok ($0.50/$2.50 for prompts over 100K)",
      "Added agentType to the subagentStatusLine payload and isDeferred to $.tool.register for mods",
      "Fixed Claude treating its own last actions before a compaction as done and redoing finished work, an HTTP MCP memory leak, path-scoped rules and nested CLAUDE.md files not loading when Claude reads a file through cat, head, tail, sed -n or grep, and messages lost when ← moved a session to the background",
      "Reverted the 2.1.281 auto mode denial message change and the 2.1.290 fix for cloud sessions staying asleep after a container restart lost a pending wakeup",
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Haiku 5.5',
  },
  {
    version: 'v2.1.292',
    date: "Oct 6, 2026",
    highlights: [
      "Added claude plugin install --marketplace <source>, an effort parameter on the Agent tool for sub-agents, and CLAUDE_CODE_OVERLOADED_RETRY_BASE_DELAY_MS for the 529 retry backoff",
      "Fixed PreToolUse hook approvals and auto mode skipping the permission prompt for reads from network (UNC) paths, sandboxed commands reading /ultrareview staged uploads, and notebook or PDF reads through a link swapped mid-read",
      "Fixed NO_PROXY ignored for Claude Code's own API requests, plan mode lost on /resume, scheduled tasks and /loop wakeups lost after /resume, /clear or a restart, and claude -p stopping background commands 5 seconds after the final result",
      "Changed local (stdio) MCP connections to negotiate protocol version 2026-07-28 by default; Read now errors on a PDF pages list and @-mentioned text files over 256KB are no longer dropped silently",
    ],
    breaking: [
      "Local (stdio) MCP servers negotiate protocol version 2026-07-28 by default on every install, including Bedrock, Vertex and Foundry; MCP_PROTOCOL_NEGOTIATION=legacy opts out.",
      "Agent names are limited to 256 characters; a skill's or plugin file's longer name is ignored. claude plugin test now fails on a failed expect inside a hook the test registered instead of passing silently.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.291',
    date: "Oct 6, 2026",
    highlights: [
      "Fixed a 2.1.290 regression where cloud sessions could drop answers to permission prompts",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.290',
    date: "Oct 5, 2026",
    highlights: [
      "Added claude attach <name> and claude logs <name> with partial session names, /claude-api managed-agents-onboard, and warnings when managed settings link outside their folder or ignore user sandbox allowRead paths",
      "Fixed Bash permission checks auto-approving read-only commands with shell-expanded wildcards or zsh-specific variable names, rules skipped after a PreToolUse hook rewrote input, and Read deny rules bypassed by pasted images, @-mentions and links swapped mid-read",
      "Fixed WebFetch silently dropping page text past 100,000 characters (it now reports the rest and takes an offset), scheduled tasks lost after compaction or /background, and resumed subagents losing earlier thinking and prompt cache",
      "Changed WebSearch to a budget that refills at 100 calls per hour, and stopped project settings from turning on Claude in Chrome or setting CLAUDE_CODE_DISABLE_ATTACHMENTS",
    ],
    breaking: [
      "Interactive WebSearch uses a budget that refills at 100 calls per hour (CLAUDE_CODE_WEB_SEARCH_REFILLS_PER_HOUR sets the rate) instead of ending after 200 calls.",
      "A project's settings files can no longer turn on Claude in Chrome or set CLAUDE_CODE_DISABLE_ATTACHMENTS; pyright and more forms of ps now ask for permission. An in-process teammate's agent_id in Agent results is its agent ID, with the name@team address in teammate_id.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.289',
    date: "Oct 3, 2026",
    highlights: [
      "Fixed managed-machine permission rules bypassed by user-installed mods, Bash deny/ask rules under sandbox auto-allow, and Read deny rules through IDE symlinks",
      "Added agent.spawn for teammates, shared agent IDs across plugin hook events, and idle/waiting states in $.agent.list()",
      "Fixed installed mods missing from the first session after upgrade, stale local plugin versions and plugin/mod rendering failures",
      "Reverted the VS Code claude auth status change that could increase sign-outs; fixed terminal and published artifact freezes on malformed code blocks",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.288',
    date: 'Oct 2, 2026',
    highlights: [
      "Added mod selection access via $.ui.selection(), draft recovery with Up after Ctrl+C, and MCP re-authentication prompts for additional OAuth scopes",
      "Added /code-review --max-findings and agent-view session search with Ctrl+F",
      "Fixed interrupted-response recovery, missed auto-compaction, resume context loss and duplicate remote MCP tool calls",
      "Fixed plugin-defined teammate configuration, managed sandbox credential-file rules, headless signal handling and GitHub plugin installation without SSH keys",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.287',
    date: 'Oct 1, 2026',
    highlights: [
      "Added Claude Mods, which let plugins modify deeper Claude Code behavior, and the built-in \"You should know\" mod, a side agent that flags things you or Claude might miss (/plugin enable cc-plugin-you-should-know@builtin)",
      "Added an n:<text> filter to the agents view, MCP URL prompts on the 2025-11-25 protocol, prompt_text on the OpenTelemetry user_prompt event and a built-in gh api for self-hosted runners without the GitHub CLI",
      "Changed Opus 4.7+ and Fable to use a 1M context window by default on Bedrock, Vertex, Foundry and the Claude apps gateway, and MCP alwaysLoad: false to defer all of a server's tools behind tool search",
      "Fixed a dangerous rm losing its always-ask safeguard when the command also redirected to a ~ or wildcard path, per-tool permission ceilings dropped for an MCP tool named __proto__ and CLAUDE.md attached twice after resume or compaction",
    ],
    breaking: [
      "Opus 4.7+ and Fable use a 1M context window by default on Bedrock, Vertex, Foundry and the Claude apps gateway, with no [1m] suffix; CLAUDE_CODE_DISABLE_1M_CONTEXT=1 keeps 200K.",
      "MCP servers on the 2025-11-25 protocol can send URL prompts; if a server no longer connects, add \"bareElicitationCapability\": true to its MCP config entry. MCP alwaysLoad: false now defers all of that server's tools behind tool search.",
      "The OpenTelemetry user_prompt event carries prompt_text, a copy of prompt; drop or mask it wherever prompt is dropped or masked. Replies from claude agents arrive as queued messages, and slash commands other than /stop sent during a turn run when it ends.",
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Claude Mods',
  },
  {
    version: 'v2.1.286',
    date: "Sep 30, 2026",
    highlights: [
      "Added a stack count (\"2 of 5\") to permission prompts and mouse support for the \"N more\" rows of lists in fullscreen mode; /hooks opens on one list of configured hooks grouped by event",
      "Changed failed API request retries to share one limit per model call (at most 14 requests with default settings) and --bare to connect only the MCP servers named on the command line, with no system reminders or background tasks",
      "Fixed --resume and --continue losing turns after parallel tool calls in a crashed session, API 400 errors from non-text tool or hook results, the gateway spend meter underpricing 1-hour cache writes and several secret-redaction gaps in logs and MCP errors",
      "Improved commit guidance: when a project or user skill named verify exists, Claude is told to run it before committing, except for docs-only and tests-only commits",
    ],
    breaking: [
      "--bare connects only the MCP servers named on the command line, sends no system reminders and starts no background tasks; under --bare, a shell command that reaches its timeout stops instead of moving to the background.",
      "Plugin installs refuse npm sources that are git repositories or folders and install plugin dependencies only from registry packages; failed API requests share one retry limit per model call (at most 14 requests with default settings).",
      "[VSCode] Stop and Escape end only the current turn; background agents keep running and are stopped one by one from the agent map.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.285',
    date: "Sep 29, 2026",
    highlights: [
      "Added claude --desktop, claude plugin configure <plugin>, <server>.<key>=<value> for bundled .mcpb servers in claude plugin install --config and a CLAUDE_CODE_DISABLE_WEB_FETCH variable",
      "Added an allowedProviders managed setting that limits which API providers a machine may use (Anthropic API, custom endpoint, Bedrock, Mantle, Vertex AI, Foundry, Claude Platform on AWS or a Cloud gateway)",
      "Changed background Bash and PowerShell commands to stop at a time limit (default 30 min, max 2 h) and sessions behind a custom ANTHROPIC_BASE_URL to use the 1M context window of models that have one",
      "Fixed PowerShell permission checks skipping deny and ask rules when the parser failed to start, an Artifact allow rule publishing files outside the working directories, fork subagents escaping plan or dontAsk mode and streaming failures retried up to 21 times",
    ],
    breaking: [
      "Background Bash and PowerShell commands stop after their timeout with run_in_background (default 30 min, max 2 h); Claude is notified when one is stopped.",
      "Sessions behind a custom ANTHROPIC_BASE_URL use the 1M context window of models that have one (Opus 4.7+, Sonnet 5+, Fable); run /autocompact 200k if the gateway stops at 200K.",
      "claude -p and Python Agent SDK sessions on third-party providers or with telemetry off start in auto mode when no permission mode is configured; --permission-mode still overrides it.",
      "The MCP server name widgets and close spellings are reserved in cloud sessions and on self-hosted runners; /ultrareview on macOS and Linux requires git 2.31+ for local uploads; on Windows, project and local settings env no longer set ALLUSERSPROFILE, SystemDrive or CommonProgramFiles variables.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.284',
    date: "Sep 28, 2026",
    highlights: [
      "Added Claude Sonnet 5.5 (claude-sonnet-5-5) as the default Sonnet model on the Anthropic API: 1M context, $2/$10 per Mtok and $0.20/Mtok cache reads",
      "Changed interactive terminal and VS Code sessions to start in auto mode when no permission mode is configured, on every plan and provider; Ultracode becomes its own /effort toggle",
      "Added a \"Yes, but ask again next time\" answer for auto-mode reads outside the working directories, /mcp reconnect all and dollar amounts for gateway spend limits in /usage and the status line",
      "Fixed damaged response streams, \"Prompt is too long\" errors that persisted after compacting, resumed MCP tool calls failing while their server connects and plugin allowed-tools pre-approval under managed allowManagedPermissionRulesOnly",
    ],
    breaking: [
      "Interactive terminal and VS Code sessions start in auto mode when no permission mode is configured, on every plan and provider; permissions.defaultMode still overrides it.",
      "Ultracode is a separate /effort toggle (Tab, or /effort ultracode [on|off]) and no longer forces xhigh effort.",
      "Under managed allowManagedPermissionRulesOnly, only plugins from an official Anthropic source or a source managed settings vouch for keep allowed-tools pre-approval; marketplace, claude.ai and npm plugins lose it.",
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Sonnet 5.5',
  },
  {
    version: 'v2.1.283',
    date: "Sep 25, 2026",
    highlights: [
      "Added deniedModels and availableModelsMatch: \"exact\" managed settings to block specific models or keep new model releases blocked until listed",
      "Added /doctor prompt-audit to audit CLAUDE.md files, skills, agents and commands for prompting patterns written for older models",
      "Changed interactive sessions on third-party providers or with telemetry off to start in auto mode when no permission mode is configured; reverted the 2.1.282 claude-ai name reservation",
      "Fixed stdio MCP servers left running, stateless remote MCP servers unusable after a brief 404, /context omitting MCP server instructions and managed sandbox settings ignored when one value was invalid",
    ],
    breaking: [
      "Interactive sessions on third-party providers or with telemetry off start in auto mode when no permission mode is configured; permissions.defaultMode still overrides it.",
      "Skill(anthropic-skills:<name>) deny rules also block that skill when Claude Desktop delivers it as a plugin; claude plugin eval refuses git versions older than 2.31.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.282',
    date: "Sep 24, 2026",
    highlights: [
      "Added a maxProseWidth setting and a startup notice, /status and claude doctor entries for telemetry variables in project settings that were ignored or turned telemetry off",
      "Changed project and local settings to ignore OpenTelemetry variables that turn on export, set its endpoint or capture content",
      "Fixed 400 errors from undecryptable web search results in history, extended thinking lost on resume or around immediate slash commands, and redacted_thinking failures on every turn",
      "Fixed mistyped managed lock keys being ignored and managed permissions, autoMode, worktree and attribution blocks being dropped when one nested value was invalid",
    ],
    breaking: [
      "Project and local settings ignore OpenTelemetry variables that turn on export, set its endpoint or capture content, such as CLAUDE_CODE_ENABLE_TELEMETRY and OTEL_LOG_*.",
      "Auto mode uses the server-side classifier by default on a direct Anthropic API connection when telemetry is off; CLAUDE_CODE_AUTO_MODE_SERVER=0 opts out.",
      "sandbox.excludedCommands ignores project and local entries when managed settings or --settings set allowUnsandboxedCommands: false, or managed allowManagedDomainsOnly: true.",
      "Skill folders, command files and workflow commands in the anthropic-skills namespace no longer load, and MCP servers named anthropic-skills list no skills or prompts; the same claude-ai reservation was reverted in 2.1.283.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.281',
    date: "Sep 23, 2026",
    highlights: [
      "Added browser-based MCP elicitation on protocol 2026-07-28 connections and MCP configuration checks to claude plugin validate",
      "Added Bedrock role assumption and guardrails, telemetry labels and newer Desktop policy keys to Claude apps gateways",
      "Changed send-now to background running tools; added \"attribution\": false to hide commit and PR attribution",
      "Fixed resumed-session history and prompt-cache losses, duplicate tool execution from proxy stream events, background-session trust checks and permission-rule handling",
    ],
    breaking: [
      "Older CLI versions skip settings files containing \"attribution\": false; keep the object form in files shared across versions.",
      "Server-side auto mode review now also gates read-only and sandboxed shell commands; CLAUDE_CODE_AUTO_MODE_SERVER=0 also opts out on direct Anthropic API connections, where the local classifier counts toward usage.",
      "Dangerous-rm prompts in auto and bypass modes deny after two unanswered minutes; CLAUDE_CODE_DISABLE_DANGEROUS_RM_TIMEOUT=1 disables the timeout.",
      "Self-hosted runner wrappers and command hooks that append system prompts must use --system-prompt-file or --append-system-prompt-file.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.280',
    date: "Sep 22, 2026",
    highlights: [
      "Added Claude Opus 5.5 (claude-opus-5-5) as the default Opus model: 1M context, $4/$20 per Mtok and $0.20/Mtok cache reads",
      "Added CLAUDE_CODE_MAX_MCP_DESCRIPTION_LENGTH and VS Code dialogs for /status, /sandbox, /chrome, /export and /skills",
      "Fixed permission approval for symlinked writes landing outside the project and local skills being moved to .trash because of a skills-folder manifest",
      "Fixed auto-mode retry loops, malformed-history errors, resumed-subagent prompt-cache misses and lost background-agent messages or reports",
    ],
    breaking: [
      "Pro and Team Standard default to Opus instead of Sonnet; newly released models no longer inherit effort levels saved before effort became per-model.",
      "PermissionRequest no longer runs agent-type hooks; use command or HTTP hooks.",
      "Marketplaces with names imitating reserved marketplace names are refused and existing ones stop loading.",
      "Dialog confirmation uses Enter/Esc instead of stray y/n keys; explicit confirm:yes/confirm:no bindings restore y/n. Fullscreen ctrl+l/cmd+k redraws instead of clearing the transcript.",
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Opus 5.5',
  },
  {
    version: 'v2.1.278',
    date: "Sep 19, 2026",
    highlights: [
      "Changed auto mode on the Claude API, Enterprise, Bedrock, Vertex, Foundry and gateways to default to the server-side classifier, which carries no classifier-overhead charge; a billed fallback now warns",
      "Added an Auto mode server row to /status showing whether this session's auto mode classifier runs on the server",
    ],
    breaking: [
      "Auto mode defaults to the server-side classifier on the Claude API, Enterprise, Bedrock, Vertex, Foundry and gateways; CLAUDE_CODE_AUTO_MODE_SERVER=0 opts out on the cloud providers and gateways.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.277',
    date: "Sep 18, 2026",
    highlights: [
      "Added AGENTS.md support: in a project with no CLAUDE.md, Claude Code reads AGENTS.md instead, switchable under \"Project instructions\" in /config (not yet on Bedrock, Vertex or Foundry)",
      "Added CLAUDE_GATEWAY_PROXY_IS_EGRESS_BOUNDARY=1 for gateways whose only egress is a forward proxy, plus an optional headers: map on gateway upstreams",
      "Changed subagent results to reach the main agent under a header marking them as subagent output, so a result's text cannot pass as the session's own instructions",
      "Fixed claude -p and Agent SDK sessions hanging with no result after an internal error, conversations failing on an empty assistant text block, and about 50 further crash, resume, plugin and rendering fixes",
    ],
    breaking: [
      "The TaskOutput tool is removed; Claude reads a background task's output file with Read, and taskOutputMaxChars and TASK_MAX_OUTPUT_LENGTH no longer have any effect.",
      "A sandbox.excludedCommands glob no longer exempts a whole compound Bash command when one part matches; every part must match.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.276',
    date: "Sep 18, 2026",
    highlights: [
      "Fixed every request failing with 400 ... Input tag 'advisor_20260301' when ANTHROPIC_BASE_URL points at a proxy or gateway (a v2.1.275 regression)",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.275',
    date: "Sep 17, 2026",
    highlights: [
      "Added syncing of the skills and plugins enabled on your claude.ai account to terminal sessions signed in with it; opt out with syncClaudeAiSkills: false or syncClaudeAiPlugins: false",
      "Added a send-now key (ctrl+enter, or ctrl+x ctrl+s) that interrupts the current turn and sends all queued messages at once, and /plugin install <plugin> --marketplace <source>",
      "Security fixes cover passwords and tokens shown in plugin and marketplace URLs, SubagentStop hooks with a matcher firing for every subagent with an empty agent type, and sandboxed Bash blocked from writing to project folders named hooks/ or config/",
      "Fixed prompt-cache misses from a restored memory file's shifting age note, sandboxed Bash on Linux reporting exit code 0 for failed commands under zsh, and resume failing on malformed transcript entries",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.274',
    date: "Sep 16, 2026",
    highlights: [
      "Added a critical memory usage warning, CLAUDE_CODE_MCP_STARTUP_WAIT_MS to bound how long the first non-interactive turn waits for MCP servers, and a claude_code.managed_settings_resolved OTel event",
      "Fixed sessions endlessly retrying \"unexpected tool_use_id\" 400 errors (corrupted transcripts now self-heal or stop with a /rewind hint), and an active /goal being lost when resuming a compacted session",
      "Fixed Streamable HTTP MCP tool calls timing out after about 5 minutes despite a longer per-server timeout, and legacy HTTP+SSE servers configured as http failing to connect",
      "Security fixes cover secrets from ${VAR} placeholders shown in MCP connection errors, Bash commands looping over or assigning special shell variables, and nested shell expansions in worktree-isolated sessions",
    ],
    breaking: [
      "\"type\": \"sdk\" MCP entries in .mcp.json, settings, plugins and agent files are skipped with a warning; only an SDK host application can register in-process servers.",
      "Bedrock, Vertex, Foundry and telemetry-disabled installs use the v2 MCP client and MCP 2026-07-28 negotiation by default; opt out with MCP_SDK_GENERATION=v1 or MCP_PROTOCOL_NEGOTIATION=legacy.",
      "/code-review uses leaner inline review prompts for models without tuned settings instead of spawning many review subagents.",
      "Plugin and marketplace clones leave Git LFS files as pointers; run git lfs pull in the checkout to fetch them.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.273',
    date: "Sep 15, 2026",
    highlights: [
      "Added opt-in LLM gateway hint headers (x-claude-code-request-class, x-claude-code-agent-type, compaction and tool-duration headers) behind CLAUDE_CODE_GATEWAY_HINT_HEADERS=1",
      "Added a notification when an MCP server disconnects and reconnection gives up, and forking a Remote Control session from the Claude app into a local background session",
      "Security fixes: unanalyzable Bash commands skipping the prompt under permissions.blockReadsOutsideWorkingDirectories, a subshell hiding rm in bypass mode, and MDM or managed-settings.json MCP restrictions ignored when server-managed settings are present",
      "Fixed auto-compact firing at about half the real window when advisor-tool turns were counted twice, and /login, /upgrade and /extra-usage forcing a full prompt-cache rewrite",
    ],
    breaking: [
      "Reverted the v2.1.268 check of Read and Edit deny rules on unanalyzable Bash lines (eval, env -C); such commands prompt again instead of being denied.",
      "Auto mode on Bedrock, Vertex and Foundry uses the local classifier by default; set CLAUDE_CODE_AUTO_MODE_SERVER=1 for the platform's server-side classifier.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.272',
    date: "Sep 14, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.271',
    date: "Sep 14, 2026",
    highlights: [
      "Added per-command allowed_domains to Bash, PowerShell and Monitor in auto mode with sandboxing: the hosts a command needs are reviewed with it and opened for it alone",
      "Added omitClaudeMd to agent frontmatter and --agents JSON, letting custom and plugin subagents run without user, project and local CLAUDE.md files; managed policy files still load",
      "Added --accept-command <sha256> to claude plugin install/update, fast mode in Remote sessions, and mouse support in the /config panel",
      "Fixed an unreadable enterprise managed-mcp.json being ignored: it now keeps exclusive MCP control and warns at startup, alongside ~80 further fixes across MCP, resume, hooks and terminal rendering",
    ],
    breaking: [
      "Monitor watches always have a deadline (30 minutes maximum, 10 in single-prompt -p runs); the no-timeout persistent option is removed.",
      "In auto mode, a skill's or slash command's inline ! shell commands follow default-mode permission rules instead of the classifier.",
      "Default dynamic workflow size is small on Pro plans, and the medium size guideline drops from 15 to 10 agents.",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.270',
    date: "Sep 12, 2026",
    highlights: [
      "Fixed read-only git commands in Bash unexpectedly asking for permission after a session had been running for a while (regression in v2.1.269)",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.269',
    date: "Sep 11, 2026",
    highlights: [
      "Added claude plugin eval for plugin evaluation suites, with scores and JSON/HTML reports",
      "Added /output-style [name] for listing and switching styles in terminal, Remote Control, cloud and headless sessions",
      "Fixed prompt-cache invalidation after interrupted or output-limited turns and /goal runs stalling after errors or limits",
      "Security fixes cover plugin archive permissions, Bash tee write destinations and negated permission rules crossing settings sources",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.268',
    date: "Sep 10, 2026",
    highlights: [
      "Fixed HTTP 400 errors on third-party Anthropic-compatible endpoints introduced in v2.1.265",
      "Added a 300-second WebFetch deadline; CLAUDE_CODE_WEBFETCH_DEADLINE_MS overrides it (0 disables it)",
      "Security fixes cover symlinked-path permission rules, untrusted teammate definitions and secrets shown in MCP/plugin diagnostics",
      "Improved prompt-cache stability on Bedrock, Vertex and Foundry; /plugin changes now apply when its menu closes",
    ],
    breaking: ["Plain WebFetch deny/ask rules no longer gate Artifact reads or updates; use Artifact or WebFetch(domain:claude.ai)."],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.267',
    date: "Sep 9, 2026",
    highlights: [
      "Added maxEffortLevel globally or under modelSettings to cap effort across providers while allowing lower user choices",
      "Added --system-prompt-snapshot off to render the system prompt anew for each request during prompt iteration",
      "Fixed prompt-cache and thinking losses from reconnecting tools, model switches and session/subagent resumes",
      "Security fixes reject unreadable managed hook/channel allowlists and close a marketplace backslash containment bypass",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.266',
    date: "Sep 8, 2026",
    highlights: [
      "Fixed v2.1.265 forcing Cloud-gateway sign-in when CLAUDE_CODE_USE_GATEWAY was set with alternative authentication; no configuration change is needed",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.265',
    date: "Sep 8, 2026",
    highlights: [
      "Added --plugin-dir support for a parent folder of plugins, including child plugins added or removed during the session",
      "Added a 1 GB limit for tool results saved to disk, with truncation disclosed in the conversation preview",
      "Fixed resumed subagent prompt-cache reuse and preserved interrupted tool calls after a process crash",
      "Security fixes close plugin backslash containment bypasses and prevent nested-repository git clean filters running during status/diff probes",
    ],
    breaking: ["Managed forceLoginGatewayUrl now selects gateway authentication at startup; leftover claude.ai credentials or API keys are not used."],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.263',
    date: "Sep 6, 2026",
    highlights: [
      "Bug fixes and reliability improvements; upstream provides no further detail",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.261',
    date: 'Sep 4, 2026',
    highlights: [
      'Added /skill-doctor to show which loaded skills go unused and what they cost in context',
      'Added bashOutputMaxChars/taskOutputMaxChars settings to raise inline command/task output limits up to 128K characters',
      'Fixed resuming a session losing hook output and other context around parallel tool calls',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.260',
    date: 'Sep 3, 2026',
    highlights: [
      'Added a /diff panel that opens beside the conversation in fullscreen mode and shows uncommitted changes as Claude edits',
      'Added a likely cause for prompt-cache misses to /cost and the status line',
      'Fixed Edit/Write/Read permission rules with parentheses in the path being dropped, which left "read-only" folders writable',
      'Fixed one uncompilable file permission pattern breaking every file edit with an "Invalid regular expression" error',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.259',
    date: 'Sep 2, 2026',
    highlights: [
      'Added managedMcpServers managed setting: organizations can provide HTTP/SSE MCP servers to every user',
      'Added --permission-prompts none for unattended headless hosts',
      'Fixed concurrent sessions silently reverting each other\'s ~/.claude.json changes, resetting workspace trust and losing MCP/project state',
      'Fixed Bash Read() deny rules not covering files given as option values or git diff/git grep file operands',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.258',
    date: 'Sep 1, 2026',
    highlights: [
      'Fixed Claude Code failing to launch on macOS 12 (Monterey), a regression introduced in 2.1.255',
      'Fixed remote and scheduled sessions failing with a "non-empty content" error after a re-sent permission approval',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.257',
    date: 'Sep 1, 2026',
    highlights: [
      'Added Claude Fable 5.1 (claude-fable-5-1), now the default Fable model: 1M context, $10/$50 per Mtok',
      'Added a Containment Escape rule to auto mode against cloud metadata-credential fetches, egress evasion, and cross-tenant reach',
      'Added a one-time auto-mode prompt before the first file read outside the working directories (permissions.blockReadsOutsideWorkingDirectories)',
      'Changed defaultMode: "bypassPermissions" in project/local settings to be ignored, like "auto"',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.252',
    date: 'Aug 31, 2026',
    highlights: [
      'Fixed Bash commands failing with a task-output-swap error on some Macs',
      'Fixed "always allow" not saving in a project with no .claude/settings.local.json yet',
      'Fixed Remote Control sessions hosted by Claude Desktop or VS Code stalling for minutes after a degraded claude.ai connection',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.251',
    date: 'Aug 28, 2026',
    highlights: [
      'Added PreModelSwitch and PostModelSwitch hook events (block, confirm, or annotate a model switch); SessionStart resume hooks now receive session staleness and the estimated re-cache cost',
      "Added live streaming of a foreground subagent's tool calls and results to Remote Control clients",
      'Added a spend limit bar to /usage and a rate_limits.spend_limit status line field for gateway users',
      'Fixed three security gaps: a symlink swap bypassing file-tool permission checks, plugin marketplace command paths escaping the plugin directory, and sandboxed Bash output-file redirection',
      'Changed CLAUDE_CODE_SUBAGENT_MODEL to set the default subagent model rather than override everything; an agent definition\'s model: and an explicit per-spawn model now take precedence over it',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.250',
    date: 'Aug 27, 2026',
    highlights: [
      'Bug fixes and reliability improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.248',
    date: 'Aug 27, 2026',
    highlights: [
      'Added --restricted (or CLAUDE_CODE_RESTRICTED=1): removes the built-in tools that run commands or code and WebFetch (unless named in --tools), keeps file tools inside the working directory, refuses bypassPermissions, and ignores user, project, and local settings files',
      'Added cross-session messaging (SendMessage/ListAgents) between sessions on the same machine on Bedrock, Vertex, and Foundry, and when telemetry is disabled',
      'Fixed a prompt-cache miss (and lost extended-thinking context) roughly once an hour in long sessions, caused by tool definitions being re-rendered after an OAuth token refresh',
      'Added experimental.cacheTtl ("5m" or "1h") to agent frontmatter for a per-agent prompt cache TTL',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.247',
    date: 'Aug 26, 2026',
    highlights: [
      'Added the SendFeedback tool: Claude can draft a feedback report for you to review and send from /feedback',
      "Changed Sonnet 5's default auto-compact window to its full 1M context, auto-compacting at about 967K tokens instead of about 934K",
      'Added /claude-api cost-optimize to profile an existing project\'s Claude API spend and work through cost levers',
      "Fixed sub-agents dying on a first-call model 404: they now use the session's fallback model chain",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.246',
    date: 'Aug 25, 2026',
    highlights: [
      'Added a startup warning for Bash allow rules with a wildcard before the subcommand (e.g. Bash(git * main)), since they also match options inserted before the subcommand',
      'Added an Auto mode tab to /permissions for viewing and editing auto mode classifier rules',
      'Fixed the Write tool reporting "Out of memory" or freezing for a long time after overwriting a very large existing file, even though the file had been written',
      'Improved non-interactive sessions (-p, SDK, cloud sessions) to automatically continue a response cut off mid-stream by a server error, connection loss, or stall',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.245',
    date: 'Aug 25, 2026',
    highlights: [
      'Fixed a crash on startup on Linux distributions that ship glibc 2.44 (for example Arch Linux, CachyOS, Fedora Rawhide)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.243',
    date: 'Aug 24, 2026',
    highlights: [
      'Added a Loops breakdown to /usage: per-loop run count, total tokens, tokens per run, and last run',
      'Added modelPicker setting to curate the /model picker with an ordered, labeled list of models',
      'Added promptCacheTtl and subagentPromptCacheTtl settings so API-key and cloud-provider users can keep a 1-hour prompt cache on the main conversation while subagents stay at 5 minutes',
      "Added a keyless sign-in under /login to Anthropic Console for organizations that don't allow API keys",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.241',
    date: 'Aug 22, 2026',
    highlights: [
      'Bug fixes and reliability improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.240',
    date: 'Aug 22, 2026',
    highlights: [
      'Bug fixes and reliability improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.239',
    date: 'Aug 21, 2026',
    highlights: [
      'Fixed Bedrock streaming behind proxies that strip the response Content-Type header, which silently doubled billed API calls by re-running every turn non-streaming',
      'Added Windows cross-session messaging: Claude Code sessions across your machines can message each other with SendMessage and find each other with ListAgents, as on macOS and Linux',
      'Cost estimates (/cost, status line, --max-budget-usd) now include the 1.1x US-only-inference premium for data-residency workspaces',
      'Added /claude-api upgrade to migrate Python projects from anthropic 0.x to 1.x',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.238',
    date: 'Aug 20, 2026',
    highlights: [
      'Added a keybindingFlavor setting: set it to "readline" to make Ctrl+W in the prompt delete back to the previous whitespace, as in Bash',
      'Plugin marketplaces: headersHelper on a url marketplace or catalog entry runs a command that mints short-lived HTTP headers for catalog and archive fetches',
      'Fixed unbounded memory growth in long interactive sessions: subagent tool results are now released once they leave the recent display window',
      'Added claude self-hosted-runner --defer-shutdown-max-min for graceful draining on SIGTERM, and --proxy-authorization-command/--proxy-authorization-file for egress proxies requiring a freshly issued header',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.237',
    date: 'Aug 19, 2026',
    highlights: [
      'Added a built-in "Concise" output style: Claude leads with results and skips preamble and narration, selectable under Output style in /config',
      'Fixed prompt caching for sessions running through an LLM gateway or a custom base URL',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.236',
    date: 'Aug 19, 2026',
    highlights: [
      'Added ANTHROPIC_DEFAULT_MODEL: sets the model new sessions start on, while a /model pick still overrides it and persists across restarts (unlike ANTHROPIC_MODEL)',
      'Added notify_when_idle to cross-session SendMessage: another session on the machine sends one notice when it next goes idle, opt-in and one-shot, no polling (macOS and Linux)',
      'Sandbox on macOS: wildcard read-deny rules such as **/.env now take precedence inside allowed read regions, cover matched directories, and survive a rename of the denied file',
      'Auto mode: Monitor allow rules are set aside while auto mode runs, Bedrock/Vertex/Foundry get the same severity-scored classifier defaults as the Claude API, and the git status check no longer trusts status.showUntrackedFiles=no',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.235',
    date: 'Aug 18, 2026',
    highlights: [
      'Added an optional spellcheck setting that underlines misspelled words in the prompt input using an installed aspell, hunspell, or ispell',
      'Improved permission dialogs: display text and "don\'t ask again" options now match what a grant actually covers, and "don\'t ask again" is withheld when contents cannot be fully displayed',
      'Fixed Shift+Tab inside the permission prompt comment field approving the edit and granting session-wide edit permission instead of closing the field',
      'Improved memory and CPU usage while cloud sessions such as /ultrareview or /autofix-pr run in the background',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.234',
    date: 'Aug 17, 2026',
    highlights: [
      'Security: remote file reads, session restore, CLAUDE.md includes, workflow scripts, and file uploads now reject Windows NT-namespace paths, closing the remaining pre-approval NTLM credential-leak surface',
      'Added a GitLab merge request badge to the footer and statusline (MR !N with draft/pending/green states) for repos with a GitLab remote and an authenticated glab CLI',
      'Claude Code now continues a session automatically when a claude.ai usage limit resets; disable it in /config under "Continue automatically at usage limit"',
      'Reduced the context cost of the built-in claude-api skill from ~200K tokens to ~25K by loading reference docs on demand; /permissions and /add-dir can now be opened mid-turn',
    ],
    breaking: [
      'Removed the "Default teammate model" setting from /config; agent-team teammates now use the leader model unless the spawn names one',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.233',
    date: 'Aug 14, 2026',
    highlights: [
      'Added GitLab merge request URL support to --worktree and the claude agents view, plus an opt-in forward_user_identity apps gateway setting for per-user spend attribution',
      'Added opt-in memory cgroups for Bash commands on Linux (CLAUDE_CODE_TOOL_MEMORY_LIMIT) so a runaway build cannot stall the session, and CLAUDE_CODE_WEBFETCH_CACHE_TTL_MS to tune the WebFetch URL cache',
      'Security: fixed Windows paths spelled with the NT device prefix bypassing UNC path validation, an NTLM credential-leak vector',
      'Fixed idle sessions on Linux pinning a CPU core at 100% with sandboxing enabled, and Notification hooks not firing for permission prompts under Claude Desktop or VS Code',
    ],
    breaking: [
      'Todo/task tools (TaskCreate/Get/Update/List, TodoWrite) are no longer available on Opus 4.8, Sonnet 5, Fable 5, Mythos 5, and newer models; set CLAUDE_CODE_ENABLE_TODO_TOOLS=1 to restore them',
      'Reverted the 2.1.232 Bash permission changes for Cygwin-style symlinks on Windows and for input redirections; a narrower version returns in a later release',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.232',
    date: 'Aug 13, 2026',
    highlights: [
      'Subagent forking is on by default: a subagent_type: "fork" subagent inherits the full conversation and prompt cache, and non-teammate agent spawns in interactive sessions now run in the background',
      'Type @ in the prompt to mention another Claude session by name; SendMessage now delivers to a bare name that matches one live session, and same-machine sessions get unique name-word-word variants',
      'Added GitLab support to plugin marketplaces (bare gitlab.com repo URLs clone like github.com), plus secret redaction for the GitLab token families and glab CLI credential protection',
      'Security: fixed a PowerShell bypass overwriting $PSDefaultParameterValues, a Windows Git Bash Cygwin-symlink bypass, and nested git repositories inheriting trust from a parent directory',
    ],
    breaking: [
      'sandbox.ripgrep is now honored only from user, managed, and --settings settings; project settings can no longer override the sandbox ripgrep binary',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.231',
    date: 'Aug 13, 2026',
    highlights: [
      'Fixed MCP OAuth sign-in failing with a redirect URI mismatch for servers that use a pre-registered OAuth client, such as Slack',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.229',
    date: 'Aug 12, 2026',
    highlights: [
      'Added plugin marketplace command sources: a local command prints the plugin directory, re-resolved each session and applied without a restart (mode: "link" uses it in place)',
      'Fixed long responses partly disappearing while streaming and being printed twice, plus crashes on non-string tool-call values, very narrow terminals, and Windows extended-length/UNC paths',
      'Changed /commit-push-pr so git/gh commands with dangerous flags (--force, --amend, --no-verify) are no longer auto-approved',
      '[VSCode] Added session groups in the sidebar (right-click to create, rename, delete) and made the /btw side-question panel resizable',
    ],
    breaking: [
      'Self-hosted runner on Windows now requires an explicit --base-dir; there is no default checkout directory',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.228',
    date: 'Aug 11, 2026',
    highlights: [
      'Hardened skills synced from claude.ai: they no longer shadow local commands or MCP prompts, descriptions are sanitized and labeled, and their bodies do not run ! commands or expand @ files locally',
      'Fixed session cleanup deleting contents inside a project memory folder, and Remote Control /resume leaking the resumed conversation title or history into the connected session',
      'Fixed interactive sessions that could stop redrawing entirely while the process kept running, after a rare internal layout error',
    ],
    breaking: [
      'The Write tool now lets newer models overwrite an existing file they have not read this session, matching the Edit tool rules; older models still require the read first',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.227',
    date: 'Aug 10, 2026',
    highlights: [
      'Fixed feature flags being evaluated without the subscription tier on an expired login token, which wrongly prompted Max plan users to enable usage credits for Fable',
      'Fixed every Bash command failing under claude-code-action with allowed_non_write_users on GitHub-hosted runners',
      'Improved the slash-command menu rendering and reduced event-loop stalls on file-not-found suggestions and at-mention size checks',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.226',
    date: 'Aug 8, 2026',
    highlights: [
      'Bug fixes and reliability improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.225',
    date: 'Aug 7, 2026',
    highlights: [
      'Added gateway spend-limit support to the usage warning: the limit-reached message names the cap, its reset time, and the operator message (requires the gateway on 2.1.225)',
      'SendMessage can now start a conversation with your Remote Control sessions on other machines by name, instead of only replying after they message you first',
      'Fixed a transient 401 replacing a long-lived CLAUDE_CODE_OAUTH_TOKEN with a stored login short-lived token, which broke headless sessions until restart',
      'Fixed MCP OAuth servers on macOS intermittently failing with a burst of 401 errors after a keychain read timed out',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.224',
    date: 'Aug 7, 2026',
    highlights: [
      'Added self-hosted environments: claude self-hosted-runner turns your own machines or containers into a place Claude Code web, mobile, and desktop sessions can run (Team and Enterprise plans)',
      'Added cross-session SendMessage: Claude Code sessions can message each other across any of your machines, with ListAgents to discover them (macOS and Linux)',
      'Added an archive plugin source (zip over HTTPS with optional SHA-256 pinning), the crossSessionInbound/dialogExpiry settings, and sandbox credential-masking options',
      'Security: fixed long project paths resolving to another project session directory, and sandbox filesystem deny entries written with a trailing slash being silently bypassable',
    ],
    breaking: [
      'Removed the 200-subagent-per-session spawn cap; concurrency and depth limits still apply',
      'The /feedback survey transcript share now also uploads the last request model settings with your consent, including the system prompt (which carries your CLAUDE.md instructions), tool definitions, and model parameters; secrets stay redacted',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.223',
    date: 'Aug 5, 2026',
    highlights: [
      'Security: fixed a Bash permission-check bypass letting a crafted command hide parts of itself from approval, permission prompts no longer hidden by tab/invisible-Unicode padding, and workflow scripts no longer able to use dynamic import() to escape the workflow sandbox',
      'Changed /review to be an alias of /code-review, which reviews the current diff or a PR (/code-review <level> <pr#>); /code-review with no effort level now reuses the level you typed last',
      'Added owner wildcard entries ("owner/*") to strictKnownMarketplaces/blockedMarketplaces managed settings, and a /teleport hint in cloud sessions to continue locally with claude --teleport <session id>',
      'Changed CLAUDE_CODE_DISABLE_1M_CONTEXT to hold every Claude model with a native 1M window to 200K via auto-compaction, not just a fixed list',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.222',
    date: 'Aug 4, 2026',
    highlights: [
      'Security: fixed worktree-isolated sessions (and their subagents) being able to run destructive git commands against the main checkout; isolation now covers file edits and Bash in every session type',
      'Security: fixed PreToolUse auto-allow hooks bypassing tool restrictions in background agent tasks (summaries, compaction, renames)',
      'Changed Remote Control auto-start so repo-local settings can no longer turn it on (they can still turn it off); enable it at user scope via /config',
    ],
    breaking: [
      'Removed the ultraplan feature',
      'Repo-local settings (.claude/settings.json or .claude/settings.local.json) can no longer enable Remote Control auto-start; they can still disable it. Enable at user scope via /config',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.221',
    date: 'Aug 3, 2026',
    highlights: [
      'Security: fixed a Bash permission-check bypass letting zsh execute hidden commands in [[ ]] regex conditionals, plus a PowerShell path-quoting bypass on Windows; both now prompt for permission',
      '[VSCode] Added Focus view (Ctrl+Alt+F): a chat-menu toggle that hides tool activity behind an expandable per-turn summary with a live running-tool indicator',
      'Added mode: "mask" for sandbox credential files on Linux/WSL: sandboxed commands read a sentinel value while the sandbox proxy substitutes the real value on egress (macOS falls back to deny)',
      'Added a prompt-audit subcommand to the claude-api skill for auditing prompts and tool descriptions written for older models',
    ],
    breaking: [
      'Background sessions now commit and push automatically to preserve work, open a draft PR only when the task calls for one, and follow your CLAUDE.md git instructions',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.220',
    date: 'Jul 24, 2026',
    highlights: [
      'Bug fixes and reliability improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.219',
    date: 'Jul 24, 2026',
    highlights: [
      'Added Claude Opus 5 (claude-opus-5), now the default Opus model: 1M context, fast mode at $10/$50 per Mtok. Opus 4.7 leaves fast mode, so /fast covers Opus 5 and Opus 4.8',
      'Added the DirectoryAdded hook (fires after /add-dir or the SDK register_repo_root control request), sandbox.network.strictAllowlist to deny non-allowlisted hosts without prompting, and the workflowSizeGuideline settings key',
      'Subagents spawn nested subagents up to depth 3 again after nesting was disabled in 2.1.217; set CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1 to opt out, and stream-json forwards depth-2+ subagent text when --forward-subagent-text is set',
      'Added mcp_server_errors to the headless stream-json init event, plus HTTP status and error text in claude mcp list and /mcp when a server fails to connect',
    ],
    breaking: [
      'Opus 4.7 removed from fast mode; /fast applies to Opus 5 and Opus 4.8 only',
      'Dynamic workflows default to a medium size guideline (aim for fewer than 15 agents); change it with Dynamic workflow size in /config',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Claude Opus 5',
  },
  {
    version: 'v2.1.218',
    date: 'Jul 22, 2026',
    highlights: [
      '/code-review now runs as a background subagent, so review work no longer fills the conversation and stacked slash commands stay the review target',
      'Security: agent frontmatter hooks require the agent file own folder to have accepted workspace trust, so hooks no longer run from untrusted folders',
      'Fixed the left arrow key discarding the conversation with no undo, Windows paths with \\u-prefixed segments (like C:\\Users\\unicorn) being corrupted into CJK characters, and /context reporting stale pre-compact token usage',
      'Auto mode adjudicates the dangerous-rm, background-& and suspicious-Windows-path checks instead of opening permission dialogs; plan mode with auto no longer prompts for Bash the static analyzer cannot prove read-only',
    ],
    breaking: [
      'Skills with context: fork run in the background by default; opt out per skill with background: false',
      'Agent markdown files reject agent names containing :, which is reserved for plugin namespacing',
      '/deep-research starts only when invoked manually; Claude no longer launches it on its own',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.217',
    date: 'Jul 21, 2026',
    highlights: [
      'Added a cap on concurrently-running subagents (default 20, CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS) so one message cannot fan out unbounded background agents',
      'Fixed --max-budget-usd not stopping background subagents: once the cap is reached, new spawns are denied and running background agents are halted',
      'Fixed a memory leak where truncated MCP tool outputs kept the full untruncated result in memory for the rest of the session',
      'Added emoji shortcode autocomplete in the prompt input (:heart: inserts a heart), disabled with the emojiCompletionEnabled setting',
      'Security: fixed background session isolation not canonicalizing symlinked working directories, which could let sessions escape their workspace folder',
    ],
    breaking: [
      'Subagents no longer spawn nested subagents by default (restored to depth 3 in 2.1.219); set CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH to control nesting',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.216',
    date: 'Jul 20, 2026',
    highlights: [
      'Added sandbox.filesystem.disabled to skip filesystem isolation while keeping network egress control',
      'Fixed a slowdown in long sessions where message normalization cost grew quadratically with the number of turns, causing multi-second stalls and slow resumes',
      'Fixed auto mode denying commands with HTTP 401 classifier errors after the OAuth token expired or rotated mid-session',
      'Fixed AskUserQuestion telling Claude to continue when the answer asked it to wait or explain first, and Claude Code on the web re-asking the same question after an idle period',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.215',
    date: 'Jul 19, 2026',
    highlights: [
      'Claude no longer runs the /verify and /code-review skills on its own; invoke them with /verify or /code-review when you want them',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.214',
    date: 'Jul 18, 2026',
    highlights: [
      'Security: eight Bash permission-check fixes, commands over 10,000 characters now always prompt, file-descriptor redirects fail closed, zsh variable subscripts in [[ ]] prompt, and Edit(src/**)-style single-segment rules no longer auto-approve nested src/ directories anywhere in the tree',
      'Added the EndConversation tool so Claude can end sessions with highly abusive users or jailbreak attempts, plus a periodic progress heartbeat for long-running tool calls that previously went silent',
      'OpenTelemetry: added message.uuid, client_request_id, and tool_source log attributes for message-level correlation, and CLAUDE_CODE_OTEL_CONTENT_MAX_LENGTH to configure the 60 KB content truncation limit',
      'Fixed background-session lifecycle bugs: idle sessions keeping the daemon alive, completed sessions being impossible to remove via claude rm, and a displaced daemon deleting its successor control socket',
    ],
    breaking: [
      'Single-segment dir/** hook if: conditions now match only <cwd>/dir; write **/dir/** for any-depth matching (deny/ask permission rules keep their any-depth match)',
      'file commands using -m/--magic-file or -f/--files-from now require permission instead of being auto-allowed as read-only',
      'docker commands (including the Podman shim) carrying daemon-redirect flags (--url, --connection, --identity, Podman remote mode) now prompt for permission',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.212',
    date: 'Jul 16, 2026',
    highlights: [
      '/fork now copies your conversation into a new background session (its own row in claude agents) while you keep working; the in-session subagent it used to launch is now /subtask',
      'Added a session-wide WebSearch cap (CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION, default 200) and a per-session subagent-spawn cap (CLAUDE_CODE_MAX_SUBAGENTS_PER_SESSION, default 200) to stop runaway loops; /clear resets the budget',
      'MCP tool calls running longer than 2 minutes now move to the background automatically so the session stays usable (CLAUDE_CODE_MCP_AUTO_BACKGROUND_MS)',
      'Security: fixed plan mode auto-running file-modifying Bash commands without a permission prompt, and worktree creation following a committed .claude/worktrees symlink to create files outside the repository',
    ],
    breaking: [
      "Deprecated the Task tool's mode parameter (now ignored); subagents inherit the parent session's permission mode by default",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.211',
    date: 'Jul 15, 2026',
    highlights: [
      'Added --forward-subagent-text and CLAUDE_CODE_FORWARD_SUBAGENT_TEXT to include subagent text and thinking in stream-json output',
      'Security: permission previews relayed to chat channels now neutralize bidirectional-override, zero-width, and look-alike quote characters, so tool inputs cannot visually alter the approval message',
      "Security: auto mode no longer overrides a PreToolUse hook's ask decision for unsandboxed Bash; an ask now floors the decision at a prompt",
      "Fixed subagents with an explicit model override reverting to the parent's model when resumed, and nested .claude/rules/*.md loading even when setting sources exclude project settings",
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.210',
    date: 'Jul 14, 2026',
    highlights: [
      'Added a live elapsed-time counter to the collapsed tool summary line, so long-running tool calls visibly tick instead of looking stuck',
      'Security: the Agent tool is hardened against indirect prompt injection via content a subagent read, and the ultracode keyword opt-in no longer fires on non-human input such as webhook payloads and relayed PR comments',
      'Security: fixed worktree-isolated subagents being able to run git-mutating commands against the main repo checkout instead of their own worktree',
      'Auto mode: the permission classifier now defaults to Sonnet 5 for external sessions, validated on the first request and pinned for the session',
    ],
    breaking: [
      'Write(path), NotebookEdit(path), and Glob(path) permission rules now trigger a startup warning; use Edit(path) or Read(path) instead',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.209',
    date: 'Jul 14, 2026',
    highlights: [
      'Fixed /model and other dialogs being blocked in claude agents background sessions (reverts an overly broad guard)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.208',
    date: 'Jul 13, 2026',
    highlights: [
      'Added screen reader mode: opt-in plain-text rendering via claude --ax-screen-reader, CLAUDE_AX_SCREEN_READER=1, or axScreenReader: true in settings',
      'Added vimInsertModeRemaps for mapping two-key insert-mode sequences like jj to Escape, and CLAUDE_CODE_PROCESS_WRAPPER for running every Claude Code self-spawn through a corporate launcher',
      'Fixed the context window and auto-compact indicator briefly resetting to 200k after an auto-update, causing a false 100% context used when resuming long-context sessions',
      'Fixed very large markdown tables stalling rendering; tables over 200 rows now show the first 200 with a note about the remainder',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.207',
    date: 'Jul 11, 2026',
    highlights: [
      'Bedrock, Vertex AI, and Claude Platform on AWS now default to Claude Opus 4.8',
      'Fixed the terminal freezing and keystrokes lagging while streaming very long lists, tables, paragraphs, or code blocks',
      'Auto mode is now available without the CLAUDE_CODE_ENABLE_AUTO_MODE opt-in on Bedrock, Vertex AI, and Foundry (disable via disableAutoMode)',
      'Security: remote managed settings from a non-interactive run were being recorded as consented without ever showing the consent dialog, now fixed',
    ],
    breaking: [
      'Plugins: ${user_config.*} in shell-form hook/monitor/headersHelper commands is now rejected (shell-injection fix); use exec form or $CLAUDE_PLUGIN_OPTION_<KEY>',
      'Plugins: option values (pluginConfigs) are no longer read from project-level .claude/settings.json; only user, --settings, and managed settings are honored',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.206',
    date: 'Jul 9, 2026',
    highlights: [
      'Added a /doctor check that proposes trimming checked-in CLAUDE.md files by cutting content Claude can derive from the codebase',
      'Changed /commit-push-pr to auto-allow git push to the repo configured push remote (remote.pushDefault, or the sole remote), not just origin',
      'Background agents now upgrade in the background right after an update, instead of a slow stale-session upgrade on attach',
      'Improved /code-review findings quality on claude-opus-4-8 across all effort levels',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.205',
    date: 'Jul 8, 2026',
    highlights: [
      '/doctor is now a full setup checkup that can diagnose and fix issues (/checkup is its alias)',
      'Improved the agent view: rows show a colored state word and a classifier-written headline instead of raw tool call text',
      'Security: auto mode now blocks tampering with session transcript files, and asks before running rm -rf on a variable it cannot resolve',
      'Fixed --json-schema silently producing unstructured output when the schema was invalid, and schemas using the format keyword being rejected',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.204',
    date: 'Jul 8, 2026',
    highlights: [
      'Fixed hook events not streaming during SessionStart hooks in headless sessions, which could cause remote workers to be idle-reaped mid-hook',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.203',
    date: 'Jul 7, 2026',
    highlights: [
      'Added a warning when your login is about to expire, plus a grey pause badge in the footer for manual permission mode',
      'Fixed background-agent stability: macOS 15-20s stall on open/switch, sessions going permanently unresponsive on stale daemon tokens, crash-looping on deleted working directories, a silent auto-upgrade failure that killed every running session',
      'Fixed worktree-isolated subagents sometimes running shell commands in the parent checkout instead of their own worktree',
      'Reduced binary size by ~7 MB and startup memory by ~7 MB by loading a large bundled dependency lazily',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.202',
    date: 'Jul 6, 2026',
    highlights: [
      'Added a Dynamic workflow size setting in /config for controlling how large Claude generally makes dynamic workflows',
      'Added workflow.run_id and workflow.name OpenTelemetry attributes so a workflow run can be reconstructed from OTel data',
      'Fixed images and files sent from the Remote Control mobile/web app without a caption being silently dropped',
      'Changed /review <pr> back to a fast single-pass review; use /code-review <level> <pr#> for the multi-agent review',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.201',
    date: 'Jul 3, 2026',
    highlights: [
      'Claude Sonnet 5 sessions no longer use the mid-conversation system role for harness reminders',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.200',
    date: 'Jul 3, 2026',
    highlights: [
      '⭐ AskUserQuestion dialogs no longer auto-continue by default; opt into an idle timeout via /config',
      'Changed the "default" permission mode to "Manual" across CLI, VS Code, and JetBrains; --permission-mode manual accepted alongside default',
      'Fixed background sessions silently stopping mid-turn after sleep/wake, and never restarting after a crash left a stale daemon.lock',
      'Fixed project-scoped plugins not loading correctly from git worktrees of the same repository',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Manual permission mode',
  },
  {
    version: 'v2.1.199',
    date: 'Jul 2, 2026',
    highlights: [
      'Stacked slash-skill invocations like /skill-a /skill-b now load all leading skills (up to 5), not just the first',
      'Transient server rate-limit errors (429s unrelated to usage limit) now retried automatically with backoff for subscribers; CLAUDE_CODE_RETRY_WATCHDOG raises default retries to 300 and lifts the CLAUDE_CODE_MAX_RETRIES cap',
      'Fixed streaming responses discarded on mid-stream server errors (partial output now kept); subagents cut off by rate limits now return partial work to the parent; API errors in subagents reported instead of shown as success',
      'Fixed the Linux background-agent daemon killing itself and all agents every ~50s after an unclean shutdown; SSL certificate errors now fail immediately with actionable guidance',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.198',
    date: 'Jul 1, 2026',
    highlights: [
      '⭐ Subagents now run in the background by default: Claude keeps working while they run and is notified when they finish',
      '⭐ Claude in Chrome is now generally available',
      'Background agents launched from claude agents now commit, push, and open a draft PR when finishing code work; new Notification hook events agent_needs_input / agent_completed',
      'Explore agent now inherits the session model (capped at Opus) instead of Haiku; subagents and compaction inherit extended thinking config; removed the /agents wizard',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Background subagents + Chrome GA',
  },
  {
    version: 'v2.1.197',
    date: 'Jun 30, 2026',
    highlights: [
      '⭐ Introducing Claude Sonnet 5: now the default model in Claude Code, with a native 1M-token context window and promotional pricing of $2/$10 per Mtok through August 31',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Claude Sonnet 5',
  },
  {
    version: 'v2.1.196',
    date: 'Jun 29, 2026',
    highlights: [
      'Added organization default models (shows as "Org default" or "Role default" in /model); readable default session names; clickable file attachments in chat (Cmd/Ctrl-click reveals in Finder/Explorer)',
      'Security: claude mcp list/get no longer spawn .mcp.json servers self-approved by a committed .claude/settings.json; untrusted workspaces show pending approval',
      'Fixed waking a background job permanently deleting its conversation on a transcript misread; rate-limit warning flicker/over-counting; duplicate recap lines after StructuredOutput retry',
      'Improved background session reliability across process stop/restart/update; /code-review merged five cleanup finders (~25% token reduction); streaming idle watchdog on by default',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.195',
    date: 'Jun 26, 2026',
    highlights: [
      'Fixed hook matchers with hyphenated identifiers (e.g. code-reviewer, mcp__brave-search) accidentally substring-matching; use mcp__brave-search__.* to match all tools from a server',
      'Fixed voice dictation on macOS (silence after input device change) and auto-submit for languages without spaces (Japanese, Chinese, Thai)',
      'Fixed background agent daemon socket failures, blank screen on crash restart, jobs disappearing when written by newer version',
      'Added CLAUDE_CODE_DISABLE_MOUSE_CLICKS; Remote session startup shows provisioning checklist',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.193',
    date: 'Jun 25, 2026',
    highlights: [
      '⭐ claude_code.assistant_response OpenTelemetry event logs model responses; set OTEL_LOG_ASSISTANT_RESPONSES=0 if you log prompts and want to exclude responses',
      'autoMode.classifyAllShell routes all Bash/PowerShell through auto-mode classifier; denial reasons shown in transcript, toast, and /permissions',
      'Live file path autocomplete in bash mode (!); startup notice when MCP servers need auth',
      'Automatic memory-pressure reaping for idle background shell commands (disable: CLAUDE_CODE_DISABLE_BG_SHELL_PRESSURE_REAP=1)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.191',
    date: 'Jun 24, 2026',
    highlights: [
      '⭐ /rewind now works after /clear to resume a conversation from before the clear',
      'Reduced CPU usage during streaming by ~37% by coalescing text updates to 100ms intervals',
      'MCP server reliability: capability discovery retries transient errors; OAuth headless paste-URL fallback; HTTP 404 errors show URL',
      'Fixed background agents resurrecting after stop; 20+ bug fixes including scroll jump and welcome splash overflow',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.190',
    date: 'Jun 24, 2026',
    highlights: [
      'Bug fixes and reliability improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.187',
    date: 'Jun 23, 2026',
    highlights: [
      '⭐ sandbox.credentials setting blocks sandboxed commands from reading credential files and secret environment variables',
      '⭐ Org-configured model restrictions enforced in model picker, --model, /model, and ANTHROPIC_MODEL with explanatory message',
      'Fixed remote MCP tool calls hanging indefinitely; now abort after 5 min with error (override: CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT)',
      'Fixed --resume failing after no-model -p runs; fixed structured output looping; 15+ bug fixes',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.186',
    date: 'Jun 23, 2026',
    highlights: [
      '⭐ `claude mcp login/logout <name>` authenticates MCP servers from the CLI without the interactive /mcp menu; --no-browser flag for SSH sessions',
      '`!` bash commands now auto-trigger Claude to respond to output; opt-out via "respondToBashCommands": false in settings.json',
      'Background subagents surface permission prompts in main session instead of auto-denying; dialog shows which agent is asking',
      'Fixed Agent(type) deny rules and Agent(x,y) allowed-types restrictions not enforced for named subagent spawns; 25+ bug fixes',
    ],
  },
  {
    version: 'v2.1.185',
    date: 'Jun 22, 2026',
    highlights: [
      'Improved stream-stall hint: reads "Waiting for API response · will retry in …" (was "No response from API · Retrying in …"), triggers after 20s instead of 10s',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.183',
    date: 'Jun 19, 2026',
    highlights: [
      '⭐ Auto mode safety: destructive git ops (reset --hard, checkout -- ., clean -fd) and git commit --amend and terraform/pulumi/cdk destroy are blocked unless explicitly requested',
      'Model deprecation warnings on stderr in print mode (-p) and for models set in agent frontmatter',
      '`attribution.sessionUrl` setting omits the claude.ai session link from commits and PRs in web/Remote Control sessions',
      '10+ bug fixes: thinking 400 errors on subagent spawns, WebSearch empty in subagents, tmux pane launch failures',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.181',
    date: 'Jun 18, 2026',
    highlights: [
      '⭐ `/config key=value` syntax sets any setting inline from the prompt (e.g. `/config thinking=false`), works in interactive, -p, and Remote Control',
      '`sandbox.allowAppleEvents` opt-in for macOS sandboxed commands',
      'Improved streaming: long paragraphs appear line-by-line instead of waiting for the first line break',
      'Improved subagent panel: idle agents auto-hide after 30s, list caps at 5 rows with scroll hints; 30+ bug fixes',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.179',
    date: 'Jun 17, 2026',
    highlights: [
      'Fixed mid-stream connection drops: partial responses preserved, spinner no longer stuck at "running tool"',
      'Fixed mouse-wheel scrolling in WSL2 under Windows Terminal and VS Code (regression in 2.1.172)',
      '6+ bug fixes: sandbox denyRead/allowRead glob performance, feedback survey rating, welcome banner stacking, Ctrl+O subagent transcript, prompt focus',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.178',
    date: 'Jun 17, 2026',
    highlights: [
      '⭐ Tool(param:value) syntax for permission rules to match tool input parameters, e.g. Agent(model:opus) to block Opus subagents',
      'Nested .claude/skills directories load when working on files there; directory-qualified names on clash prevent conflicts',
      'Improved auto mode: subagent spawns evaluated by classifier before launch',
      '10+ bug fixes: subagent transcript, compaction fallback model, stale auth credentials, MCP disallowedTools server specs, vim undo',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.176',
    date: 'Jun 15, 2026',
    highlights: [
      '⭐ Session titles generated in the language of your conversation; `language` setting pins a specific language',
      '`footerLinksRegexes` setting: regex-matched link badges in the footer row',
      'Improved Bedrock credential caching: cached until Expiration instead of fixed 1 hour',
      '15+ bug fixes: availableModels alias enforcement, Fable 5 auto mode fallback, hook if path conditions, Linux sandbox symlink, tmux clipboard, Remote Control model switch',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.175',
    date: 'Jun 15, 2026',
    highlights: [
      '⭐ `enforceAvailableModels` managed setting: constrains Default model to allowlist; blocks user/project settings from widening a managed list',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.174',
    date: 'Jun 15, 2026',
    highlights: [
      '`wheelScrollAccelerationEnabled` setting to disable mouse-wheel scroll acceleration in fullscreen mode',
      'Fixed /model picker hiding the model family that Default resolves to (Opus/Sonnet row visible per plan type)',
      '[VSCode] Usage attribution in /usage dialog: cache misses, long context, subagents, per-skill/agent/plugin/MCP breakdowns',
      '8+ bug fixes: Fable 5 billing banner, Bedrock GovCloud prefix, background session env inheritance, exit pause on macOS/Linux',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.173',
    date: 'Jun 11, 2026',
    highlights: [
      'Fixed Fable 5 model names with [1m] suffix not normalized (1M context included by default)',
      'Fixed spurious "sandbox dependencies missing" startup warning on Windows',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.172',
    date: 'Jun 11, 2026',
    highlights: [
      '⭐ Sub-agents can now spawn their own sub-agents (up to 5 levels deep)',
      'Amazon Bedrock reads AWS region from ~/.aws config files when AWS_REGION not set',
      'Search bar added when browsing marketplace plugins in /plugin',
      '20+ bug fixes: 1M context stuck, model picker availableModels issues, permission rule wildcards, VS Code PowerShell rendering',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.170',
    date: 'Jun 9, 2026',
    highlights: [
      '⭐ Claude Fable 5 (Mythos-class model) now available',
      'Fixed transcript saving from VS Code integrated terminal sessions',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Fable 5',
  },
  {
    version: 'v2.1.169',
    date: 'Jun 9, 2026',
    highlights: [
      '⭐ --safe-mode flag: start with all customizations disabled for troubleshooting',
      '⭐ /cd command: change working directory mid-session without breaking prompt cache',
      'disableBundledSkills setting to hide built-in skills, workflows, and slash commands',
      '15+ bug fixes: enterprise MCP policy enforcement, macOS UI stall, Windows Git popup, agents --json',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.168',
    date: 'Jun 6, 2026',
    highlights: ['Bug fixes and reliability improvements'],
  },
  {
    version: 'v2.1.167',
    date: 'Jun 6, 2026',
    highlights: ['Bug fixes and reliability improvements'],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.166',
    date: 'Jun 6, 2026',
    highlights: [
      '`fallbackModel` setting: up to 3 fallback models tried in order when primary is overloaded or unavailable; `--fallback-model` works in interactive sessions too',
      'Glob patterns in deny rule tool-name position (`"*"` denies all tools); hardened `SendMessage`: relayed messages no longer carry user authority',
      '`MAX_THINKING_TOKENS=0`, `--thinking disabled`, and per-model toggle now disable thinking on models that think by default via Claude API',
      '15+ bug fixes: JetBrains 2026.1+ flickering, Kitty protocol Shift+non-ASCII input, PowerShell hang, orphaned `--bg-pty-host` CPU spin',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.165',
    date: 'Jun 5, 2026',
    highlights: ['Bug fixes and reliability improvements'],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.163',
    date: 'Jun 4, 2026',
    highlights: [
      '`requiredMinimumVersion`/`requiredMaximumVersion` managed settings: Claude Code refuses to start outside the allowed version range',
      '`/plugin list` with `--enabled`/`--disabled` filters; Stop/SubagentStop hooks can return `additionalContext` to continue the turn',
      'Skills: `\\$` escape for literal `$` in command bodies; stdio MCPs receive `CLAUDE_CODE_SESSION_ID` on `--resume`',
      '10+ bug fixes: `claude -p` background hang, bazel/EDR bash regression, Windows EEXIST fix, managed settings on fresh config',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.162',
    date: 'Jun 3, 2026',
    highlights: [
      '`claude agents --json` now includes `waitingFor` showing what a waiting session is blocked on (e.g. permission prompt)',
      'Clicking a slash command fills it into the prompt instead of running immediately; press Enter to run',
      'Remote Control shows as a persistent footer pill; Windsurf renamed to Devin Desktop in `/ide`, `/terminal-setup`, `/scroll-speed`',
      'Quieter startup: notices group by severity, session info and announcements share a single line; 25+ bug fixes',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.161',
    date: 'Jun 2, 2026',
    highlights: [
      '`OTEL_RESOURCE_ATTRIBUTES` values included as labels on metric datapoints for custom dimensions (team, repo)',
      '`claude agents` rows show `done/total` for fanned-out work; `/mcp` collapses unused claude.ai connectors',
      'Parallel tool calls: failed Bash no longer cancels other calls in the same batch',
      '20+ bug fixes: managed-settings policies fix for third-party providers, MCP secrets no longer printed to terminal, `isolation: worktree` in background sessions fixed',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.160',
    date: 'Jun 1, 2026',
    highlights: [
      '⭐ Renamed dynamic-workflow trigger keyword from `workflow` to `ultracode` (violet shimmer in prompt); asking in your own words still works',
      'Security: added prompt before writing to shell startup files (`.zshenv`, `.zlogin`) and `~/.config/git/`; `acceptEdits` mode prompts before build-tool config files',
      'Edit no longer requires separate Read after single-file `grep`/`egrep`/`fgrep`',
      'Removed `CLAUDE_CODE_OPUS_4_6_FAST_MODE_OVERRIDE` (deprecated in 2.1.154, now no-op); JetBrains plugin suggestion removed from startup; 20+ bug fixes',
    ],
    breaking: ['`workflow` keyword no longer triggers dynamic workflows; use `ultracode` instead'],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.159',
    date: 'May 31, 2026',
    highlights: [
      'Internal infrastructure improvements (no user-facing changes)',
    ],
  },
  {
    version: 'v2.1.158',
    date: 'May 30, 2026',
    highlights: [
      '⭐ Auto mode now available on Bedrock, Vertex, and Foundry for Opus 4.7 and Opus 4.8; opt in with `CLAUDE_CODE_ENABLE_AUTO_MODE=1`',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.157',
    date: 'May 29, 2026',
    highlights: [
      '⭐ Plugins in `.claude/skills` directories auto-load without marketplace required; `claude plugin init <name>` scaffolds new plugins',
      'Autocomplete for `/plugin` arguments; `agent` field in `settings.json` honored for dispatched sessions with `--agent <name>` override; `EnterWorktree` switches between worktrees mid-session',
      '20+ bug fixes: corrupted images no longer crash requests, sandbox network prompts fixed in desktop/IDE/SDK auto mode, `--resume` improvements, WSL image paste fixes, right-click paste duplicate, long conversation performance improved',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.156',
    date: 'May 28, 2026',
    highlights: [
      'Fixed Opus 4.8 thinking blocks being modified, which was causing API errors',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.154',
    date: 'May 28, 2026',
    highlights: [
      '⭐ Opus 4.8 with high effort default; `/effort xhigh` for hardest tasks; fast mode at 2x rate / 2.5x speed',
      '⭐ Dynamic workflows: Claude orchestrates tens to hundreds of background agents in one session; run `/workflows` to monitor',
      'Lean system prompt default for all models except Haiku/Sonnet/Opus 4.7+; `/simplify` reworked to cleanup-only (reuse/simplification/efficiency/altitude); `! <command>` in claude agents runs background shell sessions',
      'Streaming tool execution always-on including Bedrock/Vertex/Foundry; plugin `defaultEnabled: false` option; 30+ bug fixes',
    ],
    breaking: [
      '`CLAUDE_CODE_OPUS_4_6_FAST_MODE_OVERRIDE` deprecated (removed 2026-06-01); use `/model claude-opus-4-6[1m]` then `/fast on`',
      '`/simplify` now runs cleanup-only review instead of full code-review fix',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.153',
    date: 'May 28, 2026',
    highlights: [
      '`/model` now saves as default for new sessions (IDE parity); press `s` in the picker to switch current session only',
      '`skipLfs` for plugin marketplace git sources; status line commands get `COLUMNS`/`LINES` env vars; `claude agents` autocomplete includes built-in skills + slash commands; PR column shows `PR #N` / `N PRs`',
      '25+ bug fixes: stateful MCP reconnect loop (regression 2.1.147), API gateway credential leak, subagent MCP ignoring enterprise policies, Agent tool worktree silently discarding outputs, Windows installer false success',
    ],
    breaking: ['`modelPicker:setAsDefault` keybinding renamed to `modelPicker:thisSessionOnly` in keybindings.json'],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.152',
    date: 'May 27, 2026',
    highlights: [
      '`/code-review --fix` applies review findings to working tree after review; `/simplify` now invokes `/code-review --fix`',
      'Skills/commands can set `disallowed-tools` frontmatter to remove tools while the skill is active; `/reload-skills` re-scans directories without restart',
      'New `MessageDisplay` hook event to transform or hide assistant message text',
      'Auto mode no longer requires opt-in; `--fallback-model` for session-level fallback; `SessionStart` can set session title + trigger skill reload; 35+ bug fixes',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.150',
    date: 'May 23, 2026',
    highlights: [
      'Internal infrastructure improvements (no user-facing changes)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.149',
    date: 'May 23, 2026',
    highlights: [
      '/usage per-category breakdown: skills, subagents, plugins, and per-MCP-server cost',
      'Markdown GFM task list checkboxes (- [ ]/- [x]) now render natively',
      'Security: PowerShell cd permission bypass fixed + sandbox worktree write allowlist corrected',
      'Enterprise: allowAllClaudeAiMcps managed setting for claude.ai cloud MCP connectors',
      '20+ bug fixes: /diff keyboard scrolling, transcript view freeze, slash-command arg hints, /insights crash',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.148',
    date: 'May 22, 2026',
    highlights: [
      'Hotfix: Bash tool returning exit code 127 on every command (regression from 2.1.147)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.147',
    date: 'May 22, 2026',
    highlights: [
      '⭐ Pinned background sessions (<code>Ctrl+T</code> in <code>claude agents</code>): stay alive when idle, auto-restart on CC updates, shed under memory pressure only after non-pinned sessions',
      '<code>/code-review --comment</code>: post findings as inline GitHub PR comments',
      'Improved auto-updater: retries transient network failures, reports specific error categories and OS error codes, shows current version on failure',
      'Bug fixes: prompt history no consecutive duplicates, PowerShell hook <code>if</code> conditions matching, pasted text <code>[Pasted text #N]</code> placeholder, plugin component counts doubled, slash commands + tab/newline treated as unknown, 25+ additional fixes',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.146',
    date: 'May 21, 2026',
    highlights: [
      '⭐ <code>/simplify</code> renamed to <code>/code-review</code> with optional effort level (e.g. <code>/code-review high</code>)',
      'Auto mode no longer suppresses <code>AskUserQuestion</code> when the user or a skill explicitly relies on it',
      'Bug fixes: Windows PowerShell "command line is invalid" regression (2.1.124), MCP paginated resources/prompts, <code>/background</code> refusing skill-only commands, backgrounded sessions re-prompting for already-granted permissions, 15+ total',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.145',
    date: 'May 20, 2026',
    highlights: [
      '⭐ <code>claude agents --json</code>: list live sessions as JSON for scripting (tmux-resurrect, status bars, session pickers)',
      '⭐ <code>/plugin</code> Discover/Browse now previews commands, agents, skills, hooks, MCP/LSP before installation; tab title shows awaiting-input count',
      'Security fix: permission-prompt bypass for bare variable assignments to non-allowlisted env vars in Bash now requires explicit approval',
      'Bug fixes: MCP paginated resources/templates/prompts, Read tool truncates instead of hard error, <code>/review</code> GraphQL fix, task list ordering, agent team non-ASCII names',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.144',
    date: 'May 19, 2026',
    highlights: [
      '⭐ <code>/resume</code> now lists background sessions (started via <code>--bg</code> or agent view) alongside interactive ones, marked with <code>bg</code>',
      '⭐ <code>/model</code> is now session-only by default: press <code>d</code> in the picker to set a default model for new sessions',
      '"extra usage" renamed to "usage credits" across CLI; <code>/extra-usage</code> → <code>/usage-credits</code> (old name still works)',
      'Bug fixes: 75s startup hang on unreachable API (now 15s timeout), terminal rendering corruption, macOS Full Disk Access crash, MCP paginated <code>tools/list</code>, 40+ total',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.143',
    date: 'May 16, 2026',
    highlights: [
      '⭐ Plugin dependency enforcement: <code>claude plugin disable</code> refuses when another enabled plugin depends on the target (with disable-chain hint); <code>enable</code> force-enables transitive deps',
      '⭐ Projected context cost (per-turn and per-invocation token estimates) added to the <code>/plugin</code> marketplace browse pane',
      '<code>worktree.bgIsolation: "none"</code>: background sessions edit working copy directly without <code>EnterWorktree</code>',
      'Bug fixes: stop hook block loop (warns after 8 blocks), Esc/Ctrl+C cancels <code>/loop</code> wakeup, background sessions preserve model+effort after idle wake',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.142',
    date: 'May 15, 2026',
    highlights: [
      '⭐ Fast mode now uses Opus 4.7 by default (was Opus 4.6): set <code>CLAUDE_CODE_OPUS_4_6_FAST_MODE_OVERRIDE=1</code> to pin to 4.6',
      '⭐ New <code>claude agents</code> dispatch flags: <code>--add-dir</code>, <code>--settings</code>, <code>--mcp-config</code>, <code>--model</code>, <code>--effort</code>, <code>--permission-mode</code> and more',
      'Plugins with root-level <code>SKILL.md</code> and no <code>skills/</code> subdirectory now surface as a skill; <code>/plugin</code> shows LSP servers',
      'Bug fixes: <code>MCP_TOOL_TIMEOUT</code> now raises per-request fetch timeout, daemon exits cleanly after <code>brew upgrade</code>, background worktree recognition',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Fast Mode Opus 4.7',
  },
  {
    version: 'v2.1.141',
    date: 'May 14, 2026',
    highlights: [
      '⭐ Hook <code>terminalSequence</code> output field: emit desktop notifications, window titles, and bells from hooks without a controlling terminal',
      '⭐ <code>claude agents --cwd &lt;path&gt;</code> scopes session list to a directory; agents with lingering shells move to Completed',
      'Rewind "Summarize up to here": compress earlier context; <code>/bg</code> preserves permission mode; spinner warms amber after 10s',
      '50+ bug fixes: Bedrock cross-account auth, MCP 403 needs-auth hint, Remote Control token rotation race, vim Ctrl+C, markdown table regression',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.140',
    date: 'May 13, 2026',
    highlights: [
      'Agent tool <code>subagent_type</code> matching now case- and separator-insensitive (<code>"Code Reviewer"</code> resolves to <code>code-reviewer</code>)',
      'Plugins warn when a default component folder is silently ignored due to <code>plugin.json</code> key conflict',
      'Bug fixes: <code>/goal</code> hang with <code>disableAllHooks</code>, symlinked settings hot-reload regression, <code>claude --bg</code> connection drop',
    ],
  },
  {
    version: 'v2.1.139',
    date: 'May 12, 2026',
    highlights: [
      '⭐ Agent view (Research Preview): <code>claude agents</code> lists all sessions: running, blocked on you, or done',
      '⭐ <code>/goal</code> command: set a completion condition; Claude works across turns with live elapsed/turns/tokens overlay',
      'Hook <code>args: string[]</code> exec form (no shell spawning) + <code>continueOnBlock</code> for PostToolUse',
      '40+ bug fixes: auth deadlock, <code>autoAllowBashIfSandboxed</code> shell expansion, MCP SSE 16MB cap, Skill wildcard prefix match',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'Agent View',
  },
  {
    version: 'v2.1.138',
    date: 'May 11, 2026',
    highlights: [
      'Internal fixes',
    ],
  },
  {
    version: 'v2.1.137',
    date: 'May 11, 2026',
    highlights: [
      '[VSCode] Fixed extension failing to activate on Windows',
    ],
  },
  {
    version: 'v2.1.136',
    date: 'May 11, 2026',
    highlights: [
      '⭐ <code>settings.autoMode.hard_deny</code>: auto mode classifier rules that block unconditionally regardless of user intent or allow exceptions',
      '<code>CLAUDE_CODE_ENABLE_FEEDBACK_SURVEY_FOR_OTEL</code> to re-enable session quality survey for enterprises capturing responses via OpenTelemetry',
      'Fixed MCP servers disappearing after <code>/clear</code> in VS Code/JetBrains/Agent SDK; MCP OAuth concurrent refresh token race fixed (no more daily re-auth for multi-server users)',
      '40+ UI/terminal fixes: plan mode write blocking, extended thinking redacted-block API 400 fix, <code>--resume</code> with underscores in project path, WSL2 image paste via PowerShell fallback',
    ],
  },
  {
    version: 'v2.1.133',
    date: 'May 8, 2026',
    highlights: [
      '⭐ <code>worktree.baseRef</code> setting (<code>fresh</code> | <code>head</code>): <code>fresh</code> (default) branches from <code>origin/&lt;default&gt;</code>; set <code>head</code> to keep local HEAD with unpushed commits. <strong>Note:</strong> reverts 2.1.128 behavior: set <code>worktree.baseRef: "head"</code> to restore it',
      'Hooks receive active effort level via <code>effort.level</code> JSON field and <code>$CLAUDE_EFFORT</code> env var in Bash subcommands',
      'Fixed subagents not discovering project/user/plugin skills via Skill tool',
      'Fixed parallel sessions dead-ending at 401 after refresh-token race; <code>HTTP(S)_PROXY</code>/<code>NO_PROXY</code>/mTLS now respected for full MCP OAuth flow',
    ],
    breaking: ['<code>worktree.baseRef</code> defaults to <code>fresh</code> (branches from <code>origin/&lt;default&gt;</code>), reverting 2.1.128: set <code>worktree.baseRef: "head"</code> to keep local HEAD'],
  },
  {
    version: 'v2.1.132',
    date: 'May 8, 2026',
    highlights: [
      '<code>CLAUDE_CODE_SESSION_ID</code> env var now passed to Bash tool subprocess environment (matches <code>session_id</code> in hook JSON input)',
      '<code>CLAUDE_CODE_DISABLE_ALTERNATE_SCREEN=1</code> to opt out of the fullscreen alternate-screen renderer and keep output in native scrollback',
      'Fixed unbounded memory growth (10GB+ RSS) when a stdio MCP server writes non-protocol data to stdout',
      '20+ terminal/TUI/MCP fixes: SIGINT graceful shutdown, <code>--resume</code> emoji crash, fullscreen blank after sleep, JetBrains scroll runaway, mouse wheel speed in Cursor/VS Code, pasting <code>/</code> swallow, statusline context token counts, Alt+T on macOS, MCP <code>tools/list</code> failure silent 0-tools',
    ],
  },
  {
    version: 'v2.1.131',
    date: 'May 6, 2026',
    highlights: [
      'Fixed VS Code extension failing to activate on Windows (hardcoded <code>createRequire</code> build path in bundled SDK)',
      'Fixed Mantle endpoint authentication failing with missing <code>x-api-key</code> header',
    ],
  },
  {
    version: 'v2.1.129',
    date: 'May 6, 2026',
    highlights: [
      '<code>--plugin-url &lt;url&gt;</code> flag to fetch a plugin <code>.zip</code> archive from URL for the current session; <code>CLAUDE_CODE_PACKAGE_MANAGER_AUTO_UPDATE</code> for Homebrew/WinGet auto-upgrade with restart prompt',
      'Ctrl+R history picker restored to all-projects default (pre-2.1.124 behavior): press Ctrl+S to narrow to current project or session; <code>skillOverrides</code> setting now works',
      'Gateway <code>/v1/models</code> discovery now opt-in via <code>CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1</code>; third-party deployments no longer see first-party spinner tips',
      '20+ bug fixes: 1h prompt cache TTL downgrade, OAuth refresh race after sleep, <code>Bash(mkdir *)</code> allow rules, <code>/context</code> wasting ~1.6k tokens, <code>/clear</code> tab title reset, agent panel hidden regression, <code>Bash(touch *)</code> allow rules',
    ],
  },
  {
    version: 'v2.1.128',
    date: 'May 5, 2026',
    highlights: [
      '<code>EnterWorktree</code> now creates branch from local HEAD: unpushed commits no longer dropped; <code>--plugin-dir</code> accepts <code>.zip</code> plugin archives',
      '<code>--channels</code> works with console (API key) auth; <code>/mcp</code> shows tool count per server and flags 0-tool servers',
      'Parallel bash tool call fix: a failing read-only command no longer cancels sibling calls; sub-agent summaries now include prompt cache (~3x <code>cache_creation</code> reduction)',
      '35+ bug fixes: 1M-context false "Prompt is too long", MCP stdio corrupted args with spaces, MCP images dropped on structured+content blocks, clipboard whitespace in code blocks',
    ],
  },
  {
    version: 'v2.1.126',
    date: 'May 1, 2026',
    highlights: [
      '⭐ <code>/model</code> picker lists models from your gateway\'s <code>/v1/models</code> endpoint when <code>ANTHROPIC_BASE_URL</code> points at a compatible gateway',
      '⭐ <code>claude project purge [path]</code>: delete all Claude Code state for a project (transcripts, tasks, history, config entry); supports <code>--dry-run</code>, <code>-y</code>, <code>-i</code>, <code>--all</code>',
      '<code>claude auth login</code> accepts pasted OAuth code when browser callback can\'t reach localhost (WSL2, SSH, containers); Windows PowerShell 7 now detected + primary shell',
      'Security: Fixed <code>allowManagedDomainsOnly</code>/<code>allowManagedReadPathsOnly</code> ignored when higher-priority settings lacked sandbox block; 40+ bug fixes (image paste crash >2000px, Stream idle timeout after sleep, CJK text on Windows, OAuth timeout, Agent SDK hang)',
    ],
  },
  {
    version: 'v2.1.123',
    date: 'Apr 29, 2026',
    highlights: [
      'Fixed OAuth authentication failing with 401 retry loop when <code>CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1</code> is set',
    ],
  },
  {
    version: 'v2.1.122',
    date: 'Apr 28, 2026',
    highlights: [
      '⭐ <code>ANTHROPIC_BEDROCK_SERVICE_TIER</code> env var to select Bedrock service tier (<code>default</code>/<code>flex</code>/<code>priority</code>) via <code>X-Amzn-Bedrock-Service-Tier</code> header',
      'Pasting a PR URL into <code>/resume</code> search finds the session that created it (GitHub, GitLab, Bitbucket, GitHub Enterprise)',
      'Fixes: Vertex AI/Bedrock <code>output_config</code> errors, image resize corrected (2576→2000px max), remote control idle redraw flood, <code>!exit</code>/<code>!quit</code> bash mode crash, <code>ToolSearch</code> missing late-connecting MCP tools',
    ],
  },
  {
    version: 'v2.1.121',
    date: 'Apr 27, 2026',
    highlights: [
      '⭐ <code>alwaysLoad</code> MCP server config option: tools skip tool-search deferral and are always available',
      '⭐ <code>claude plugin prune</code> removes orphaned auto-installed plugin deps; <code>PostToolUse</code> hooks can now replace output for all tools (previously MCP-only)',
      'Type-to-filter search in <code>/skills</code>; MCP servers auto-retry 3x on startup; <code>--dangerously-skip-permissions</code> skips <code>.claude/</code> dirs',
      'Critical fixes: unbounded memory growth (multi-GB RSS) with images; <code>/usage</code> memory leak (~2GB); Bash tool unusable when start dir deleted; <code>--resume</code> crash on corrupted sessions',
    ],
  },
  {
    version: 'v2.1.120',
    date: 'Apr 24, 2026',
    highlights: [
      '⭐ Windows: Git for Windows (Git Bash) no longer required: PowerShell used as shell tool when absent',
      '⭐ <code>claude ultrareview [target]</code> subcommand for non-interactive CI/script use (<code>--json</code> for raw output)',
      'Skills can reference effort level with <code>${CLAUDE_EFFORT}</code>; <code>AI_AGENT</code> env var for <code>gh</code> traffic attribution',
      'Fixes: Esc during stdio MCP call closing server (regression 2.1.105), <code>/rewind</code> keyboard input after <code>--resume</code>, scrollback duplication, false-positive <code>rm</code> permission prompts in auto mode',
    ],
  },
  {
    version: 'v2.1.119',
    date: 'Apr 24, 2026',
    highlights: [
      '⭐ <code>/config</code> settings (theme, editor mode, verbose) now persist to <code>~/.claude/settings.json</code> and participate in project/local/policy override precedence',
      '⭐ <code>--from-pr</code> now accepts GitLab merge-request, Bitbucket pull-request, and GitHub Enterprise PR URLs',
      '<code>--print</code> honors agent <code>tools:</code>/<code>disallowedTools:</code> frontmatter; <code>--agent</code> honors <code>permissionMode</code>; PowerShell auto-approve; <code>PostToolUse</code> hooks include <code>duration_ms</code>',
      'Security: <code>blockedMarketplaces</code> enforces <code>hostPattern</code>/<code>pathPattern</code>; <code>prUrlTemplate</code> setting; 30+ bug fixes including CRLF paste, Glob/Grep on macOS, <code>/plan</code> mode fix, <code>TaskList</code> ordering, stale worktree reuse',
    ],
  },
  {
    version: 'v2.1.118',
    date: 'Apr 23, 2026',
    highlights: [
      '⭐ Vim visual mode (<code>v</code>) and visual-line mode (<code>V</code>) with selection, operators, and visual feedback',
      '⭐ <code>/cost</code> and <code>/stats</code> merged into <code>/usage</code>: both remain as typing shortcuts that open the relevant tab',
      '⭐ Custom named themes from <code>/theme</code> or hand-edit JSON in <code>~/.claude/themes/</code>; plugins can ship themes via <code>themes/</code> directory',
      'Hooks can invoke MCP tools directly via <code>type: "mcp_tool"</code>; <code>DISABLE_UPDATES</code> env var; <code>wslInheritsWindowsSettings</code> policy; 15+ bug fixes',
    ],
  },
  {
    version: 'v2.1.117',
    date: 'Apr 22, 2026',
    highlights: [
      '⭐ Default effort changed to <code>high</code> for Pro/Max subscribers on Opus 4.6 and Sonnet 4.6 (was <code>medium</code>)',
      '⭐ Fixed Opus 4.7 sessions showing inflated <code>/context</code> percentages and autocompacting too early: was computing against 200K instead of native 1M context window',
      'Native macOS/Linux builds: Glob and Grep tools replaced by embedded <code>bfs</code> and <code>ugrep</code>: faster searches without extra tool round-trip (Windows/npm unchanged)',
      '<code>/model</code> selections persist across restarts; startup header shows model source pin; plugin dependency fixes; 15+ bug fixes',
    ],
  },
  {
    version: 'v2.1.116',
    date: 'Apr 21, 2026',
    highlights: [
      '⭐ <code>/resume</code> up to 67% faster on large sessions (40MB+); handles sessions with many dead-fork entries more efficiently',
      'Thinking spinner shows inline progress: "still thinking", "thinking more", "almost done thinking": replaces the separate hint row',
      'Security: sandbox auto-allow no longer bypasses the dangerous-path check for <code>rm</code>/<code>rmdir</code> targeting <code>/</code>, <code>$HOME</code>, or critical system directories',
      'Agent frontmatter <code>hooks:</code> now fire when running as main-thread agent via <code>--agent</code>; <code>/config</code> search matches option values; many terminal, scrolling, and UI bug fixes',
    ],
  },
  {
    version: 'v2.1.114',
    date: 'Apr 18, 2026',
    highlights: [
      'Fixed crash in permission dialog when an agent teams teammate requested tool permission',
    ],
  },
  {
    version: 'v2.1.113',
    date: 'Apr 18, 2026',
    highlights: [
      '⭐ CLI now spawns a native Claude Code binary via per-platform optional dependency instead of bundled JavaScript',
      '⭐ <code>sandbox.network.deniedDomains</code> setting: block specific domains even when a wildcard <code>allowedDomains</code> would permit them',
      'Security hardening: macOS <code>/private/{etc,var,tmp,home}</code> paths flagged for <code>Bash(rm:*)</code> rules; deny rules match <code>env</code>/<code>sudo</code>/<code>watch</code>/<code>ionice</code>/<code>setsid</code> wrappers; <code>Bash(find:*)</code> no longer auto-approves <code>-exec</code>/<code>-delete</code>',
      'Keyboard improvements (<code>Ctrl+A</code>/<code>E</code> logical line, <code>Ctrl+Backspace</code> on Windows); <code>/loop</code> Esc cancels wakeups; subagents fail with clear error after 10 min; many bug fixes',
    ],
  },
  {
    version: 'v2.1.111',
    date: 'Apr 16, 2026',
    highlights: [
      '⭐ Claude Opus 4.7 <code>xhigh</code> effort level (between <code>high</code> and <code>max</code>); Auto mode for Max subscribers no longer requires <code>--enable-auto-mode</code>',
      '⭐ <code>/ultrareview</code> skill: cloud-based parallel multi-agent code review; invoke without args for current branch or <code>/ultrareview &lt;PR#&gt;</code>',
      '⭐ <code>/less-permission-prompts</code> skill: scans transcripts and proposes a prioritized read-only allowlist for <code>settings.json</code>',
      'Plan files named after prompts; read-only bash with glob patterns and <code>cd &lt;dir&gt; &amp;&amp;</code> no longer trigger prompts; interactive <code>/effort</code> slider; many bug fixes',
    ],
  },
  {
    version: 'v2.1.110',
    date: 'Apr 16, 2026',
    highlights: [
      '⭐ <code>/tui</code> command and <code>tui</code> setting: run <code>/tui fullscreen</code> for flicker-free rendering in the same conversation',
      '⭐ Push notification tool: Claude can send mobile push notifications when Remote Control and "Push when Claude decides" config are enabled',
      '⭐ <code>--resume</code>/<code>--continue</code> now resurrects unexpired scheduled tasks',
      '<code>/focus</code> command for focus view; <code>Ctrl+O</code> reverts to verbose transcript toggle; <code>autoScrollEnabled</code> config; session recap for telemetry-disabled users; 30+ bug fixes',
    ],
  },
  {
    version: 'v2.1.109',
    date: 'Apr 15, 2026',
    highlights: [
      'Improved extended-thinking indicator with a rotating progress hint for better visibility during long thinking phases',
    ],
  },
  {
    version: 'v2.1.108',
    date: 'Apr 15, 2026',
    highlights: [
      '⭐ <code>ENABLE_PROMPT_CACHING_1H</code> env var: opt into 1-hour prompt cache TTL on API key, Bedrock, Vertex, and Foundry; <code>FORCE_PROMPT_CACHING_5M</code> to force 5-minute TTL',
      '⭐ <code>/recap</code> command: provides context when returning to a session after a break; configurable in <code>/config</code>',
      'Built-in slash commands (<code>/init</code>, <code>/review</code>, <code>/security-review</code>) now discoverable and invokable via the Skill tool; <code>/undo</code> alias for <code>/rewind</code>',
      '<code>/resume</code> picker defaults to current directory sessions (Ctrl+A for all); improved model-switch warning mid-conversation; reduced memory footprint for file reads and syntax highlighting',
    ],
  },
  {
    version: 'v2.1.107',
    date: 'Apr 14, 2026',
    highlights: [
      'Show thinking hints sooner during long operations for better real-time feedback',
    ],
  },
  {
    version: 'v2.1.105',
    date: 'Apr 13, 2026',
    highlights: [
      '⭐ PreCompact hook support: hooks can block compaction by exiting with code 2 or returning <code>{"decision":"block"}</code>',
      '<code>EnterWorktree</code> tool gains <code>path</code> parameter to switch into an existing worktree; <code>/proactive</code> alias for <code>/loop</code>; background monitor support for plugins',
      '<code>WebFetch</code> strips <code>&lt;style&gt;</code>/<code>&lt;script&gt;</code> contents; stalled API streams abort after 5 min then retry non-streaming; <code>/doctor</code> status icons with <code>f</code>-to-fix',
      'Multiple bug fixes: queued image drops, screen blank on wrapped prompts, MCP tools missing on headless first turn, 429 raw JSON error display',
    ],
  },
  {
    version: 'v2.1.101',
    date: 'Apr 10, 2026',
    highlights: [
      '⭐ <code>/team-onboarding</code> command: generates a teammate ramp-up guide from your local Claude Code usage',
      'OS CA certificate store trusted by default: enterprise TLS proxies work without extra config (<code>CLAUDE_CODE_CERT_STORE=bundled</code> to revert)',
      '<code>/ultraplan</code> and remote-session features auto-create a default cloud environment (no web setup required first)',
      '40+ bug fixes: <code>--resume</code> context loss, Bedrock SigV4 auth 403, sub-agents in worktrees denied file access, <code>RemoteTrigger</code> run action, Grep ENOENT self-heal, hardcoded 5-min timeout removed, LSP command injection fix',
    ],
  },
  {
    version: 'v2.1.97',
    date: 'Apr 9, 2026',
    highlights: [
      '⭐ Focus view toggle (<code>Ctrl+O</code>) in NO_FLICKER mode: shows prompt, tool summary with edit diffstats, and final response',
      '<code>refreshInterval</code> status line setting + <code>workspace.git_worktree</code> JSON input field',
      '30+ bug fixes: NO_FLICKER (15 fixes), /resume (6 fixes), MCP 50 MB/hr buffer leak, permissions hardening, 429 exponential backoff',
    ],
  },
  {
    version: 'v2.1.96',
    date: 'Apr 8, 2026',
    highlights: [
      'Fixed Bedrock auth regression: <code>AWS_BEARER_TOKEN_BEDROCK</code> and <code>CLAUDE_CODE_SKIP_BEDROCK_AUTH</code> no longer fail with 403',
    ],
  },
  {
    version: 'v2.1.94',
    date: 'Apr 7, 2026',
    highlights: [
      '⭐ Amazon Bedrock powered by Mantle support: set <code>CLAUDE_CODE_USE_MANTLE=1</code>',
      'Default effort changed from medium to <strong>high</strong> for API-key, Bedrock/Vertex/Foundry, Team, and Enterprise users',
      'Plugin skills now use frontmatter <code>name</code> for stable invocation naming across install methods',
      'Compact <code>Slacked #channel</code> header with clickable link for Slack MCP tool calls',
    ],
  },
  {
    version: 'v2.1.92',
    date: 'Apr 4, 2026',
    highlights: [
      'Interactive Bedrock setup wizard from login screen: step-by-step AWS auth, region config, credential verification, and model pinning',
      '<code>forceRemoteSettingsRefresh</code> policy setting: fail-closed managed settings enforcement (blocks startup until fresh fetch)',
      'Per-model and cache-hit cost breakdown in <code>/cost</code> for subscription users',
      '<code>/release-notes</code> is now an interactive version picker',
      'Linux sandbox: <code>apply-seccomp</code> helper now in npm + native builds: restores unix-socket blocking',
    ],
  },
  {
    version: 'v2.1.91',
    date: 'Apr 3, 2026',
    highlights: [
      'MCP tool result size override via <code>_meta["anthropic/maxResultSizeChars"]</code> (up to 500K): large DB schemas pass through without truncation',
      '<code>disableSkillShellExecution</code> setting: disable inline shell execution in skills and plugin commands',
      'Plugins can ship <code>bin/</code> executables for direct Bash tool invocation',
      'Edit tool uses shorter <code>old_string</code> anchors: reduces output tokens',
    ],
  },
  {
    version: 'v2.1.90',
    date: 'Apr 2, 2026',
    highlights: [
      '<code>/powerup</code>: interactive animated lessons teaching Claude Code features with live demos',
      'Fixed infinite loop crashing sessions when rate-limit dialog repeatedly auto-opened',
      'Fixed <code>--resume</code> causing full prompt-cache miss for users with deferred tools (regression since v2.1.69)',
      'PowerShell tool hardened: trailing & bypass, debugger hang, TOCTOU fixed; SSE transport now linear-time',
    ],
  },
  {
    version: 'v2.1.89',
    date: 'Apr 1, 2026',
    highlights: [
      '<code>"defer"</code> permission decision for PreToolUse hooks: headless sessions pause at tool call and resume with <code>-p --resume</code>',
      'PermissionDenied hook: fires after auto mode classifier denials; return {retry: true} to let the model retry',
      'Named subagents now appear in @ mention typeahead; <code>CLAUDE_CODE_NO_FLICKER=1</code> for flicker-free rendering',
      'Massive bugfix batch: CRLF on Windows, StructuredOutput cache (50% failure rate), autocompact thrash circuit breaker, memory leaks',
    ],
    breaking: [
      'Thinking summaries disabled by default: add showThinkingSummaries: true to settings.json to restore',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.87',
    date: 'Mar 30, 2026',
    highlights: [
      'Fixed messages in Cowork Dispatch not getting delivered',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.86',
    date: 'Mar 28, 2026',
    highlights: [
      '<code>X-Claude-Code-Session-Id</code> header on API requests: proxies aggregate by session without parsing the body',
      'Reduced <code>@</code> file mention token overhead: raw string content no longer JSON-escaped; Read tool uses compact line-number format with dedup',
      'Improved prompt cache hit rate for Bedrock, Vertex, Foundry by removing dynamic content from tool descriptions',
      'Fixed marketplace plugin scripts failing with "Permission denied" on macOS/Linux (regression since v2.1.83); many other bugfixes',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.85',
    date: 'Mar 27, 2026',
    highlights: [
      'Conditional <code>if</code> field for hooks: filter when they run using permission rule syntax (e.g. <code>Bash(git *)</code>) to reduce process spawning overhead',
      '<code>CLAUDE_CODE_MCP_SERVER_NAME</code>/<code>_URL</code> env vars for <code>headersHelper</code> scripts: one helper serves multiple MCP servers',
      'PreToolUse hooks can now satisfy AskUserQuestion headlessly (return <code>updatedInput + permissionDecision: allow</code>)',
      'Fixed <code>/compact</code> failing with "context exceeded" on very large conversations; improved scroll performance (yoga-layout → TypeScript)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.84',
    date: 'Mar 26, 2026',
    highlights: [
      'PowerShell tool for Windows (opt-in preview): direct PowerShell access alongside Bash tool',
      '<code>TaskCreated</code> hook; <code>WorktreeCreate</code> hook supports <code>type: "http"</code>; <code>allowedChannelPlugins</code> managed setting',
      'Global system-prompt caching now works when ToolSearch is enabled (better cache hit rates for MCP users)',
      'Deep links open in preferred terminal; MCP tool descriptions capped at 2KB; idle-return prompt after 75+ min',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: 'PowerShell tool + TaskCreated hook + global cache with ToolSearch',
  },
  {
    version: 'v2.1.83',
    date: 'Mar 25, 2026',
    highlights: [
      '<code>managed-settings.d/</code> drop-in directory: teams deploy independent policy fragments that merge alphabetically',
      '<code>CwdChanged</code> and <code>FileChanged</code> hook events for reactive environment management (direnv, auto-toolchain)',
      'Transcript search: press <code>/</code> in transcript mode (Ctrl+O); <code>CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=1</code> strips credentials from subprocesses',
      'Security: fixed <code>--mcp-config</code> bypassing managed <code>allowedMcpServers</code>/<code>deniedMcpServers</code> policy; fixed macOS exit hang',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.81',
    date: 'Mar 22, 2026',
    highlights: [
      '<code>--bare</code> flag for scripted <code>-p</code> calls: skips hooks, LSP, plugin sync, skill walks (requires API key; no OAuth)',
      '<code>--channels</code> permission relay: channel servers can forward tool approval prompts to your phone',
      'MCP read/search tool calls collapse into "Queried {server}" line; plan mode hides "clear context" by default',
      'Fixed worktree session resume switching back to worktree; fixed concurrent sessions repeatedly re-authenticating on OAuth refresh',
    ],
    initiallyVisible: false,
    featured: false,
  },
  {
    version: 'v2.1.80',
    date: 'Mar 20, 2026',
    highlights: [
      '<code>rate_limits</code> field in statusline scripts for Claude.ai usage (5h + 7d windows with <code>used_percentage</code> and <code>resets_at</code>)',
      '<code>effort</code> frontmatter for skills/slash commands to override effort level; <code>source: \'settings\'</code> plugin marketplace (inline in settings.json)',
      '<code>--channels</code> research preview: MCP servers can push messages into your session',
      'Fixed <code>--resume</code> dropping parallel tool results; ~80MB memory reduction on startup for large repos',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.79',
    date: 'Mar 19, 2026',
    highlights: [
      '<code>--console</code> flag for <code>claude auth login</code> (Anthropic Console / API billing auth); "Show turn duration" toggle in <code>/config</code>',
      'VSCode: <code>/remote-control</code> to bridge session to claude.ai/code; session tabs get AI-generated titles from first message',
      'Fixed <code>claude -p</code> hanging without explicit stdin; fixed enterprise users unable to retry on rate limit (429) errors',
      'Fixed <code>SessionEnd</code> hooks not firing on interactive <code>/resume</code> switch; ~18MB startup memory improvement',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.78',
    date: 'Mar 18, 2026',
    highlights: [
      '<code>StopFailure</code> hook event fires when turn ends due to API error (rate limit, auth failure); <code>${CLAUDE_PLUGIN_DATA}</code> for persistent plugin state',
      '<code>effort</code>, <code>maxTurns</code>, <code>disallowedTools</code> frontmatter for plugin-shipped agents; response text now streams line-by-line',
      '⚠️ <strong>3 security fixes</strong>: silent sandbox disable, MCP deny rules bypassed, protected dirs writable in bypassPermissions mode',
      'Fixed infinite loop when API errors triggered stop hooks re-feeding blocking errors; fixed <code>--resume</code> truncating history on large sessions with subagents',
    ],
    latest: false,
    initiallyVisible: false,
  },
  {
    version: 'v2.1.77',
    date: 'Mar 17, 2026',
    highlights: [
      '⭐ <strong>Opus 4.6 output limits raised</strong>: default max output to 64k tokens; upper bound for Opus 4.6 and Sonnet 4.6 to 128k tokens',
      '<code>allowRead</code> sandbox setting to re-allow reads within <code>denyRead</code> regions; <code>/copy N</code> for Nth-latest response; <code>/branch</code> replaces <code>/fork</code>',
      '<strong>Security fix</strong>: <code>PreToolUse</code> hooks returning <code>"allow"</code> could bypass enterprise <code>deny</code> permission rules',
      'Fixed auto-updater accumulating GBs of memory from overlapping downloads; fixed <code>--resume</code> silently truncating recent history',
      'Breaking: <code>Agent</code> tool no longer accepts <code>resume</code> parameter: use <code>SendMessage({to: agentId})</code> instead',
    ],
    breaking: ['Agent tool: <code>resume</code> parameter removed: use <code>SendMessage({to: agentId})</code>'],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.76',
    date: 'Mar 14, 2026',
    highlights: [
      '⭐ <strong>MCP elicitation</strong>: servers request structured input mid-task via interactive dialog; new <code>Elicitation</code>, <code>ElicitationResult</code>, <code>PostCompact</code> hooks',
      '<code>-n</code>/<code>--name</code> CLI flag for session display name; <code>worktree.sparsePaths</code> for monorepo sparse checkout; <code>/effort</code> slash command',
      'Fixed deferred tools (<code>ToolSearch</code>) losing input schemas after compaction; auto-compact circuit breaker (stops after 3 failures)',
      'Fixed <code>Bash(cmd:*)</code> rules not matching when argument contains <code>#</code>; plan mode re-approval after already accepted',
      'Improved: background agent partial results preserved on kill; model fallback notifications always visible',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ MCP elicitation + PostCompact hook',
  },
  {
    version: 'v2.1.75',
    date: 'Mar 13, 2026',
    highlights: [
      '⭐ <strong>1M context for Opus 4.6: default</strong> for Max, Team, and Enterprise plans (no extra usage required)',
      'Session name display on prompt bar with <code>/rename</code>; hook source displayed in permission prompts',
      'Fixed token estimation over-counting for thinking/<code>tool_use</code> blocks (was causing premature compaction)',
      'Fixed Bash tool mangling <code>!</code> in piped commands (e.g. <code>jq \'select(.x != .y)\'</code> now works)',
      'Improved startup performance on macOS non-MDM machines',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ 1M context Opus 4.6 default + token fix',
  },
  {
    version: 'v2.1.74',
    date: 'Mar 12, 2026',
    highlights: [
      '⭐ <strong>/context actionable suggestions</strong>: identifies context-heavy tools, memory bloat, capacity warnings with optimization tips',
      '⭐ <strong>Memory leak fixed</strong>: streaming API buffers unbounded RSS growth on npm path resolved',
      '<code>autoMemoryDirectory</code> setting to configure custom directory for auto-memory storage',
      'Fixed managed policy <code>ask</code> rules being bypassed by user <code>allow</code> rules or skill <code>allowed-tools</code>',
      'Fixed <code>SessionEnd</code> hooks killed after 1.5s regardless of <code>hook.timeout</code> (now configurable)',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ /context suggestions + memory leak fix',
  },
  {
    version: 'v2.1.73',
    date: 'Mar 11, 2026',
    highlights: [
      '⭐ <strong>modelOverrides setting</strong>: map model picker entries to custom provider model IDs (Bedrock ARNs, etc.)',
      'Fixed deadlock when many skill files change at once (e.g. <code>git pull</code> in large <code>.claude/skills/</code> repo)',
      'Fixed subagents with <code>model: opus/sonnet/haiku</code> being silently downgraded on Bedrock/Vertex/Foundry',
      'Fixed <code>SessionStart</code> hooks firing twice when resuming via <code>--resume</code> or <code>--continue</code>',
      'Changed default Opus on Bedrock/Vertex/Foundry → Opus 4.6; deprecated <code>/output-style</code> in favor of <code>/config</code>',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ modelOverrides + Opus 4.6 default on Bedrock/Vertex',
  },
  {
    version: 'v2.1.72',
    date: 'Mar 9, 2026',
    highlights: [
      '⭐ <strong>Agent model override restored</strong>: <code>model</code> parameter back on Agent tool for per-invocation overrides',
      '⭐ <strong>SDK 12x token savings</strong>: fixed <code>query()</code> prompt cache invalidation (up to 12× input token cost reduction)',
      'CLAUDE.md HTML comments now hidden from Claude when auto-injected; <code>/plan</code> accepts optional description',
      'Simplified effort levels: low/medium/high (removed max), new symbols ○ ◐ ●; <code>ExitWorktree</code> tool added',
      '<code>CLAUDE_CODE_DISABLE_CRON</code> env var; <code>lsof</code>, <code>fd</code>, <code>pgrep</code> added to bash auto-approval allowlist',
    ],
    initiallyVisible: false,
    featured: false,
  },
  {
    version: 'v2.1.71',
    date: 'Mar 6, 2026',
    highlights: [
      '⭐ <strong>/loop command</strong>: run a prompt or slash command on a recurring interval (e.g. <code>/loop 5m check the deploy</code>)',
      '⭐ <strong>Cron scheduling tools</strong> for recurring prompts within a session',
      '<code>voice:pushToTalk</code> keybinding now rebindable in <code>keybindings.json</code> (default: space)',
      'Fixed stdin freeze in long sessions; 5–8s startup freeze with voice mode; forked sessions sharing plan files',
      'Improved plugin MCP server deduplication; <code>/plugin uninstall</code> now writes to <code>settings.local.json</code>',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ /loop + Cron scheduling',
  },
  {
    version: 'v2.1.70',
    date: 'Mar 6, 2026',
    highlights: [
      '⭐ <strong>VSCode</strong>: spark icon listing all sessions in activity bar, plan markdown view, native <code>/mcp</code> management dialog',
      'Fixed API 400 errors with third-party gateways (<code>ANTHROPIC_BASE_URL</code>) and Bedrock custom inference profiles',
      'Fixed empty responses after <code>ToolSearch</code> + prompt-cache bust when MCP server with instructions connects',
      'Fixed voice on Windows native binary; clipboard CJK/emoji corruption on Windows/WSL',
      'Reduced prompt input re-renders by ~74%; startup memory −426KB; Remote Control poll rate 300× lower',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ VSCode session list + MCP dialog',
  },
  {
    version: 'v2.1.69',
    date: 'Mar 4, 2026',
    highlights: [
      '🔒 <strong>4 security fixes</strong>: nested skills from node_modules, symlink bypass outside workdir, trust dialog silently enabling servers, sandbox not blocking domains',
      '⭐ <strong>InstructionsLoaded hook</strong> event fires when CLAUDE.md/.rules files load + <code>agent_id</code>, <code>agent_type</code>, <code>worktree</code> added to all hook events',
      '<code>${CLAUDE_SKILL_DIR}</code> variable for skills + <code>/reload-plugins</code> command (no restart needed)',
      'Voice STT expanded to <strong>20 languages</strong> (+10: Russian, Polish, Turkish, Dutch, Ukrainian, Greek, Czech, Danish, Swedish, Norwegian)',
      '15+ memory leak fixes; ~16MB baseline reduction; faster startup; MCP binary content (PDFs/audio) now saved to disk',
      'Sonnet 4.5 users on Pro/Max/Team auto-migrated to Sonnet 4.6',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '🔒 4 Security Fixes + Hooks',
  },
  {
    version: 'v2.1.68',
    date: 'Mar 4, 2026',
    highlights: [
      'Opus 4.6 now defaults to <strong>medium effort</strong> for Max and Team subscribers',
      'Re-introduced <code>ultrathink</code> keyword to enable high effort for the next turn',
      '<strong>Breaking</strong>: Opus 4 and Opus 4.1 removed from Claude Code first-party API: auto-migrated to Opus 4.6',
    ],
    initiallyVisible: false,
    breaking: ['Opus 4 and Opus 4.1 removed from Claude Code first-party API'],
  },
  {
    version: 'v2.1.66',
    date: 'Mar 4, 2026',
    highlights: [
      'Reduced spurious error logging',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.63',
    date: 'Feb 27, 2026',
    highlights: [
      '⭐ <strong>HTTP hooks</strong>: hooks can now POST JSON to a URL and receive JSON back, instead of running a shell command',
      '⭐ Project configs & auto-memory now shared across all git worktrees of the same repository',
      '<code>/simplify</code> and <code>/batch</code> bundled slash commands added',
      '<code>ENABLE_CLAUDEAI_MCP_SERVERS=false</code> env var to opt out of claude.ai MCP servers',
      '<code>/model</code> command shows currently active model in the picker',
      'Major memory leak fixes: WebSocket, MCP caches, git root detection, JSON parsing, bash prefix, subagent state',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ HTTP hooks',
  },
  {
    version: 'v2.1.62',
    date: 'Feb 27, 2026',
    highlights: [
      'Fixed prompt suggestion cache regression that reduced cache hit rates',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.61',
    date: 'Feb 27, 2026',
    highlights: [
      'Fixed concurrent writes corrupting config file on Windows',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.59',
    date: 'Feb 26, 2026',
    highlights: [
      '&#129504; <strong>Auto-memory</strong>: Claude automatically saves useful context to memory. Manage with <code>/memory</code>',
      '<code>/copy</code> command: interactive picker to select individual code blocks or full response',
      'Smarter "always allow" prefix suggestions for compound bash commands (per-subcommand prefixes)',
      'Fixed MCP OAuth token refresh race condition with multiple simultaneous Claude Code instances',
      'Fixed config file corruption wiping authentication when multiple instances ran simultaneously',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '⭐ Auto-memory',
  },
  {
    version: 'v2.1.58',
    date: 'Feb 26, 2026',
    highlights: [
      'Remote Control expanded to more users',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.56',
    date: 'Feb 25, 2026',
    highlights: [
      'VSCode: Fixed another cause of extension crash on Windows',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.55',
    date: 'Feb 25, 2026',
    highlights: [
      'Fixed BashTool failing on Windows with EINVAL error',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.53',
    date: 'Feb 25, 2026',
    highlights: [
      'Stability fixes: Windows panics/crashes, WebAssembly crashes on Linux x64 & Windows x64/ARM64',
      'Fixed graceful shutdown leaving stale sessions with Remote Control',
      'Fixed <code>--worktree</code> flag sometimes ignored on first launch',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.52',
    date: 'Feb 24, 2026',
    highlights: [
      'VSCode: Fixed extension crash on Windows',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.51',
    date: 'Feb 24, 2026',
    highlights: [
      '&#128241; <strong>Remote Control</strong>: control your local Claude Code session from any phone, tablet, or browser via <code>/rc</code> or <code>claude remote-control</code>. Execution stays 100% local. Pro/Max only (Research Preview)',
      'BashTool skips login shell by default when snapshot available: performance improvement',
      '<code>CLAUDE_CODE_ACCOUNT_UUID</code> / <code>CLAUDE_CODE_USER_EMAIL</code> env vars for SDK account metadata',
      '<code>/model</code> picker shows human-readable labels; custom npm registries for plugins',
    ],
    initiallyVisible: false,
    featured: true,
    featuredLabel: '🔥 Major Feature',
  },
  {
    version: 'v2.1.49',
    date: 'Feb 20, 2026',
    highlights: [
      '<code>--worktree</code> / <code>-w</code> flag + subagent <code>isolation: "worktree"</code> for isolated git worktrees',
      'Agent definitions support <code>background: true</code> to always run as background task',
      '<code>ConfigChange</code> hook event for enterprise security auditing of config changes',
      'Simple mode includes file edit tool; Sonnet 4.6 now has 1M context on Max plan',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.47',
    date: 'Feb 19, 2026',
    highlights: [
      'VS Code plan preview auto-updates as Claude iterates',
      '<code>ctrl+f</code> kills all background agents; ESC cancels main thread only',
      '<code>last_assistant_message</code> field in Stop/SubagentStop hook inputs',
      '70+ bug fixes: PDF compaction, Unicode quotes, parallel file edits, OSC 8 hyperlinks',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.46',
    date: 'Feb 19, 2026',
    highlights: [
      'Fixed orphaned Claude Code processes after terminal disconnect on macOS',
      'Support for using claude.ai MCP connectors in Claude Code',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.45',
    date: 'Feb 17, 2026',
    highlights: [
      'Claude Sonnet 4.6 model support',
      '<code>spinnerTipsOverride</code> setting for customizable spinner tips',
      'SDK: <code>SDKRateLimitInfo</code> / <code>SDKRateLimitEvent</code> for rate limit tracking',
      'Fixed Agent Teams on Bedrock/Vertex/Foundry; memory improvements',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.44',
    date: 'Feb 17, 2026',
    highlights: [
      'Fixed auth refresh errors',
      'Fixed AWS auth refresh hanging (3-minute timeout)',
      'Fixed structured-outputs beta header on Vertex/Bedrock',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.42',
    date: 'Feb 14, 2026',
    highlights: [
      'Startup performance: deferred Zod schema construction',
      'Improved prompt cache hit rates (date moved out of system prompt)',
      'Opus 4.6 effort callout for eligible users',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.41',
    date: 'Feb 13, 2026',
    highlights: [
      '<code>claude auth login/status/logout</code> CLI subcommands',
      'Windows ARM64 native binary support',
      '<code>/rename</code> auto-generates session name from context',
      'Multiple stability fixes (FIFOs, background tasks, permissions)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.39',
    date: 'Feb 11, 2026',
    highlights: [
      'Guard against recursive Claude Code launches',
      'Fixed Agent Teams model for Bedrock/Vertex/Foundry',
      'OTel <code>speed</code> attribute for fast mode',
      'Stability fixes (rendering, session close, fatal errors)',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.38',
    date: 'Feb 10, 2026',
    highlights: [
      'Fixed Tab key queueing slash commands',
      'Security: Heredoc delimiter command smuggling fix',
      'Security: Blocked writes to <code>.claude/skills</code> in sandbox',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.37',
    date: 'Feb 8, 2026',
    highlights: [
      'Fixed <code>/fast</code> not available after enabling <code>/extra-usage</code>',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.36',
    date: 'Feb 8, 2026',
    highlights: [
      '&#11088; Fast mode now available for Opus 4.6',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.34',
    date: 'Feb 7, 2026',
    highlights: [
      'Fixed crash with agent teams setting changes',
      'Security fix: sandbox-excluded commands bypass',
    ],
    initiallyVisible: false,
  },
  {
    version: 'v2.1.33',
    date: 'Feb 6, 2026',
    highlights: [
      'Agent teams fixes (tmux sessions, availability warnings)',
      '<code>TeammateIdle</code> and <code>TaskCompleted</code> hook events',
      'Agent frontmatter: <code>memory</code> field, <code>Task(agent_type)</code> syntax',
      'VSCode: Remote sessions, branch/message count in picker',
    ],
  },
  {
    version: 'v2.1.32',
    date: 'Feb 5, 2026',
    highlights: [
      '&#11088; Opus 4.6 available',
      'Agent teams preview (experimental)',
      'Automatic memory recording',
    ],
  },
  {
    version: 'v2.1.30',
    date: 'Feb 2, 2026',
    highlights: [
      '&#11088; PDF page range support (<code>pages: &quot;1-5&quot;</code>)',
      '&#11088; Pre-configured OAuth for MCP servers (Slack)',
      '&#11088; New <code>/debug</code> command for troubleshooting',
      'Task tool metrics (tokens, duration, tool uses)',
    ],
  },
  {
    version: 'v2.1.29',
    date: 'Jan 31, 2026',
    highlights: [
      'Fixed startup performance with saved hook context',
      'Improved session recovery speed for long-duration sessions',
    ],
  },
  {
    version: 'v2.1.27',
    date: 'Jan 29, 2026',
    highlights: [
      '<code>--from-pr</code> flag to resume sessions linked to GitHub PRs',
      'Sessions auto-linked to PRs via <code>gh pr create</code>',
      'Windows/VSCode stability fixes',
    ],
  },
  {
    version: 'v2.1.21',
    date: 'Jan 28, 2026',
    highlights: [
      'Skills/commands can specify required/recommended Claude Code version',
      'New TaskCreate fields: category, checklist, parentId',
      'Automatic Claude Code update checking at session start',
      'Tasks appear in /context with \'Disable tasks\' shortcut',
    ],
  },
  {
    version: 'v2.1.20',
    date: 'Jan 27, 2026',
    highlights: [
      'TaskUpdate: <code>status=\'deleted\'</code> for task removal',
      'PR review status indicator (colored dot + link)',
    ],
  },
  {
    version: 'v2.1.19',
    date: 'Jan 25, 2026',
    highlights: [
      'New: CLAUDE_CODE_ENABLE_TASKS env var (toggle task systems)',
      'New: Argument shorthand $0, $1 in custom commands',
      '[VSCode] Session forking/rewind for all users',
      'Fixed: Multiple session resuming issues with git worktrees',
    ],
  },
  {
    version: 'v2.1.18',
    date: 'Jan 24, 2026',
    highlights: [
      '&#11088; Customizable keyboard shortcuts with /keybindings',
      'Per-context keybindings, chord sequences',
    ],
  },
  {
    version: 'v2.1.17',
    date: 'Jan 23, 2026',
    highlights: [
      'Fix: Crashes on processors without AVX instruction support',
    ],
  },
  {
    version: 'v2.1.16',
    date: 'Jan 22, 2026',
    highlights: [
      '&#11088; New task management system with dependency tracking',
      '[VSCode] Native plugin management support',
      '[VSCode] OAuth users can browse/resume remote sessions',
      'Fixed: OOM crashes with heavy subagent usage',
    ],
  },
  {
    version: 'v2.1.15',
    date: 'Jan 22, 2026',
    highlights: [
      '&#9888;&#65039; Deprecation notice for npm installations',
      'UI rendering performance improved with React Compiler',
      'Fixed: MCP stdio server timeout causing UI freezes',
    ],
  },
  {
    version: 'v2.1.14',
    date: 'Jan 21, 2026',
    highlights: [
      'History-based autocomplete in bash mode (! + Tab)',
      'Search in installed plugins list',
      'Git commit SHA pinning for plugins',
      'Multiple fixes: context window, memory, autocomplete',
    ],
  },
  {
    version: 'v2.1.12',
    date: 'Jan 18, 2026',
    highlights: [
      'Bug fix: Message rendering',
    ],
  },
  {
    version: 'v2.1.11',
    date: 'Jan 17, 2026',
    highlights: [
      'Fix: Excessive MCP connection requests for HTTP/SSE transports',
    ],
  },
  {
    version: 'v2.1.10',
    date: 'Jan 17, 2026',
    highlights: [
      'New <code>Setup</code> hook event (--init, --maintenance flags)',
      'Keyboard shortcut \'c\' to copy OAuth URL',
      'File suggestions show as removable attachments',
    ],
  },
  {
    version: 'v2.1.9',
    date: 'Jan 16, 2026',
    highlights: [
      '<code>auto:N</code> syntax for MCP tool search threshold',
      '<code>plansDirectory</code> setting for custom plan locations',
      'Session URL attribution to commits/PRs',
    ],
  },
  {
    version: 'v2.1.7',
    date: 'Jan 15, 2026',
    highlights: [
      '<code>showTurnDuration</code> setting',
      'MCP tool search auto mode enabled by default',
      'Inline agent response in task notifications',
    ],
    breaking: [
      'Security fix: Wildcard permission rules now properly handle compound commands (cd &amp;&amp; rm) requiring multiple rules',
      'OAuth/API Console: console.anthropic.com &rarr; platform.claude.com (credential migration required)',
    ],
  },
  {
    version: 'v2.1.6',
    date: 'Jan 14, 2026',
    highlights: [
      'Search in <code>/config</code> command',
      'Date range filtering in <code>/stats</code>',
      'Auto-discovery of nested <code>.claude/skills</code>',
    ],
    breaking: [
      'Security fix: Prevented shell line continuation from bypassing permission checks',
    ],
  },
  {
    version: 'v2.1.5',
    date: 'Jan 13, 2026',
    highlights: [
      'URL validation for remote sessions',
      'Fixed: Agent tools with binary outputs now handle properly',
    ],
  },
  {
    version: 'v2.1.4',
    date: 'Jan 13, 2026',
    highlights: [
      'Agent tool output encoding improvements',
      'Fixed: Remote sessions error handling',
    ],
  },
  {
    version: 'v2.1.3',
    date: 'Jan 10, 2026',
    highlights: [
      '<code>/info</code> command displays MCP server list',
      'MCP tool discovery improvements',
    ],
  },
  {
    version: 'v2.1.2',
    date: 'Jan 9, 2026',
    highlights: [
      'Enhanced error messages for MCP server failures',
      'Fixed: Bash tool permission edge cases',
    ],
    breaking: [
      'Security fix: Command injection vulnerability in bash processing',
    ],
  },
  {
    version: 'v2.1.1',
    date: 'Jan 9, 2026',
    highlights: [
      'Improved agent task output formatting',
      'Fixed: Permission prompt edge cases',
    ],
  },
  {
    version: 'v2.1.0',
    date: 'Jan 8, 2026',
    highlights: [
      'Skill hot-reload without restart',
      'Vim motions support in editor',
      '<code>/plan</code> command for structured planning',
    ],
    breaking: [
      'OAuth/API Console URL changed: console.anthropic.com &rarr; platform.claude.com',
    ],
  },
  {
    version: 'v2.0.70',
    date: 'Jan 7, 2026',
    highlights: [
      'Agent task UI improvements',
      'Fixed: Skill command parsing',
    ],
    breaking: [
      'Removed # shortcut for quick memory (use /memory command instead)',
    ],
  },
  {
    version: 'v2.0.69',
    date: 'Jan 6, 2026',
    highlights: [
      'MCP server status indicators',
      'Enhanced bash command history',
    ],
  },
  {
    version: 'v2.0.68',
    date: 'Jan 5, 2026',
    highlights: [
      'Agent tool output formatting',
      'Fixed: Skill discovery edge cases',
    ],
  },
  {
    version: 'v2.0.67',
    date: 'Jan 4, 2026',
    highlights: [
      'Improved error messages for permission denials',
      'Fixed: MCP tool schema validation',
    ],
  },
  {
    version: 'v2.0.66',
    date: 'Jan 3, 2026',
    highlights: [
      'Enhanced agent task progress indicators',
      'Fixed: Bash tool timeout handling',
    ],
  },
  {
    version: 'v2.0.65',
    date: 'Jan 2, 2026',
    highlights: [
      'MCP server health checks',
      'Fixed: Skill argument parsing',
    ],
  },
  {
    version: 'v2.0.64',
    date: 'Jan 1, 2026',
    highlights: [
      'Improved agent task error recovery',
      'Fixed: Permission prompt display',
    ],
  },
  {
    version: 'v2.0.63',
    date: 'Dec 31, 2025',
    highlights: [
      'Enhanced bash autocomplete suggestions',
      'Fixed: MCP tool discovery',
    ],
  },
  {
    version: 'v2.0.62',
    date: 'Dec 30, 2025',
    highlights: [
      'Agent tool output formatting improvements',
      'Fixed: Skill hot-reload edge cases',
    ],
  },
  {
    version: 'v2.0.61',
    date: 'Dec 29, 2025',
    highlights: [
      'Improved error messages for MCP server failures',
      'Fixed: Permission prompt edge cases',
    ],
  },
  {
    version: 'v2.0.60',
    date: 'Dec 28, 2025',
    highlights: [
      'Enhanced agent task progress indicators',
      'Fixed: Bash tool timeout handling',
    ],
  },
  {
    version: 'v2.0.59',
    date: 'Dec 27, 2025',
    highlights: [
      'MCP server health checks',
      'Fixed: Skill argument parsing',
    ],
  },
  {
    version: 'v2.0.58',
    date: 'Dec 26, 2025',
    highlights: [
      'Improved agent task error recovery',
      'Fixed: Permission prompt display',
    ],
  },
  {
    version: 'v2.0.57',
    date: 'Dec 25, 2025',
    highlights: [
      'Enhanced bash autocomplete suggestions',
      'Fixed: MCP tool discovery',
    ],
  },
  {
    version: 'v2.0.56',
    date: 'Dec 24, 2025',
    highlights: [
      'Agent tool output formatting improvements',
      'Fixed: Skill hot-reload edge cases',
    ],
  },
  {
    version: 'v2.0.55',
    date: 'Dec 23, 2025',
    highlights: [
      'Improved error messages for MCP server failures',
      'Fixed: Permission prompt edge cases',
    ],
  },
  {
    version: 'v2.0.54',
    date: 'Dec 22, 2025',
    highlights: [
      'Enhanced agent task progress indicators',
      'Fixed: Bash tool timeout handling',
    ],
  },
  {
    version: 'v2.0.53',
    date: 'Dec 21, 2025',
    highlights: [
      'MCP server health checks',
      'Fixed: Skill argument parsing',
    ],
  },
  {
    version: 'v2.0.52',
    date: 'Dec 20, 2025',
    highlights: [
      'Improved agent task error recovery',
      'Fixed: Permission prompt display',
    ],
  },
  {
    version: 'v2.0.51',
    date: 'Dec 19, 2025',
    highlights: [
      'Enhanced bash autocomplete suggestions',
      'Fixed: MCP tool discovery',
    ],
  },
  {
    version: 'v2.0.50',
    date: 'Dec 18, 2025',
    highlights: [
      'Agent tool output formatting improvements',
      'Fixed: Skill hot-reload edge cases',
    ],
  },
  {
    version: 'v2.0.49',
    date: 'Dec 17, 2025',
    highlights: [
      'Improved error messages for MCP server failures',
      'Fixed: Permission prompt edge cases',
    ],
  },
  {
    version: 'v2.0.48',
    date: 'Dec 16, 2025',
    highlights: [
      'Enhanced agent task progress indicators',
      'Fixed: Bash tool timeout handling',
    ],
  },
  {
    version: 'v2.0.47',
    date: 'Dec 15, 2025',
    highlights: [
      'MCP server health checks',
      'Fixed: Skill argument parsing',
    ],
  },
]

export const breakingChanges: BreakingChange[] = [
  { badge: 'Security', description: 'Symlinked writes use their real destination (v2.1.280); background sessions require workspace trust and children inherit setting-source restrictions (v2.1.281)' },
  { badge: 'Permissions', description: 'Server-side auto mode also reviews read-only and sandboxed shell commands; dangerous-rm prompts deny after two unanswered minutes (v2.1.281)' },
  { badge: 'Settings', description: 'Older CLI versions skip settings files containing attribution: false; retain the object form in shared files (v2.1.281)' },
  { badge: 'Hooks', description: 'PermissionRequest requires command or HTTP hooks, not agent-type hooks (v2.1.280); self-hosted runner prompt wrappers must use file-based flags (v2.1.281)' },
  { badge: 'Security', description: 'Plugin archive permissions and Bash tee destination checks fixed (v2.1.269); symlink-path rules and MCP/plugin secret redaction fixed (v2.1.268)' },
  { badge: 'Permissions', description: 'Plain WebFetch deny/ask rules no longer gate Artifact reads or updates; use Artifact or WebFetch(domain:claude.ai) (v2.1.268)' },
  { badge: 'Auth', description: 'Managed forceLoginGatewayUrl selects gateway authentication at startup and ignores leftover claude.ai credentials or API keys (v2.1.265)' },
  { badge: 'Syntax', description: 'Indexed argument syntax changed: $ARGUMENTS.0 &rarr; $ARGUMENTS[0] (v2.1.19)' },
  { badge: 'Install', description: 'npm installations deprecated - use native installer (v2.1.15)' },
  { badge: 'Security', description: 'Command injection fix in bash processing (v2.1.2)' },
  { badge: 'Security', description: 'Wildcard permission rules compound commands fix (v2.1.7)' },
  { badge: 'Security', description: 'Shell line continuation permission bypass fix (v2.1.6)' },
  { badge: 'Security', description: 'Heredoc delimiter command smuggling prevention (v2.1.38)' },
  { badge: 'OAuth', description: 'OAuth/API Console: console.anthropic.com &rarr; platform.claude.com (v2.1.0, v2.1.7)' },
  { badge: 'Removed', description: 'Removed # shortcut for quick memory (v2.0.70)' },
]
