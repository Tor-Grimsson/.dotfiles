# brew — what is installed

Filter: `ref-brew <word …>` — a word from a title or from any description.
GENERATED from `brewfile-cli` and `brewfile-gui` on read: edit those, never this file.

## brew cli tools — shell & prompt

| tool | from | does |
|---|---|---|
| tmux | brew | Terminal multiplexer |
| powerlevel10k | brew | Active prompt — sourced from Homebrew in .zshrc, config ~/.p10k.zsh (rainbow/powerline) |
| starship | brew | Parked alternate prompt — config ~/.config/starship.toml (Gruvbox); init line is commented in .zshrc, flip to switch back |
| zsh-completions | brew | Extra zsh completion definitions |
| zsh-syntax-highlighting | brew | Fish-like zsh syntax highlighting (sourced last in .zshrc) |
| zsh-autosuggestions | brew | Fish-like history autosuggestions (grey ghost-text) |
| fzf-tab | brew | Replace the zsh completion menu with an fzf picker |
| zsh-vi-mode | brew | Modal (vi) command-line editing — gated by VI_MODE in .zshrc |

## brew cli tools — file & navigation

| tool | from | does |
|---|---|---|
| tree | brew | Print directory trees |
| yazi | brew | TUI file manager (Rust, async I/O) |
| sevenzip | brew | 7-Zip — yazi preview backend: browse/extract inside archives |
| resvg | brew | SVG renderer — yazi preview backend for .svg |
| chafa | brew | ASCII/unicode-block image renderer — yazi's fallback when it can't detect a native image protocol (e.g. over SSH+tmux); iTerm2 direct never needed it |
| broot | brew | Tree navigation + fuzzy jump |
| vifm | brew | vi file manager — vifmrc is a .vimrc dialect, :rename edits names as text |
| midnight-commander | brew | `mc` — dual-pane commander, Alt+, flips split orientation, 39 skins |
| xplr | brew | Lua-programmable layouts (Horizontal/Vertical nested arbitrarily) |
| ranger | brew | Python, miller + multipane view modes |
| superfile | brew | `spf` — live-variable panel count, ships a gruvbox theme |
| lf | brew | Go, ranger-like, ratios only |
| nnn | brew | C, minimal, ratios only |
| glow | brew | Render markdown in the terminal (used by scripts + Quick Actions) |
| mdcat | brew | Markdown renderer — yazi .md previewer + `M` full-screen viewer (clean headings, inline iTerm2 images) |
| watch | brew | Run a command on an interval, fullscreen output (procps-ng) |
| emojify | brew | Convert :shortcodes: in text to emoji — a filter, not a picker (picker = emoji-fzf, uv-managed) |
| chawan | brew | TUI web browser (text-mode, renders in terminal) |
| w3m | brew | Classic text-mode browser — instant, no JS; -dump renders HTML to stdout |
| gcalcli | brew | Google Calendar from the terminal — agenda/week/month, natural-language quick-add (needs a one-time OAuth client; token is machine-local, not in the repo) |
| mosh | brew | SSH replacement that survives IP roaming / laptop sleep / wifi drops — pairs with tmux auto-attach for remote-box work |
| tailscale | brew | Tailnet mesh VPN — the CLI/daemon build (tailscaled), NOT the sandboxed GUI, so a Mac can be an SSH server on the tailnet. Setup: docs/operations/04-remote-machine/03-tailscale-remote-access.md |

## brew cli tools — modern cli core

| tool | from | does |
|---|---|---|
| fzf | brew | Fuzzy finder — interactive filter for files, history, any list |
| atuin | brew | Shell-history search — SQLite DB, context (exit code/cwd/host), scoped search; takes over fzf's Ctrl-R (init wired in .zshrc) |
| fd | brew | Friendly, fast `find` replacement (respects .gitignore) |
| bat | brew | `cat` with syntax highlighting + line numbers (also the fzf preview) |
| eza | brew | Modern `ls` — colors, tree view, git status (maintained exa fork) |
| ripgrep | brew | Fast recursive content search (`rg`) — pairs with fzf |
| par | brew | Paragraph reformatter — balanced line-wrapping with no orphans (nvim `:%!par N`) |
| zoxide | brew | Smarter cd — `z` jumps to frecency-ranked visited dirs (init wired in .zshrc) |
| dust | brew | Modern `du` — tree view of what's eating disk, biggest-first (du-dust, Rust) |
| tealdeer | brew | `tldr` — community cheat-sheets of real examples per command (fast Rust client) |

