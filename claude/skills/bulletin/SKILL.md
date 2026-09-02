---
name: bulletin
description: Broadcast one announcement to every repo's agent at init — write a dated entry into the BULLETIN section of the shared LLM_RULES.md template, which is symlinked into each repo root. For anything an agent must know before it starts work (a breaking package change, a retired convention, a new law). Triggered by /bulletin (user-invoked only — never post one unasked).
argument-hint: "[what to announce]"
---

# bulletin — one edit, every repo hears it

The `LLM_RULES.md` at each repo root is a **symlink** to one file in dotfiles. An agent
reads it at init **because `/ag-init` step 1b tells it to** — nothing else does: no hook
injects it, and CLAUDE.md auto-discovery does not pick it up. That step was added
2026-09-01, after a session answered *"I didn't read LLM_RULES.md — the ag-init skill
doesn't list it"* the day after a bulletin was posted. A repo booted any other way (a bare
`claude`, `/agent-init`, a subagent) still does not see it. That makes its BULLETIN section a **free
broadcast slot**: write once, and every repo's agent is told.

**File:** `~/.dotfiles/claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md`
**Section:** `## 📢 BULLETIN` — sits directly under the startup protocol, so it is read before work starts.

## User-invoked ONLY

Never post a bulletin unprompted. Not after shipping a breaking change, not "while I'm in
there", not because an entry looks due. The user decides what the whole estate gets told;
posting for them floods the one channel that is supposed to be worth reading.

If work produces something bulletin-shaped, **say so in one line and stop** — "that's
bulletin-shaped if you want it broadcast." Then drop it.

## What belongs in it

Anything an agent must know **before it starts**, that it would not otherwise find:

- A breaking package change with no fallback — a deleted token, class, or export.
- A retired convention still present in older code (an agent would copy the dead pattern).
- A new estate-wide law or protocol change.

**What does not:** package release notes (the CHANGELOG ships inside the package and does
that job), repo-specific facts (those live in that repo's `.kol/llm-context/`), anything
already enforced by a gate or hook.

## Entry shape

Dated, newest first. Cite the version, name the old behaviour, say what a repo must do —
an entry that only says something changed makes every agent go and investigate.

```markdown
- **YYYY-MM-DD · <One-line headline, the change in plain words>.** What was true before
  and is not now, with the version that changed it. What a repo must do about it — the
  swap, the token to bind, the bump. Where the detail lives if there is more.
```

Worked example, from the entries this pattern came from:

```markdown
- **2026-07-29 · Links ship COLORLESS since `kol-theme@0.12.0`.** `--kol-link` /
  `--kol-link-hover` now default to `currentColor` (the old raw-Tailwind blues are gone,
  including the dark-mode overrides). `.kol-link` is an inert hook until a repo binds the
  token at its root — e.g. `:root { --kol-link: var(--kol-color-yellow-300) }`.
```

## Steps

1. **Read the section** in the template file above. If `*(none)*` is the only content,
   replace that line with the new entry; otherwise prepend above the existing entries.
2. **Write the entry** to the shape above, dated today. Keep it to 2–4 lines — this file
   is read at every init in every repo, so length is a tax on every session.
3. **Prune** entries older than a month while you are in there. The convention line says so;
   an unpruned bulletin becomes noise and stops being read.
4. **Report** the entry back verbatim, and which repos will see it (see reach, below).

## Reach — who is actually on the symlink

An entry only reaches repos whose `LLM_RULES.md` is a symlink. Check before promising reach:

```bash
for r in ~/.dotfiles ~/dev/projects/*/; do
  [ -e "$r/LLM_RULES.md" ] && printf '%-28s %s\n' "$(basename $r)" \
    "$([ -L "$r/LLM_RULES.md" ] && echo symlink || echo 'LOCAL — will NOT see it')"
done
```

The symlink is the standard — as of 2026-08-15, **8 of 10** repos carrying an `LLM_RULES.md`
are on it (kol-chess · kol-fxr · kol-glass · kol-mirror · kol-monitor · kol-r2b2 · kol-studio ·
kol-website). Repos holding a **regular file** are outside the broadcast — currently kol-ds-ui
and `_kol-quick`. Converting one is a setup choice for the user, not this skill's job, but name
the repos an entry will miss rather than implying it went everywhere. **Run the check, don't
quote this list** — it dates the moment a repo is added.

## Related

- `scaffold-llm-context` — writes and repairs the template + the symlink in a repo.
- `/lobby-*` — the other cross-repo channel: a **ticket addressed to one repo**, where a
  bulletin is an **announcement to all of them**. A thing owed by one repo is a lobby entry,
  never a bulletin.
