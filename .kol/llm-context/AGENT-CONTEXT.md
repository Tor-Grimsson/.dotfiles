---
_template:
  version: 1
  path: .kol/llm-context/AGENT-CONTEXT.md
  sync: skip
---

# dotfiles — Agent Context

Current state + operational reference for `~/.dotfiles`. Updated at the end of each significant session.

For chronological detail see `session-log/`. For load-bearing rules see `ARCHITECTURE.md`. For the *why* see `HISTORY.md`. For speculative work see `../llm-plan/`.

**Last updated:** 2026-08-09 (85) (**settings.json was unparseable · humpty uninstalled on the MBP**) — `claude/settings.json` carried unresolved conflict markers (lines 29/54/55), so Claude Code discarded the **whole file** — hooks, statusLine and the `"humpty@humpty": false` flag all inert. Markers stripped keeping the upstream side (PreToolUse git-gate + Stop goal-loop); file parses clean, hooks arm at next start. **humpty is now uninstalled here, not merely disabled**: `claude plugin uninstall humpty@humpty` + `claude plugin marketplace remove humpty` cleared the install, the `enabledPlugins` entry and the `extraKnownMarketplaces.humpty` block. The load-bearing lesson — **`~/.claude/plugins/` is untracked runtime state, so the iMac's uninstall could never propagate**; plugin removal is per-machine, always. The top-level `model` key was also cut on the user's ruling: settings.json is ONE shared file for both machines and must carry no per-session state — the model selector writing a pick back into the tracked file is what carried the other machine's choice over. Orphaned `~/.claude/plugins/cache/humpty/` left on disk (unreferenced, cannot load). See `session-log/2026-08-09-settings-conflict-resolved-humpty-uninstalled.md`. — Prior: 2026-08-09 (84) (**statusline badge → [UBU ROI] in humpty yellow**) — the restored badge re-labeled and recolored on the user's ask: `claude/hooks/statusline.sh:18-20` now prints `[UBU ROI]` (off-full: `[UBU ROI:<LEVEL>]`) in humpty's **214 yellow** (#ffaf00, the same code `humpty-statusline:41` wore) instead of green-aqua 108 `[PONYTAIL]` — mechanism, flag and qualifier logic untouched, verified against a sample payload. The session-83 note "the user remembers orange" is resolved by decree: the badge is deliberately no longer the verbatim original. See `session-log/2026-08-09-statusline-badge-ubu-roi.md`. — Prior: 2026-08-09 (83) (**humpty fully out — the hidden loaders · the ORIGINAL statusline · the git wall re-armed**) — fresh sessions kept loading humpty although every store said disabled; the real loaders were machine-local: `~/.claude/settings.local.json` (a `directory`-source marketplace override that loads the dev checkout regardless of enablement) and the `.humpty-active` dial flag — both retired to `_tmp/2026-08-09-humpty-off/`, `/plugin` clean, user-verified. **Second skills cut** on his ruling: output-l1–l7 · yn · tmpl-wl-* (13) back to `_tmp`; kept claude-bullet/clear/action-items · dump · tmpl-human · yana · kol-goal — 72 skill dirs. **The statusline is the pre-humpty original again** (`claude/hooks/statusline.sh`, settings pointing straight at it, `bin/kol-statusline` locator retired) with the badge lifted VERBATIM from git history `72ea87b` — plain `[PONYTAIL]`, qualifier only off-full — after two wrong guesses; the git read that settled it ran on the user's explicit grant. **The git wall stands again as originally built**: `claude/hooks/git-gate.sh` registered PreToolUse(Bash) (deny-with-unlock fired live), `bin/agent-grant` 15-minute windows (read-only git + downloads only), `prefix g` repointed, `[GRANT git Xm]` countdown in the statusline. settings.json hooks: PreToolUse git-gate + Stop goal-loop; both arm at next session start. See `session-log/2026-08-09-humpty-fully-out-original-statusline-git-wall-back.md`. — Prior: 2026-08-09 (82) (**humpty switched OFF · the 2026-08-03 skills cut reversed · kol-goal back in dotfiles**) — the user ruled humpty pure overhead ("not solving anything, just creating more overhead"): `claude/settings.json` now carries `"humpty@humpty": false` and **all 19 quarantined skills are restored** to `claude/skills/` (claude-action-items · claude-bullet · claude-clear · dump · output-l1–l7 · tmpl-human · tmpl-wl-10/40/60/80/100 · yana · yn) — quarantine dir empty, 85 skill dirs, **ponytail untouched and active**. Enforcement dies at next session start; the rules themselves live in CLAUDE.md and stay binding. **kol-goal came back first** (2026-08-08): its humpty port never shipped — installed cache 0.5.0 has neither `humpty-goal` nor the goal hook while the checkout carries both at the SAME unbumped 0.5.0, so an update pulls nothing; skill + `claude/hooks/goal-loop.sh` restored from `_tmp`, and settings.json regained its first `hooks` key since the consolidation (a `Stop` entry, repo path). The unbumped-version drift is a humpty ticket candidate — user's call. Also: `ref/git.md` `## branch — merge back` (merge · ship rows + the switch/merge/push `[e]` block, user-asked). See `session-log/2026-08-09-humpty-off-quarantined-skills-restored-kol-goal-back.md`. — Prior: 2026-08-06 (81) (**search reaches card content · notes → note · the vault is a database · the iMac's "broken preview" was two drift bugs**) — `ref --grep` landed (engine-side content search) and `ref-pick` grew the same `--print-query` fallback llm-pick has: a typed word matching no card name now greps every card's text instead of dying at 0/21. The `notes` family renamed **`note`** on the user's ruling — ref = keybinds & steps for a tool, note = systems & meaning — with new `note-search` and `note-database` cards; `ref --lint` clean at **24**. **The vault became real data**: `bin/vault-db` (fd·yq·jq·duckdb, no new parsers) builds `~/.cache/vault.duckdb` — 326 docs, one row each — and `sqlit` (uv) + `duckdb` (brew, `brewfile-cli`) are installed, documented (04 category 12→14) and the whole uv lane is now recorded in `bootstrap-cli.sh`. **The iMac's broken markdown rendering was never the pipeline — it was two machine drifts**: mdcat 2.10.1 predates `--margin`, so every yazi pane render errored (the error appearing IN the pane proved piper healthy; `brew upgrade mdcat` → 2.15.0, user-verified) — and `ref`/`note` measured width with `tput cols` *inside a pipeline*, where tput finds no tty and silently answers 80, hard-wrapping cards in narrower panes; both engines now read `stty size </dev/tty` (user-verified). Third finding, carded in the glow doc: macOS glow reads ONLY `~/Library/Preferences/glow/` — a `~/.config/glow` symlink is silently ignored, which had this machine running glow configless. **ya pkg is named as the third install lane** (piper; `TOOLING.md` § install lanes). New **`bin/pad`**: self-saving nvim scratchpad, two tabs — pad (user notes) + plan (`~/.cache/plan.md`, agent-kept checkboxes so status isn't asked; contract in repo-tier memory) — look iterated five times on live callouts, and **nvim's hard cap of 10 `-c` args** was hit at 11 and consolidated. Session faults recorded: a render "verified" through `head -12` with the error below the cut; "two years stale" invented; the ruled-lines ask misread three times. Open: the pad lines look awaits the user's kitty screenshot. See `session-log/2026-08-06-ref-grep-note-family-vault-db-pad-imac-render-fixes.md`. *(entries 68–80 trimmed 2026-08-09; their records are in `session-log/`)*