## brew cli tools — tmux session/project managers

| tool | from | does |
|---|---|---|
| sesh | brew | Smart tmux session picker — fuzzy-finds running sessions, config, and zoxide dirs; being run against tmux-sessionx (TPM); docs/documentation/01-shell-terminal/17-sesh.md |
| tmuxinator | brew | Define a project's full window/pane layout in YAML, `tmuxinator start` to launch it — hand-typed templates; docs/documentation/01-shell-terminal/18-tmuxinator.md |
| tmuxp | brew | Same idea as tmuxinator, but `tmuxp freeze` snapshots an already-running session's layout into a config — tmuxinator has no equivalent; docs/documentation/01-shell-terminal/19-tmuxp.md |

## brew cli tools — deduplication

| tool | from | does |
|---|---|---|
| jdupes | brew | Fast exact-dupe finder (fork of fdupes) — quick CLI sweeps |
| rmlint | brew | Dupes + empty dirs/broken links; emits a reviewable delete script (reflink-aware) |
| czkawka | brew | czkawka_cli — exact AND fuzzy (similar images / video / music) |

## brew cli tools — dev & languages

| tool | from | does |
|---|---|---|
| neovim | brew | Vim fork, extensible |
| tree-sitter-cli | brew | Parser-generator CLI — nvim-treesitter (main branch) builds its parsers with it (formula "tree-sitter" is just the lib, which neovim already pulls in) |
| node | brew | JavaScript runtime (global fallback; per-project versions come from fnm) |
| pnpm | brew | Fast, disk-efficient JS package manager (can self-manage node) |
| fnm | brew | Fast Node version manager — per-project Node via .nvmrc, auto-switch on cd; docs/documentation/16-version-management |
| pipx | brew | Install Python CLI apps in isolated venvs (one app per env) |
| edge-tts | pipx | clipboard TTS, docs/documentation/06-media-av/06-edge-tts.md |
| uv | brew | Fast Python project/dep/version manager (+ uvx tool runner) |
| llm | uv | terminal LLM client, docs/documentation/04-dev-languages/09-llm.md |
| pdf2image | uv | PDF→raster; avoids the poppler-symlink clash the brew formula has |
| emoji-fzf | uv | fzf emoji picker, `emo` function in shell/.zshrc |
| jq | brew | Command-line JSON processor |
| yq | brew | Command-line YAML/JSON processor (jq for YAML; reads .md frontmatter — au-tag.sh) |
| duckdb | brew | In-process analytical SQL — queries JSON/CSV/parquet in place, no server; feeds sqlit via bin/vault-db; docs/documentation/04-dev-languages/16-duckdb.md |
| gh | brew | GitHub CLI — PRs/issues/releases/CI + `gh api`; docs/documentation/04-dev-languages/12-gh.md |
| lazygit | brew | Git TUI — stage hunks, commit, branch, rebase, stash, resolve conflicts from a keyboard UI; tmux popup on prefix C-g; docs/documentation/04-dev-languages/15-lazygit.md |

## brew cli tools — network & security

| tool | from | does |
|---|---|---|
| nmap | brew | Port scanner |
| arp-scan | brew | ARP scanning + fingerprinting |
| iperf3 | brew | Network throughput measurement (TCP/UDP/SCTP) |
| bitwarden-cli | brew | Bitwarden password manager CLI |
| clamav | brew | Antivirus — driven by scripts/transmission_scan.sh quarantine |

## brew cli tools — media & torrents

| tool | from | does |
|---|---|---|
| mpv | brew | Terminal-friendly media player |
| ffmpeg | brew | Audio/video convert, record, stream |
| handbrake | brew | Video transcoder (HandBrakeCLI) |
| yt-dlp | brew | Download video/audio from YouTube, TikTok + ~1800 sites; `-x` rips audio (whisper feed) |
| transmission-cli | brew | Lightweight BitTorrent client |
| whisper-cpp | brew | Speech-to-text (OpenAI Whisper in C++) |

## brew cli tools — pdf & images

