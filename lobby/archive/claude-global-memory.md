# Give Claude a global memory, and promote the patterns repeated across repos into it

**Staged:** 2026-10-30 · from a kol-website session
**Change:** new `claude/memory/` folder + one `@` import line in `claude/CLAUDE.md`, then a read of 19 project memory folders

---

## The problem, in one case
Claude Code's auto-memory is per project only: `~/.claude/projects/<path>/memory/`. On 2026-10-30 the user ruled that a component's alternate form is a **variant** carrying **props**, never "preset", "type" or "track" (Figma's vocabulary). That rule applies everywhere, but it could only be saved to `~/.claude/projects/-Users-kolkrabbi-dev-projects-kol-website/memory/say-variant.md`, so no other repo's sessions load it. The global `CLAUDE.md` is instructions, not memory: there's no folder of one-fact files that every session loads. The same kind of user-level fact is probably duplicated, or drifting, across the 19 project memory folders right now.

## The fix
1. `claude/memory/` in dotfiles (live as `~/.claude/memory/`): one fact per file in the same frontmatter shape as project memory, plus a `MEMORY.md` index.
2. In `claude/CLAUDE.md`, an `@~/.claude/memory/MEMORY.md` import, so every session in every repo loads the index. One line telling the agent that user-level facts go here and repo facts stay in project memory.
3. First entry: move `say-variant.md` from kol-website's project memory.
4. Read every `~/.claude/projects/*/memory/*.md`. Facts about the user and how he works that recur across repos get promoted: into global memory, or into `claude/CLAUDE.md` / a skill when they're really a rule. Local duplicates go to `_tmp/`, never deleted.

## Rejected alternative
Putting each user-level fact straight into `claude/CLAUDE.md`. That file is already the user's own rulebook; mixing the agent's learned facts into it blurs who wrote what, and it grows without an index.

## Definition of done
- [ ] `~/.claude/memory/MEMORY.md` exists and a fresh session in any repo shows it in context
- [ ] `say-variant` lives there and not in kol-website's project memory
- [ ] all 19 project memory folders read; the promoted patterns are listed in this entry's resolution
- [ ] duplicates retired to `_tmp/`

## ⚪ PARKED — 2026-10-30

Done: `claude/memory/` (28 files + MEMORY.md), linked as `~/.claude/memory`, bootstrap-cli links it; 57 project copies retired to `_tmp/2026-10-30-memory-promoted/`; wording revised with the user.
Open: the `@~/.claude/memory/MEMORY.md` import in `claude/CLAUDE.md` (needs `config-grant 15`), then verify in a fresh session and close.
