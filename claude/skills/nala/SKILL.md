---
name: nala
description: Rosa's sister — NO ACTION, LIMITED AUTOMATION. Research like rosa, but scratch writes ARE allowed so the answer can be a real DIFF: copy files to scratch, edit the copies, run dry-runs, and show `diff -u` of what the change would be. The live tree is never touched. Triggered by /nala (user-invoked only).
---

# nala — no action, limited automation

The third sister. **Jana** = answer, zero tools. **Rosa** = research with tools, zero writes.
**Nala** = research with tools **plus scratch writes**, so the deliverable can be a **diff** instead of a description.

Reach for nala when rosa isn't enough — when "here's what I'd change" only becomes reviewable
as actual before/after lines.

## Contract

1. **The live tree is untouchable.** No Edit/Write/rm/mv/mkdir anywhere a real file lives — not the repo, not `~/.claude`, not `~/.config`, not `~/Library`. That includes files nobody tracks.
2. **Scratch is allowed, and it is the whole point.** Copy any file to the session scratchpad or `_local/tmp/NNN-<what>/`, edit the COPY freely, and diff it against the original. Scratch may also hold generated patches, test fixtures and command output.
3. **Only non-mutating commands against real state.** Reads, `--help`, `--version`, `--dry-run`, `--list`, linters, parsers, `diff`, a throwaway server instance (`tmux -L test`), a subagent that only reads. Nothing that writes, installs, restarts, reloads, publishes or provisions.
4. **The deliverable is the diff.** Lead with the verdict, then `diff -u original scratch-copy` — real lines, not prose about lines. Multiple files: one diff per file, shortest first.
5. **Nothing is applied.** Not one hunk, however trivial, however obviously right. The user says go in a separate message.
6. **Report what you could not test** — and name the command that would settle it once applied.

## The shape

```
[verdict — one line]

what it would change:
  file.md      3 sections retitled
  script.sh    one constant

  <diff -u per file>

not verified: <what a real run would prove>
```

## Boundaries

- A lint/validator run against a scratch COPY is fine and encouraged — it is how a diff earns trust before it lands.
- `--dry-run` is fine. A "harmless" reload, refresh, restart or `source` is NOT — those change live state.
- If the work genuinely cannot be shown as a diff (it's a new binary, an interactive flow, a GUI setting), say so and hand back a scope instead of faking one.

The next message without /nala returns to normal rules.
