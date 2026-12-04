# Make `_local/` the rule for every repo, in place of `_tmp/`

**Staged:** 2026-11-29 · from a kol-fxr session
**Change:** a rule that is written in many places (the global rules, an agent definition, about nine skills, the scaffold, 17 docs). How it is done is dotfiles' call.

---

## The problem, in one case

kol-fxr's `_tmp/` held 134 folders and 2.4 GB on 2026-11-29. About 125 MB of it was retired code and assets the user wants to keep; the rest was walk pictures and test output. Nothing in a folder's name said which kind it was, and `<date>-<what>` names do not sort within a day. His words: "there is no good way to shift through whats trash and whats not", "the way the folders also are labeled is completly backwards", and, of builders' notes kept there: "either it important and then it doenst belong in a folder literally shortened TEMPORARY or its just subject to deletion".

Eight other repos hold a `_tmp/` today, 13.6 GB together (kol-ds-ui 7.8 GB, kol-atlas 3.4 GB, kol-branding 1.1 GB, kol-website 745 MB, kol-foundry 329 MB, kol-hq 142 MB, kol-mirror 55 MB, kol-monitor 29 MB).

## What was built in kol-fxr, as the reference

On his word, 2026-11-29 (kol-fxr plan 75, W4). One gitignored folder, four kinds:

| Folder | Holds | Rule |
|---|---|---|
| `_local/retired/` | Code, assets and docs taken out of the tree | Kept. This is what gets archived |
| `_local/tmp/` | Scratch of a task: briefs, notes, logs, walk output, agents' working pictures | May be emptied without looking |
| `_local/screenshots/` | Pictures shown to him, one flat numbered list | His. Nothing else goes there |
| `_local/trash/` | Empty until he has said so for a thing | An agent moves a thing there only on his word. Emptying it is his |

Folders in `retired/` and `tmp/` are named `NNN-<what>`, next number up (his: "literally just sequencing the folder prefix, much simpler"). Nothing is deleted by an agent.

Files to read, all in `~/dev/projects/kol-fxr/`:
- `_local/README.md`: the rule as written there.
- `_local/SORTED.md`: every old folder, its kind, where it went and why.
- `_local/retired/077-tmp-sorter/sort_local.py`: the script that sorted and moved them (dry by default, `--go` moves; file count and bytes were equal before and after).
- `.kol/llm-plan/75-the-bake-moves-one-clock-of-three.md`, W4: the phases and what fell short.

## The ask

His, 2026-11-29: "lets make this the new _tmp rule for repos? so _local goes to git ignore and all that".

Where the old rule is written in dotfiles today, found by a grep for `_tmp` on 2026-11-29 (records and session logs left out): `claude/CLAUDE.md` (Repo hygiene), `claude/agents/kol-build-agent.md`, `claude/skills/` (`repo-layout`, `kol-icon`, `app-icon`, `kol-figma`, `scaffold-dev-stack-kol`, `rosa`, `nala`, `yona`), `claude/packages/scaffold`, `claude/hooks/statusline.sh`, `LLM_RULES.md`, `.gitignore`, `bin/au-tag.sh`, and 17 files under `docs/operations/systems`.

## One thing learned

kol-fxr kept `_tmp/` and `_screenshots/` in its `.gitignore` beside `_local/`: while any rule or agent still says `_tmp/`, a stray one would otherwise be committed.

## Definition of done
- [ ] Dotfiles' call on whether and how; the user rules on anything that is a design decision.

## ✅ RESOLUTION — 2026-12-03 · claude/CLAUDE.md § Repo hygiene

_local/ (retired, tmp, screenshots, trash; NNN-<what> names) is the rule in place of _tmp/, on the user's yes 2026-12-03. Written into claude/CLAUDE.md (Repo hygiene), kol-build-agent, eight skills (repo-layout, kol-icon, app-icon, kol-figma, scaffold-dev-stack-kol, rosa, nala, yona), the scaffold LLM_RULES template and this repo's LLM_RULES, .gitignore (both lines kept) and five docs. Left as they are: paths that name things actually sitting in a _tmp/ today, and every existing _tmp/ folder; each repo sorts its own on his word, with kol-fxr's sort_local.py. bin/au-tag.sh and statusline.sh only matched on a variable name and a history comment.

**Remainder here:** none — kol-fxr nothing; kol-fxr already runs the rule.

