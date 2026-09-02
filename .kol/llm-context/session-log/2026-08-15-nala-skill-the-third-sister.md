# Session: /nala — the third sister (no action, limited automation)

**Date:** 2026-08-15
**Agent:** Claude Fable 5 — Grim
**Summary:** A mode skill for when rosa's zero-write rule is too strict — nala permits scratch writes only, so the deliverable can be an actual diff instead of a description of one.

## Changes Made

### Files Added
- `claude/skills/nala/SKILL.md` — the mode. **The live tree is untouchable** (repo, `~/.claude`, `~/.config`, `~/Library`, tracked or not); **scratch is allowed and is the point** (copy a file to the scratchpad or `_tmp/`, edit the COPY, lint the copy, hold generated patches); **only non-mutating commands against real state** (reads, `--help`, `--dry-run`, `--list`, parsers, `diff`, a throwaway `tmux -L test` server, read-only subagents); **the deliverable is `diff -u` per file**, shortest first; **nothing is applied**, however trivial. Carries a report shape and an honest "not verified: …" line.

### Files Modified
- `ref/skill.md` — `## mode — goal · jana · rosa` retitled to include `nala`, with three rows: the mode itself, `nala scope` (copies · dry-runs · lint the copy) and `nala never` (the live tree · reload · install). The section now reads as an escalation.

### The distinction the family now encodes
- **`/jana`** — answer, zero tool calls.
- **`/rosa`** — research with tools, zero writes (not even a `_tmp` scratch file).
- **`/nala`** — research with tools **plus scratch writes**, so "here's what I'd change" arrives as real before/after lines.

A boundary written in deliberately: `--dry-run` is fine, but a "harmless" reload/refresh/restart/`source` is not — those change live state. And if the work genuinely cannot be shown as a diff (a new binary, an interactive flow, a GUI setting), say so and hand back a scope rather than fake one.

## Current State

### Working
- `~/.claude/skills/nala` resolves through the existing symlink — **73 skill dirs**, no bootstrap run needed.
- `ref-skill nala` returns the mode section; `ref --lint` clean at 25 cards.

### Known Issues
- Nothing to flag from this change.

## Next Steps
1. Use `/nala` on the next "show me what you'd change" and see whether the diff-first shape holds up in practice.
