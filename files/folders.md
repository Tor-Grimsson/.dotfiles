# folders — quick jump targets

Filter: `files <word …>` · `[e]` = example · jump with `to <word>` · hand-kept, every path must be real

[e] — as typed:

```sh
files kol      # list every kol row
to kol         # one match cd's in, several fzf-pick
to             # no arg — pick from all of them
```

## dev — root projects apps

| path                                      | what                                                  |
|-------------------------------------------|-------------------------------------------------------|
| ~/dev/projects                            | all projects                                          |
| ~/dev/projects/kol-apps                   | all app repos (kol-client-*, kol-editor, …) |

## kol — ds ui

| path                                      | what                    |
|-------------------------------------------|-------------------------|
| ~/dev/projects/kol-ds-ui                  | design-system — ui      |

## kol — ds fxr

| path                                      | what                    |
|-------------------------------------------|-------------------------|
| ~/dev/projects/kol-ds-fxr                 | design-system — fxr     |

## kol — ds type

| path                                      | what                    |
|-------------------------------------------|-------------------------|
| ~/dev/projects/kol-ds-type                | design-system — type    |

## kol — studio

| path                                      | what                    |
|-------------------------------------------|-------------------------|
| ~/dev/projects/kol-studio                 | studio                  |

## kol — website web

| path                                      | what                    |
|-------------------------------------------|-------------------------|
| ~/dev/projects/kol-website                | website                 |

## kol — editor app

| path                                      | what                    |
|-------------------------------------------|-------------------------|
| ~/dev/projects/kol-apps/kol-editor        | editor app              |

## kol — media admin

| path                                      | what                              |
|-------------------------------------------|-----------------------------------|
| ~/dev/projects/kol-apps/kol-media-admin   | media-admin (kol-media R2 bucket) |

## kol — symlink aggregator

| path                                      | what                                          |
|-------------------------------------------|-----------------------------------------------|
| ~/dev/projects/kol-symlink                | docs aggregator — every repo, one vault       |
| ~/dev/projects/kol-symlink/repos          | the symlinked repo-docs trees (one per repo)  |

## kol — vault obsidian

| path                                      | what                                          |
|-------------------------------------------|-----------------------------------------------|
| ~/dev/projects/kol-vault                  | personal Obsidian vault                       |

## lobby

staging bays for issues/specs — the folder before `/lobby` is the flag name.
spec: docs/operations/systems/lobby/ · card: `ref-lobby`

| path                                      | what                                        |
|-------------------------------------------|---------------------------------------------|
| ~/dev/projects/kol-ds-ui/lobby            | design-system: component specs + UI issues  |
| ~/dev/projects/kol-dumpty/humpty/lobby    | agent behaviour: muzzle, output discipline  |
| ~/dev/projects/kol-website/lobby          | website: content + UI issues                |
| ~/dev/projects/kol-mirror/lobby           | mirror surface: UI issues + DS consumption  |
| ~/dev/projects/kol-monitor/lobby          | monitor.kolkrabbi.io: UI + DS consumption   |
| ~/dev/projects/kol-r2b2/lobby             | R2/B2 buckets: content + upload pipeline    |
| ~/dev/projects/kol-fxr/lobby              | design editor (fxr): UI + DS consumption    |
| ~/dev/projects/kol-chess/lobby            | chess app: UI + engine + DS consumption     |
| ~/dev/projects/kol-client/kol-client-olina/lobby | olina: client site UI + content       |
| ~/dev/projects/kol-client/kol-client-hrafn/lobby | hrafn: client site UI + content       |
| ~/dev/projects/kol-docs/kol-noter/lobby   | kol-noter: notes app UI + DS consumption    |
| ~/dev/projects/kol-branding/lobby         | kol-branding: brand hub, research + template |
| ~/dev/projects/kol-studio/lobby           | kol-studio: résumé, business, dashboard     |
| ~/dev/projects/kol-atlas/lobby            | kol-atlas: Atlas workspace, quote, DS use   |
| ~/dev/projects/kol-hq/lobby               | kol-hq: estate planning, structure, repo map |
| ~/dev/projects/kol-foundry/lobby          | kol-foundry: typefaces, proofs, foundry tools |
| ~/.dotfiles/lobby                         | dotfiles: tooling + config issues           |

## config — dotfiles bin ref docs scripts

| path                                      | what                                           |
|-------------------------------------------|------------------------------------------------|
| ~/.dotfiles                               | dotfiles root                                  |
| ~/.dotfiles/shell                         | zsh config (.zshrc, .p10k.zsh, .nanorc)        |
| ~/.dotfiles/bin                           | your CLI scripts (ref, files, img-*, au-*) |
| ~/.dotfiles/ref                           | ref-card data (tmux, nvim, git, …)             |
| ~/.dotfiles/files                         | this folder catalog (folders.md)               |
| ~/.dotfiles/docs                          | the per-tool docs catalog (Obsidian vault)     |

## config — claude

| path                                      | what                                            |
|-------------------------------------------|-------------------------------------------------|
| ~/.dotfiles/claude                        | repo-backed ~/.claude                           |
| ~/.dotfiles/claude/skills                 | your skills (ref-admin, log-work, lobby-*, …)   |
| ~/.dotfiles/claude/hooks                  | your hooks (agent-reinforce, footer-gate, …)    |
| ~/.dotfiles/claude/commands               | your slash commands                             |