| tool | from | does |
|---|---|---|
| imagemagick | brew | Image manipulation toolkit |
| ghostscript | brew | PDF/PS rasterizer — gs; ImageMagick's PDF/EPS delegate (img-convert.sh, pdf-to-png.sh) |
| img2pdf | brew | Images → PDF (lossless JPEG embedding) |
| pdf2svg | brew | PDF → SVG (vector) |
| potrace | brew | Bitmap → SVG tracer (logo/lineart vectorising); reads PNM/BMP only — feed it via ImageMagick |
| pngpaste | brew | Paste clipboard PNG to a file |
| tesseract | brew | OCR engine — text out of images and scanned PDFs (tesseract in.png out) |
| tesseract-lang | brew | every OCR language pack beyond English (isl, deu, …) — tesseract -l isl |

## brew cli tools — documents & publishing

| tool | from | does |
|---|---|---|
| pandoc | brew | Universal document converter (md→PDF/HTML/…); drives a PDF engine — docs/documentation/13-documents/ |
| typst | brew | Modern typesetting engine — Pandoc's fast default PDF engine (--pdf-engine=typst) |
| weasyprint | brew | HTML+CSS→PDF (CSS Paged Media, no browser) — Pandoc's CSS engine (--pdf-engine=weasyprint) |
| entr | brew | Re-run a command when files change (watch mode) — pdf-from-md.sh -w |

## brew cli tools — system & cloud

| tool | from | does |
|---|---|---|
| fastfetch | brew | System info banner (neofetch successor — neofetch was pulled from Homebrew) |
| htop | brew | Interactive process/resource monitor (TUI) — live system stats, CPU/mem, find & kill hoggers |
| btop | brew | Themeable resource monitor, live system stats (boxed cpu/mem/net/proc panels) — kol-theme consumer; htop stays for quick kills |
| rclone | brew | Rsync for cloud storage |

## brew gui apps — browser / terminal / editor

| tool | from | does |
|---|---|---|
| firefox@developer-edition | cask | Web browser |
| ghostty | cask | Terminal emulator (GPU, Zig) — trialing vs iTerm2 for CPU |
| kitty | cask | Terminal emulator (GPU) — evaluating for skitty-notes + Kitty plugins (kol-terminality) |

## brew gui apps — window / launcher / menu bar

| tool | from | does |
|---|---|---|
| aerospace | cask | Tiling window manager (i3-like, keyboard-driven) |
| rectangle | cask | Floating-window snapping (halves/quarters/thirds) — replaced Magnet 2026-08-01: gaps + PER-EDGE margins, all `defaults write` keys, so the geometry lives in macos/defaults.sh instead of a GUI |
| ubersicht | cask | Desktop widget engine (JSX/WebView) — hosts simple-bar (the menu bar) + kol-bookmarks.widget; config: ubersicht/ |
| raycast | cask | Launcher / command palette |

## brew gui apps — file managers / file utils

| tool | from | does |
|---|---|---|
| marta | cask | Two-pane file manager |
| namechanger | cask | Batch file renaming |
| keka | cask | Archiver |
| qlmarkdown | cask | Quick Look markdown preview in Finder (Space on a .md); open the app once to register |
| syntax-highlight | cask | Quick Look syntax colours for code in Finder (Space on .css/.js/.sh …); open the app once to register |

## brew gui apps — cleanup

| tool | from | does |
|---|---|---|
| appcleaner | cask | App uninstaller |
| pearcleaner | cask | App uninstaller (open source) |

## brew gui apps — screen capture / recording

| tool | from | does |
|---|---|---|
| kap | cask | Screen recorder |
| openscreen | cask | Screen recorder + video editor (siddharthvaddem tap) |

## brew gui apps — notes / dev / remote

| tool | from | does |
|---|---|---|

## brew gui apps — password manager

| tool | from | does |
|---|---|---|
| bitwarden | cask | Password manager (desktop) |

## brew gui apps — fonts

| tool | from | does |
|---|---|---|
| font-meslo-lg-nerd-font | cask | Nerd Font (terminal/powerline glyphs) |
| font-meslo-for-powerlevel10k | cask | MesloLGS NF — the exact font iTerm profile + p10k reference |
| fontgoggles | cask | Font viewer for many font formats |

## brew gui apps — vs code extensions

| tool | from | does |
|---|---|---|
| ahmadawais.shades-of-purple | vscode |  |
| bradlc.vscode-tailwindcss | vscode |  |
| esbenp.prettier-vscode | vscode |  |
| oderwat.indent-rainbow | vscode |  |
