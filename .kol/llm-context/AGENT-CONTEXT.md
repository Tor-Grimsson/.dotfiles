---
_template:
  version: 1
  path: .kol/llm-context/AGENT-CONTEXT.md
  sync: skip
---

# dotfiles — Agent Context

Current state + operational reference for `~/.dotfiles`. Updated at the end of each significant session.

For chronological detail see `session-log/`. For load-bearing rules see `ARCHITECTURE.md`. For the *why* see `HISTORY.md`. For speculative work see `../llm-plan/`.

**Last updated:** 2026-09-21 (106) (**`prefix ,` could not delete the name it pre-filled**) — the 09-03 `vared` pre-fill broke on the iMac: the popup runs `zsh -f`, but zsh still picks the **vi keymap when `$EDITOR` contains "vi"** (`nvim` does), and vi-insert backspace stops at the insert point, so the pre-filled name sat behind it. One line, `bindkey -e` in `tmux/window-rename.zsh`; keymap verified `emacs`, **not tried in kitty**, and why the MBP was spared is a guess. Also answered, nothing changed: Ghostty-vs-kitty tmux differences are the emulators, and a `/rosa` read-only on a Wi-Fi outage — **the router's radio is the fault, not the Macs** (iMac Connected at -41 dBm but MCS 0 / 6 Mbps; router pings 100 % lost over Wi-Fi, 0 % over Ethernet). See `session-log/2026-09-21-rename-popup-vi-keymap-and-router-wifi.md`. — Prior: 2026-09-20 (105) (**a recipe someone else wrote, folded into the git doc**) — a user-supplied `fetch` + `reset --hard origin/main` + `clean -fd` sequence (full local discard, tracked + untracked, to mirror the remote) added as its own subsection in `docs/documentation/17-git/01-git.md` § Undo, plus a matching `hard-mirror remote` card in `ref/git.md` and three new flag rows (`clean -fd` · `clean -nd` · `reset --hard origin/X`). `ref --lint` stayed clean at 27. See `session-log/2026-09-20-hard-mirror-remote-git-doc.md`. — Prior: 2026-09-04 (104) (**the signal I filtered out was the one he asked for**) — `agent grim` now carries **three states, not a filter**: `Claude needs your permission` → attention (red), `Claude is waiting for your input` → **waiting** (accent), else idle. I had dropped the second as noise because it also fires on a session left alone — and that is precisely *an agent stopping to ask you something*, the case the panel was built for. A kol-ds-ui agent asked a question and nothing reached the desk. **A signal that is inconvenient to disambiguate is still a signal; the answer is a second state, not a filter.** Then the flag would not let go: `UserPromptSubmit` is the only event meaning *the user answered*, and I had argued it out earlier — right for permission prompts, wrong for the other half, so three rows sat flagged 21–44 minutes. **Three clears now, one per way of answering** (`PostToolUse` approved · `Stop` denied · `UserPromptSubmit` answered), plus a **tick box** on every flagged row, because *a status display must never be the only thing that cannot change its own status* — every clear rides an event, and an event that does not fire strands the row. The panel also stopped inventing its own chrome: `agent` muted on top, `grim` in the accent head over the hairline, keybind hint where its siblings put theirs. Also: **first client-lobby ticket closed both ends** — `kol-link-stops-at-the-wrong-package-json` from kol-client-olina, one `repo_root()` lookup causing two symptoms at a pnpm workspace root; the refusal now NAMES the apps that import the package and `--status` walks the members, verified by running it in that repo, receipt returned and its session messaged. New **`ref-jargon`** card (what our own marks and state words mean) pointed at from `quick`; new **`/what`** output contract — *most of that should not have been said at all*, distinct from `/simply` (say it shorter) and `/dump` (findings unparsed); `claude-bullet`→**`bullet`**, `claude-clear`→**`simply`**. **Two patch scripts died on an assertion after editing in memory, so a change I reported as applied had not been written** — both caught by the next test. See `session-log/2026-09-04-agent-grim-clears-a-ticket-closed-and-what.md`. — Prior: 2026-09-03 (103) (**agent grim — and five bugs that all said "nothing is there"**) — the desk gained a roster of every live Claude session: red when one is blocked on a permission prompt, clickable to land in its pane, twinned with `prefix C-j` (`bin/agent-grim` + `bin/agent-pick` + a five-event hook shim, panel 0 of `kol-desk.widget`). **The roster is DISCOVERED, not remembered** — one `tmux list-panes` and one `ps`, intersected; hook records carry state only. Built the other way round first, and it was blind to **five of six agents already running** and would keep a ghost forever on any missed `SessionEnd`. **Five defects in one afternoon, one shape: a check that could not RUN was read as a negative result.** `tmux` is absent from the PATH a GUI app gets, so the liveness sweep deleted every record; `list` guarded on a state dir that need not exist; `attention` required a record no pre-existing session had; `go` was silently inert because every jump is `|| true`-guarded; and the roster itself asked the wrong source. Each rendered as *no sessions open*. **An inability to verify is not evidence of absence** — and each was caught only by a test carrying a case known to pass. **Two more were in my own harness, not the code** — `set -- $s` does not word-split in zsh, and fzf's `--filter` made a valid `become` bind look rejected; both nearly shipped a "fix" for working code. Also: `lobby --watch` now follows the tickets this repo **sends** (`LOBBY OUT — <slug> → <dest> · inbox → done`, resolved from each receipt's `Entry:` at its destination) instead of waiting for someone to write back; **kol-client-olina** and **kol-client-hrafn** joined the registry with full lobbies, both directions (11 ledgers, lint clean); `/ag-init` step **6c restored** — the boot package check the user wanted back, cut 2026-08-31; `/check` renamed **`/scan`**; `ref-quick` added as a **pointer view** over the cards (nothing copied, a dead pointer fails the lint); `prefix ,` pre-fills the window name at last (`vared`, because `read` cannot seed a buffer and macOS ships bash 3.2). Measured against my own claim: the cards are **6.7 % prose**, and the only duplicated flag explanations outside `ref-git § flags` were two lines I wrote this session. See `session-log/2026-09-03-agent-grim-lobby-out-quick-and-a-rename-that-remembers.md`. — Prior: 2026-09-02 (102) (**the file nobody read, and the receipts nobody here owed**) — `LLM_RULES.md` is symlinked into ten repo roots and was read by **nothing**: no hook injected it, CLAUDE.md auto-discovery does not pick it up, and neither init skill listed it. The bulletin skill's first paragraph claimed the opposite, and I posted an entry to it on 08-31 believing that. A kol-website session surfaced it — *"the ag-init skill doesn't list it and I skipped it"*. **Same class as `ag-init-asserts-a-nonexistent-hook`: a mechanism described as running that never ran.** Fixed with a `SessionStart` hook (`claude/hooks/bulletin.sh`), not a sentence — a skill only fires if someone invokes it. It prints the last 7 days (3 full + headlines) from the **canonical** file, so the two repos holding stale regular-file copies still get the real broadcast; step 1b added to **both** init twins as belt to that brace. Also: the watch now reports **only this repo's** receipts — I had scoped tickets the day before and left receipts estate-wide on my own reasoning, then narrated **30** receipts owed by kol-website and kol-chess. *"You have ur lobby they have theirs"* covered both halves; widening it was mine. And three new skills, each answering exactly one question and reporting nothing else: **`/check`** stale KOL versions (renamed **`/scan`** 2026-09-03) · **`/bump`** applies them · **`/ticket`** this repo's queued and owed in ≤3 lines — built after I first shipped them under the user's own words **inverted**, and after being told to ask before changing things. Harness docs, `ref-skill` and the skill count (73 → **78**) squared. See `session-log/2026-09-02-llm-rules-hole-receipt-scoping-glance-skills.md`.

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
| `ref/` + `bin/ref` + `bin/note` | **26 linted** (2026-09-03; `popup` added, `quick` is a pointer VIEW and is deliberately not a card) — glow-rendered tables, filtered by section-title word. `bin/ref --lint` guards both families |
| `ubersicht/` | **one** desk widget since 2026-08-14 — `kol-desk.widget`, symlinked into `~/Library/Application Support/Übersicht/widgets/`, **four** panels in one flex column: agent grim (live sessions, red when blocked, click to jump) · bookmarks · notes (clickable checkboxes) · reference (the ref/note cards, three clicks deep). Reads files directly, no daemon. Separate widgets could not see each other, so each guessed the next one's height — that is why they are one |
| `shell/` `git/` `ssh/` `iterm/` `vscode/` `mpv/` `nvim/` `tmux/` `bin/` `scripts/` | the usual dotfiles configs + helper scripts |
| `.kol/llm-context/` | this agent-context protocol |
| `LLM_RULES.md` + `claude/skills/{init-agent,log-work}` | session-boot protocol — global skills; repo-local `.claude/` retired 2026-07-03 |

`claude/skills/` — **79 skill dirs** as of 2026-09-03 (`what` added; `check`→**`scan`**, `claude-bullet`→**`bullet`**, `claude-clear`→**`simply`** — the `claude-` prefix is being dropped where the bare word is free. `bump` · `ticket` joined 2026-09-01; the 2026-08-09 second cut retired 13 to `_tmp`). **`/scan` reports stale KOL versions · `/bump` applies them · `/ticket` glances at this repo's lobby** — each one answers exactly its own question and reports nothing else, which is the whole reason they exist. **`/what`** is the newest output contract — *most of that should not have been said at all*, where `/simply` means *say it shorter* and `/dump` means *you puked findings unparsed*. The mode family escalates: `/jana` answer only · `/rosa` research with zero writes · `/nala` research plus scratch writes, deliverable is a diff. Canon source is `~/dev/projects/kol-system/claude/skills/`; curated copies live here and are bundled self-contained (ARCHITECTURE §4). The `tmpl-` prefix is the output-contract family; `kol-*` the design-system/CDN family; `scaffold-*` the repo-shaping family.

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

- **A shell verification loop must carry a positive control** (2026-08-14) — `set -- $q` does **not** word-split in zsh, so a 28-query check ran every query as one bogus card name and returned nothing; that empty result was reported as proof the cards were gated. The gating was real, but one named case (`ref-desk refresh`) had always worked. **Never report a check that has not been shown to succeed on a case known to pass.**
- **Four blocks of card knowledge have no `note/` home** (2026-08-14) — `note/repo.md` (the per-repo encyclopedia the generator no longer emits), `note/theme.md` (`## theme gotchas`), an emoji card, humpty's five laws. Left on their ref cards rather than inventing note cards; the user's call.
- **4 dead paths in `files/folders.md`** (2026-08-14) — `~/dev/projects/kol-ds-fxr` (this machine has `kol-fxr`), `kol-apps/kol-media-admin`, `kol-symlink`, `kol-symlink/repos`. Pre-existing; not guessed at, because a wrong fix breaks the other machine.
- **`bin/ref` `usage()` is stale for the media card** (2026-08-14) — still says "rmpc · torrent · media scripts"; the card now carries `## image` `## video` `## audio` `## download`. Also `kol-dumpty/ubu-roi` sits on disk with no meaning row in the repo map.

- **A disabled AeroSpace looks exactly like broken keybinds** (2026-08-14) — `cmd-alt-shift-d` = `enable off`, one held shift from `cmd-alt-d`, and while disabled AeroSpace ignores EVERY key, so the whole `ref-desk widgets` table reads as dead. **`aerospace enable on` is the only way back** — no chord can do it. `ref/desk.md:91` documents the kill switch but not the return; whether it gains that row is the user's call.
- **The desk column refreshes on ONE 10s tick** (2026-08-14) — the merge gave all three panels the fastest panel's rate (bookmarks and reference were 30s). Three `cat`s, so cheap, but it is a real behaviour change. A render error in any panel also takes all three down; per-panel isolation is not built.
- *(Closed by the merge: the three-way widget offset coupling. Separate widgets each guessed the next one's height — one constant was 2px off per row. `kol-desk.widget` stacks them in normal flow, so no widget measures another.)*

- **Wide markdown TABLES still overflow the yazi preview** (2026-08-04) — and it is the renderers, not us. Prose and frontmatter are fixed exactly; **neither mdcat nor glow shrinks a table to the requested width** — `docs/INDEX.md` at w=80 measures 236 · 236 · 224 across the three modes. **Answered rather than fixed 2026-08-05:** `O` → *md-preview (as previewed)* opens it in `less`, which scrolls sideways. The pane still cannot.
- **A duplicate `.claude/settings.json` sits at the repo root** (2026-08-05) — the Figma plugin install wrote its enablement at *both* user and project scope, and the project copy resurrects the repo-local `.claude/` retired 2026-07-03. The move to `_tmp/` was **denied by a permission classifier**; it is still there. Cosmetic — `claude/settings.json:38` (user scope) is what makes the plugin work in every repo.
- **Pad lines look + llm-pick `history` row both await the user** (2026-08-06) — a kitty-sticky screenshot to match, and a yes/no; live in `~/.cache/plan.md`.
- **`tmux/layout-picker.sh:3` says `prefix C-d`** — the live bind is `prefix C-o` (`C-d` is `pane-layout.sh`). One-line comment drift found in the 2026-08-04 popover audit, not corrected.
- **The `/humpty:<name>` namespace problem closed by removal** (2026-08-09) — humpty is now **uninstalled**, not just disabled: plugin, marketplace registration and every `settings.json` reference are gone on both machines. The bare dotfiles copies are the only live skills. The brief stays as history: `session-bridge/handoff-2026-08-03-1830-plugin-skills-namespace-problem.md`.
- **`~/.claude/plugins/cache/humpty/` is orphaned on disk** (2026-08-09) — unreferenced by any manifest, so it cannot load. Left in place rather than deleted; whether it goes to `_tmp/` is the user's call.
- **Plugin state cannot travel between machines** (2026-08-09) — `~/.claude/plugins/` is untracked by contract, so an install or uninstall on one machine has zero effect on the other. Repeat plugin removals per machine; only `claude/settings.json` syncs.
- **`claude/settings.json` must stay free of per-session state** (2026-08-09, user ruling) — it is ONE file shared by both machines and that is the point of the repo. A top-level `model` key arrived from the iMac and was cut. Anything that writes a per-machine or per-session value into this file will re-collide on the next sync.
- Three arcs closed — desk scoping, the lobby system, Magnet → Rectangle (2026-08-01). humpty publishing is 🏁 for **install and enforcement** (2026-08-03, verified on both machines) but not for skill access, per the item above. The 11 contested `ctrl-alt` chords are gone with Magnet itself; Rectangle's ten letter-chords live on `cmd-ctrl`, carded at `ref-desk rectangle namespace`.
- **Parked** in `llm-plan/01-parking-lot.md`, added at the humpty milestone — each is the user's call, none is a task: the **18 skills shadowed** in both humpty and dotfiles · **8 concepts, 0 packaged** (`concepts/09-memory` never written) · the **seven-TUI live cut** (paper verdict vifm, carried unchanged from 2026-08-01).
- **When something that always worked stops working, change only the one thing that changed** (2026-08-26) — `prefix ,` died because a tmux upgrade made `-h 1` leave zero content rows once the border is counted; `-b none` was the entire fix. Having found that, the popup's *placement* was then rewritten twice on appearance complaints — `-x W` dropped for the 50%×50% default, then for `-x C` — when placement had never been at fault. `-x W` is deliberate: the prompt sits under the window's own tab. Restored, and the bind's comment now forbids it in the imperative.
- **A receipt has two fields for one state and only one is maintained** (2026-08-31, the user's call) — `lobby-return.sh` appends a `## RETURNED` section and never rewrites the `**Last known:**` header, so a round-tripped receipt has no single field that states where it stands and a reader picks one by accident. Either the returner maintains the header, or the header is documented as informational and every reader keys off the newest section. `bin/lobby:227` now reads the section first, so nothing is broken — this is the duplication, not a defect. Moved here from `lobby/done/LobbyWatchSkipsEveryReturn.md` at its close.
- **The lobby is empty** (`~/.dotfiles/lobby/`, read with `/lobby-list`, `/ticket` or `prefix Ctrl+K`) — queue cleared 2026-08-31 (`LobbyWatchSkipsEveryReturn` + `ag-init-kol-check-blind-to-fresh-versions` closed); `document-config-and-publish-grants` closed 2026-08-24, resolution in `lobby/done/`. **The lobby is where work-not-yet-started lives — not this file.**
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