*(chain trimmed to 5 — older entries live in `session-log/`)*

## Status at a glance

- Repo holds shell/git/ssh/editor configs **plus** a reconciled `Brewfile`, a per-tool docs catalog, and the repo-backed `~/.claude` config.
- 2026-07-08 (3): **TUI cockpit + git category + lazygit.** lazygit reconciled (brewfile + `bind C-g` popup + catalog + git card). Fixed a reorg miss — stale `docs/NN-` paths in extensionless configs (`brewfile-cli`/`.tmux.conf`/`.zshrc`/kol-cdn wrappers) repointed. Built the fastfetch shell-home (chafa portrait logo, `fastfetch/`) + `21-chafa` doc. New **`18-tui-shell-layout`** category (fastfetch-home + tmuxinator `home`/`torrent` dashboards + a paths/URLs bookmark system: `prefix C-b` open, `B` add-cwd, `A` typed popup, 3 helper scripts + `tmux/bookmarks.txt`). New **`17-git`** category (general `01-git` + gh/lazygit/worktrees moved from dev-languages, ponytail 13→12). `bind C-d` layout popup. New tracked dirs: `fastfetch/`, `tmuxinator/`, `tmux/bookmark*`. Parked mpd+rmpc / AeroSpace-Ctrl-Alt / status-trim in `plan.md`. **tmux binds live after `prefix r`.** See `session-log/2026-07-08-tui-cockpit-git-category-buildout.md`.
- 2026-07-08 (4): **`keys` keybind-reference tool + `keys-add` skill.** `keys [tag …]` bat-prints your own keybinds filtered by tag — `bin/keys` + `keys/keybinds.md` (new tracked dir; a hand-kept flat `## #tag` list seeded from the live tmux/aerospace/nvim/bookmark/git/gh/ssh binds; cataloged `scripts/19-keys.md`). New **`keys-add`** skill maintains it (format + tag taxonomy + config-sync discipline); skill catalog **35→36**. See `session-log/2026-07-08-keys-keybind-reference-tool-skill.md`. *(Both retired 2026-07-29 — dissolved into the 14 `ref/*.md` cards; `ref-add` replaced `keys-add`.)*
- **The user owns all git** — agent never commits; advise and hand off.

