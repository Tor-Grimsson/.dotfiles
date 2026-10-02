---
title: TUI tools under consideration — leaf, ghgrab, lazyrsync, tuxedo, kew
type: narrative
status: active
updated: 2026-09-29
description: Survey of five terminal tools raised together on 2026-09-29 — a markdown previewer, a partial-repo downloader, an rsync TUI, a todo.txt manager and a music player — with pros/cons and overlap against what the repo already runs. Nothing here is installed.
tags:
  - project/dotfiles
  - domain/tooling
  - pattern/tui
related:
  - "[[08-research/INDEX|research]]"
  - "[[documentation/01-shell-terminal/INDEX|Shell & Terminal]]"
  - "[[documentation/06-media-av/INDEX|Media & A/V]]"
  - "[[documentation/11-cloud-sync/INDEX|Cloud & Sync]]"
---

# TUI tools under consideration

**Status: under consideration, nothing installed.** Five tools raised on 2026-09-29. Sources are project READMEs/pages plus `brew info` — none were run. Each row says what we'd be overlapping.

## Install commands

Checked with `brew info --formula` on 2026-09-29 (MBP). **Not run — reference only.**

```sh
brew install leaf-markdown-viewer   # 1.28.3
brew install tuxedo                 # 2026.8.1
brew install lazyrsync              # 0.3.0
brew install kew                    # 4.3.8
```

`ghgrab` is **not in brew** — `npm install -g @ghgrab/ghgrab`, `cargo install ghgrab`, or `pipx install ghgrab`. It would land in the pipx lane (`bootstrap-cli.sh`).

## At a glance

| tool | what it is | what we have | overlap |
|---|---|---|---|
| **leaf** | terminal markdown previewer | `glow` + ref/note cards | high |
| **ghgrab** | pick-and-download files/folders from a git repo without cloning | nothing (`gh`, `git clone`, `curl`) | none |
| **lazyrsync** | rsync TUI with dry-run preview | nothing tracked (`rclone` covers cloud only) | none |
| **tuxedo** | todo.txt TUI + CLI | `kanban-tui` (ktui), Todoist MCP | partial |
| **kew** | offline music player | `mpd` + `rmpc` | high |

## leaf

Rust markdown viewer — [repo](https://github.com/RivoLink/leaf), [site](https://leaf.rivolink.mg/).

- **Does:** TOC sidebar with active-section tracking · fuzzy file picker + watch · vim keys · LaTeX and Mermaid · code blocks with line numbers, 40+ languages · GitHub alert callouts and task checkboxes.
- **Pros:** only option here that renders Mermaid/math; TOC helps long `docs/` files; brew-installable.
- **Cons:** the card system is built around glow (table dialect, `glow-style.json`, `ref --lint`) and leaf's rendering of that dialect is untested; second viewer for the same job.

## ghgrab

[repo](https://github.com/abhixdd/ghgrab) — Rust.

- **Does:** browse a remote repo tree, fuzzy search, preview, multi-select files/folders, download without cloning · GitHub/GitLab/Codeberg/Gitea/Forgejo · LFS · `ghgrab rel owner/repo` fetches the OS/arch-matched release artifact · repo keyword search · JSON agent mode and MCP server.
- **Pros:** fills a real gap (one folder out of someone's dotfiles); release matcher; Codeberg support.
- **Cons:** no brew formula; `gh`/`curl` cover single-file grabs; MCP server duplicates what `gh` already gives the agent.

## lazyrsync

[site](https://lazyrsync.westpoint.io/) — Rust, MIT, 0.3.0.

- **Does:** saved source→destination profiles · dry-run preview as a diff (adds/changes/deletes + stats) · `--delete` needs opt-in and confirmation · live progress with cancel · `user@host:/path` on either side · optional hardlinked numbered snapshots (`--link-dest`).
- **Pros:** no rsync tooling anywhere in the repo; guarded `--delete`; snapshots suit iMac↔MBP/NAS backup; works over SSH alongside `ssh/` and `ref/remote.md`.
- **Cons:** young (0.3.0) and thinly documented — platform support and profile-file location unverified; profiles are its own config, so tracking them in dotfiles is a decision; `rsync -avn` alias covers the dry run without a TUI.

## tuxedo

[repo](https://github.com/webstonehq/tuxedo) — single static binary.

- **Does:** todo.txt files as TUI and CLI (`add`, `list`, `do`, `pri`, `archive`, `--json`) · vim keys, `dd`, 50-level undo · natural-language input · QR/PWA phone capture into an inbox file · 5 themes, 3 densities · atomic writes · `done.txt` archive · hot-reloaded `config.toml`.
- **Pros:** plain-text storage, editable in nvim and safe to sync; brew-installable; JSON output for scripts/agents.
- **Cons:** duplicates `kanban-tui` and competes with the Todoist MCP; flat list vs ktui's board — different models, not a swap; the phone PWA needs a served endpoint.

## kew

[Codeberg](https://codeberg.org/ravachol/kew), [site](https://kewplayer.com) — pronounced "queue". GPLv2+, C.

- **Does:** `kew <keyword>` builds a playlist from a library search · gapless · album art in sixel terminals · spectrum visualizer · theme generated from cover art · lyrics · playlist editing, `.m3u` import/export · mp3, flac, opus, ogg, m4a/ALAC, aac, wav, webm · Linux, FreeBSD, Android, macOS, Windows.
- **Pros:** no daemon — one program; keyword playlists and art-derived theme; actively developed.
- **Cons:** `rmpc` + `mpd` is already configured and tracked (`mpd/mpd.conf`, `rmpc/config.ron`, `ref/media.md`); kew would sit outside that and need its own card; sixel need unchecked against Ghostty/kitty; no remote control or multi-client like mpd.

## Open questions

- leaf: does it render the ref/note card table dialect acceptably? (Try on one card before any wiring.)
- lazyrsync: install path, profile-file location, maturity.
- tuxedo vs ktui: which model do we want for tasks — flat todo.txt or board?

When any of these is installed it earns a `reference` doc under [[documentation/INDEX|documentation/]] and its section here becomes history.
