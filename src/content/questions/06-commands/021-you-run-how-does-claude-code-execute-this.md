---
id: 06-021
category_id: 6
difficulty: senior
profiles:
  - senior
  - power
correct: b
options:
  a: Runs the prompt once, then waits for manual re-trigger. Stop by closing the terminal.
  b: Schedules the prompt every 5 minutes in the current session, until you cancel the task or it expires
  c: Creates a background cron job that continues even after Claude Code exits
  d: Runs the prompt in a separate sub-agent session on a 5-minute schedule
doc_reference:
  file: guide/ultimate-guide.md
  section: The /loop Command
  anchor: "#the-loop-command"
---

You run `/loop 5m check the deploy`. How does Claude Code execute this, and how do you stop it?

---

With an interval, `/loop [interval] [prompt]` creates a scheduled task in the current session that repeats the prompt. Without an interval, Claude chooses the delay after each iteration. To stop a fixed-interval task, ask Claude to list and cancel scheduled tasks. `Esc` clears the pending wakeup of a self-paced loop. A recurring task expires after 30 days since v2.1.330. Starting a new conversation stops the previous conversation's tasks, and `--resume` or `--continue` restores unexpired ones.