---


*(older status bullets trimmed 2026-07-11 — the archive is `session-log/`; see also `llm-plan/01-parking-lot.md` § AGENT-CONTEXT trim)*

## Repo layout

| path | role |
|---|---|
| `brewfile-cli` + `brewfile-gui` | package manifest, **split 2026-07-04** (was unified `Brewfile`) — cli = formulas only, safe to run standalone on a foreign/SSH box; gui = casks + VS Code extensions, daily-driver machines only |
| `bootstrap.sh` | installer: `brew bundle` (both brewfiles) + TPM clone/install, then symlinks shell/git/ssh/vscode/iterm/mpv/tmux/**claude** + runs `macos/defaults.sh` |
| `TOOLING.md` | tooling **audit**: drift, reconciliation, cross-arch portability, open items |
| `docs/` | tooling **catalog**: 111 tools (2026-08-06; sqlit + DuckDB), 14 categories of kol-docs `reference` docs + root INDEX, plus standalone `## Guides` (e.g. `14-supabase/`) and `## Explorations` (design surveys, not-yet-built — e.g. `19-kol-tui-plugin/`) |
| `claude/` | repo-backed `~/.claude`: CLAUDE.md, settings.json, skills/, hooks/, commands/, agents/, output-styles/ |
| `meta/` | secrets/setup: `BITWARDEN-SETUP.md`, `SECRETS_TO_MOVE.txt` |
| `macos/defaults.sh` | macOS defaults baseline (Finder/keyboard/screenshots/Dock/…) |
| `ref/` + `bin/ref` + `bin/note` | the 22 ref/files cards + **2 `note` cards** = 24 linted (2026-08-06; `notes` renamed `note`) — glow-rendered tables, filtered by section-title word. `bin/ref --lint` guards both families |
| `shell/` `git/` `ssh/` `iterm/` `vscode/` `mpv/` `nvim/` `tmux/` `bin/` `scripts/` | the usual dotfiles configs + helper scripts |
| `.kol/llm-context/` | this agent-context protocol |
| `LLM_RULES.md` + `claude/skills/{init-agent,log-work}` | session-boot protocol — global skills; repo-local `.claude/` retired 2026-07-03 |

`claude/skills/` — **85 skill dirs** as of 2026-08-09: the 2026-08-03 agent-behaviour cut is reversed (humpty disabled, all 20 quarantined skills restored incl. kol-goal); ponytail stays. Canon source is `~/dev/projects/kol-system/claude/skills/`; curated copies live here and are bundled self-contained (ARCHITECTURE §4). The `tmpl-` prefix is the output-contract family; `kol-*` the design-system/CDN family; `scaffold-*` the repo-shaping family.

---

## Critical consistency seams

### Brewfile mirror — RETIRED
`Brewfile-mirror.txt` left the repo 2026-06-05; the byte-identical sync rule died with it. Single manifest now. (ARCHITECTURE §2.)

### ~/.claude symlinks
`claude/*` is symlinked into `~/.claude/`. Editing `~/.claude/CLAUDE.md`, `settings.json`, `skills/…` edits the repo. `bootstrap.sh` recreates the links.

### Cross-arch paths
Intel iMac = `/usr/local`, Apple-Silicon MBP = `/opt/homebrew`. No hardcoded prefixes in tracked files. (ARCHITECTURE §1.)

### kol-docs framework
`claude/skills/kol-docs-{fm,md,lib}/SKILL.md` read their canon from `claude/packages/kol-docs-{fm,md,lib}/`. Shared skill **dependencies** (frameworks, templates) live in `claude/packages/`, never inside a skill.

### ref cards name their tool
A card's `## ` titles are the only thing its filter matches, so a section is named `tool — topic` (`## aerospace — focus`, `## rmpc — transport`, `## dev — root`). A bare functional name hides the tool from search. Fixed across desk + grep 2026-07-30.

---

## Open items (live)

- **Wide markdown TABLES still overflow the yazi preview** (2026-08-04) — and it is the renderers, not us. Prose and frontmatter are fixed exactly; **neither mdcat nor glow shrinks a table to the requested width** — `docs/INDEX.md` at w=80 measures 236 · 236 · 224 across the three modes. **Answered rather than fixed 2026-08-05:** `O` → *md-preview (as previewed)* opens it in `less`, which scrolls sideways. The pane still cannot.
- **A duplicate `.claude/settings.json` sits at the repo root** (2026-08-05) — the Figma plugin install wrote its enablement at *both* user and project scope, and the project copy resurrects the repo-local `.claude/` retired 2026-07-03. The move to `_tmp/` was **denied by a permission classifier**; it is still there. Cosmetic — `claude/settings.json:38` (user scope) is what makes the plugin work in every repo.
- **Pad lines look + llm-pick `history` row both await the user** (2026-08-06) — a kitty-sticky screenshot to match, and a yes/no; live in `~/.cache/plan.md`.
- **`tmux/layout-picker.sh:3` says `prefix C-d`** — the live bind is `prefix C-o` (`C-d` is `pane-layout.sh`). One-line comment drift found in the 2026-08-04 popover audit, not corrected.
- **The `/humpty:<name>` namespace problem closed by removal** (2026-08-09) — humpty is now **uninstalled**, not just disabled: plugin, marketplace registration and every `settings.json` reference are gone on both machines. The bare dotfiles copies are the only live skills. The brief stays as history: `session-bridge/handoff-2026-08-03-1830-plugin-skills-namespace-problem.md`.
- **`~/.claude/plugins/cache/humpty/` is orphaned on disk** (2026-08-09) — unreferenced by any manifest, so it cannot load. Left in place rather than deleted; whether it goes to `_tmp/` is the user's call.
- **`claude/skills/ag-init/SKILL.md` step 8 claims a hook that isn't installed** (2026-08-09) — it asserts a global `agent-reinforce` UserPromptSubmit hook at `claude/hooks/agent-reinforce.sh`. That file does not exist (`claude/hooks/` = `git-gate.sh`, `goal-loop.sh`, `statusline.sh`) and no settings entry registers it. The skill tells every session reinforcement is automatic when it is not.
- **Plugin state cannot travel between machines** (2026-08-09) — `~/.claude/plugins/` is untracked by contract, so an install or uninstall on one machine has zero effect on the other. Repeat plugin removals per machine; only `claude/settings.json` syncs.
- **`claude/settings.json` must stay free of per-session state** (2026-08-09, user ruling) — it is ONE file shared by both machines and that is the point of the repo. A top-level `model` key arrived from the iMac and was cut. Anything that writes a per-machine or per-session value into this file will re-collide on the next sync.
- Three arcs closed — desk scoping, the lobby system, Magnet → Rectangle (2026-08-01). humpty publishing is 🏁 for **install and enforcement** (2026-08-03, verified on both machines) but not for skill access, per the item above. The 11 contested `ctrl-alt` chords are gone with Magnet itself; Rectangle's ten letter-chords live on `cmd-ctrl`, carded at `ref-desk rectangle namespace`.
- **Parked** in `llm-plan/01-parking-lot.md`, added at the humpty milestone — each is the user's call, none is a task: the **18 skills shadowed** in both humpty and dotfiles · **8 concepts, 0 packaged** (`concepts/09-memory` never written) · the **seven-TUI live cut** (paper verdict vifm, carried unchanged from 2026-08-01).
- **The lobby is empty** (`~/.dotfiles/lobby/`, read with `/lobby-list` or `prefix Ctrl+K`) — both tickets closed 2026-08-01 in its first drain, resolutions in `lobby/done/`. **The lobby is where work-not-yet-started lives — not this file.**
- **Not an item here:** the `agent-init-docs-index` ticket's per-repo half (a hot-docs table in a repo's own `AGENT-CONTEXT.md`). The dotfiles half was the skill edit and it shipped. **A dotfiles session does not carry another repo's work as a follow-up** — ruled 2026-08-01. Draft rows for kol-ds-ui survive in `lobby/done/agent-init-docs-index.md` for whoever works that repo.
- **Parked** in `llm-plan/01-parking-lot.md`: four non-repo folders under `dev/projects` · kol-cli vs the ref cards.
- **Parked** elsewhere: footer-gate Stop-hook re-emit loop (user: "later" — it's the report-shape gate working as installed) · broot Enter-on-md → nvim verb · Raycast-as-trigger for quick actions · `tmpl-wl` enforcement (humpty's lobby).

---

## Known gotchas

### ANTHROPIC_API_KEY vs subscription billing
Never `export ANTHROPIC_API_KEY` on a machine running Claude Code on a subscription — it silently bills the API instead of the Max/Pro plan (hit 2026-06-10 on the MBP). Set API tokens only where a non-Claude-Code tool consumes them (`llm` on the iMac reads it from `~/.secrets`).

### brew cask "adopt" failures
Newer Homebrew tries to *adopt* a pre-existing app and bails on version mismatch (hit on hiddenbar, openscreen 2026-06-04). Fix: `brew install --cask <name> --force`, or remove the old app first. **App Store apps** (have `_MASReceipt`) can't be adopted at all — delete the App Store copy, then cask-install.

### macfuse / pdf2image are intentionally NOT in the Brewfile
macfuse triggers a sudo/kext dance; pdf2image's binaries clash with poppler's symlinks. Both were dropped 2026-06-04. Install macfuse by hand if a fresh machine needs it.

### Unsaved text is only as safe as swapfile (cost real notes 2026-07-31)
A tmux crash took unsaved nvim buffers with it and **nothing was recoverable**: `opt.swapfile = false` in `options.lua`, no `undofile`, and tmux-resurrect saving layout without pane contents — three independent reasons nothing was on disk. All three are closed now (`swapfile`/`undofile` on, `updatetime = 250`, `@resurrect-capture-pane-contents 'on'`). Recovery drill: `nvim -r` lists orphan swaps in `~/.local/state/nvim/swap/`. **`undofile` does not rescue a never-saved buffer** — only `swapfile` does; that's why both are on.

### Check for a native macOS shortcut before scripting a toggle
`cmd-alt-d` → `bin/dock-toggle` duplicated macOS's own ⌥⌘D (`com.apple.symbolichotkeys` key **52**, enabled by default). Both fired, autohide flipped twice, and the dock looked frozen. Sweep `defaults read com.apple.symbolichotkeys AppleSymbolicHotKeys` for the chord's modifier mask before binding one.

### A tiling WM and a window-mover app cannot share a window
A **tiled** window belongs to a workspace and a workspace to one monitor, so Magnet's Accessibility frame-move gets re-tiled home inside the same tick — it flashes onto the other display and snaps back, reading as rejection. Only `layout floating` windows escape. Use AeroSpace's own `move-node-to-monitor`. Where both apps hold a chord, **AeroSpace registers the global hotkey first and swallows it** — the other app never sees the key, so nothing needs disabling.

### macOS ships bash 3.2 — no fractional `read -t`
A fractional timeout (`read -t 0.05`) is floored to `0`, so it times out instantly and any peek-ahead silently returns empty. Use integer timeouts in `bin/` scripts. Cost the aero-add form an escape-sequence bug on 2026-07-30.

---

## Contracts the next agent must not quietly break

- No hardcoded brew prefixes in tracked files.
- **Never run git** (user-owned) and **never run provisioning** (`brew bundle`/`install`/`upgrade`, `bootstrap.sh`) — prepare, then hand off.
- Don't track `~/.claude` runtime state (history/sessions/projects/caches) in the repo.
- Skill **dependencies** (kol-docs framework, init-agent-context + algorithmic-art templates, the `bucket` CLI) live in `claude/packages/` — never bundled inside a skill. Skills reference them at `~/.dotfiles/claude/packages/`.
- **Secrets never go in tracked files as literals** — only as env-var refs (`${VAR}`) sourced from Bitwarden. The glif MCP uses `${GLIF_API_TOKEN}`; the live token lives in Bitwarden, never the repo.
- **Claude memory is repo-backed (2026-07-28)** — global tier `claude/memory/`, repo tiers `.kol/llm-memory/`; every `~/.claude/projects/<key>/memory` is a symlink maintained by kol-glass `sync.sh`. Never replace one with a plain dir; a repo joins by gaining `.kol/llm-memory/`, then a `sync.sh` run. Memory content is tracked → tier repos stay private (or scrub before publishing).
- **Don't test destructive paths against the live config.** aero-add's round-trip tests wrote a stray rule into `aerospace/aerospace.toml` and moved a hand-written rule into the generated block on 2026-07-30. Back up first, verify byte-identical after, and prefer apps that have no rule.
- **Tool docs: lookup first, prose after.** Order = Summary (2 lines max) → deps table → numbered Setup steps → commands block → flags table → *then* Why/Win/Future narrative. Never lead with essay prose. **State dependencies head-on in a table** (command → does → needs) — "one package, two commands, only one needs mpv" said sideways in prose cost a 3-rewrite back-and-forth on 2026-06-06. Canonical example: `docs/documentation/06-media-av/06-edge-tts.md`.

