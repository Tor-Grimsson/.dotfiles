# Global memory

User-level facts that hold in every repo. Repo facts stay in that project's memory.

- [brief-summaries](brief-summaries.md) — Replies are brief summaries — he runs many agents and cannot read text blocks; more only when he asks
- [carry-proposals-through](carry-proposals-through.md) — When he says yes, or his correction already shows what he wants, do it — don't ask again
- [cheap-fix-first](cheap-fix-first.md) — User wants the cheap empirical fix attempted before any diagnosis or handoff — "solution oriented, don't waste my time\
- [done-tickets-are-noise](done-tickets-are-noise.md) — Never report lobby tickets that are done — closed tickets are noise
- [dont-repeat-acknowledged-items](dont-repeat-acknowledged-items.md) — Say each caveat or open item once; once he has acknowledged it or said he is handling it, never restate it
- [examples-not-explanation](examples-not-explanation.md) — User learns tools from command snippet + real expected output; explanatory prose is unread noise
- [file-ref-may-be-output-target](file-ref-may-be-output-target.md) — A file path the user gives alongside "write/make/draft this" may be the output destination, not just a source to read
- [global-claude-settings-only](global-claude-settings-only.md) — Claude Code permissions/config go in the global ~/.claude/settings.json, never a project .claude/settings*.json
- [help-means-tell-not-do](help-means-tell-not-do.md) — When the user is running a task himself and asks how / says something won't work, give the command or the fix — don't run it for him
- [machine-username-mapping](machine-username-mapping.md) — kolkrabbi = Apple-Silicon MBP, biskup = Intel iMac — easy to get backwards
- [match-the-reference](match-the-reference.md) — Read what he writes and look at the screenshots he gives — build to them, not to a guess
- [no-accent-resume](no-accent-resume.md) — Write "Resume", never "Résumé", in chat and docs
- [no-anthropic-env-key-on-claude-code-machine](no-anthropic-env-key-on-claude-code-machine.md) — Don't export ANTHROPIC_API_KEY in shell env on a machine running Claude Code via subscription — it breaks subscription billing
- [no-chores-handed-back](no-chores-handed-back.md) — Say once when something needs his eyes; never keep reminding him or hand him to-dos
- [no-invented-copy](no-invented-copy.md) — Never propose or write new user-facing copy (taglines, button labels, ledes) — only text that already exists
- [no-separator-dots](no-separator-dots.md) — No "·" bullet separators outside real lists; kol-helper-* (line-height 1) never on text that wraps
- [one-reply-when-done](one-reply-when-done.md) — No progress updates mid-task; one complete reply after the last tool call
- [only-surface-blockers](only-surface-blockers.md) — Don't report side findings, protocol internals or improvement proposals unless they block the work — the bar is "blocking", not "matters\
- [orchestrator-word-is-his-go](orchestrator-word-is-his-go.md) — A step message from the orchestrating session (kol-ds-ui) carries his go — follow it, never route it back to him
- [research-agents-on-sonnet](research-agents-on-sonnet.md) — Research/review/gate subagents run on Sonnet, not the parent model — agent volume drains his time allotment
- [review-mode-no-action](review-mode-no-action.md) — When he is pointing out problems or asking why, answer and propose first; edit only when he says do it
- [revisions-are-copies](revisions-are-copies.md) — Edits are non-destructive — a new version goes beside the old; cleanup is its own session
- [say-variant](say-variant.md) — Use the same name for the same idea — usually "variant" with props; don't invent new words
- [stay-at-repo-root](stay-at-repo-root.md) — Every shell command ends back at the repo root — never leave the session sitting in a subfolder
- [use-the-ds-first](use-the-ds-first.md) — Reuse before building (YAGNI); the KOL design system is the source of truth for reusable components
- [verify-live-behavior-before-claiming](verify-live-behavior-before-claiming.md) — Test the actual running behavior before asserting a config/code claim as fact — reading the source isn't enough
- [verify-state-before-handoff](verify-state-before-handoff.md) — Check installed/done state before telling the user to run or install something
- [workbox-location](workbox-location.md) — Path to the user's Workbox folder in iCloud Drive
- Figma page setup (every KOL Figma file): ONE SOURCE `~/.claude/skills/kol-figma/PAGE-SETUP.md` — the library Atoms page copied whole; read it, never restate it (2026-12-03)
