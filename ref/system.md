# system — quick reference

Filter: `ref-system <word …>` · `[e]` = example · pfx = tmux prefix

## theme — kol-theme terminals

| keys          | does                     |
|---------------|--------------------------|
| kol-theme     | --help · list themes     |
| `<leader>`ths | nvim theme switcher      |

[e] — as typed:

```sh
kol-theme gruvbox
```

----
doc: docs/documentation/09-productivity-desktop/08-kol-theme.md

## color — dark light scheme

| keys           | does                        |
|----------------|-----------------------------|
| kol-theme      | list themes · `*` = active  |
| kol-theme NAME | switch every surface        |
| `<leader>`ths  | nvim theme switcher         |
| kol-theme -h   | the help                    |

[e] — as typed:

```sh
kol-theme
kol-theme gruvbox
```

----
doc: docs/documentation/09-productivity-desktop/08-kol-theme.md

## clipboard capture — screenshots paste save drop

| keys     | does                            |
|----------|---------------------------------|
| pfx C-p  | capture menu (tmux)             |
| save     | ss-save.sh NAME DIR             |
| inbox    | clip-drop.sh                    |
| folder   | clip-drop.sh NAME               |
| note     | clip-drop.sh NAME --note        |
| review   | clip-drop.sh --review NAME      |
| file it  | clip-drop.sh --yazi             |
| annotate | clip-drop.sh --desc "1px low"   |
| lobby    | clip-drop.sh --humpty NAME      |
| the list | clip-drop.sh --lobby            |

[e] — from `~/dev`, save a shot then file one as evidence:

```sh
ss-save.sh topnav ~/dev
clip-drop.sh bingo
clip-drop.sh bingo --note
clip-drop.sh --humpty overload
```

----
doc: docs/scripts/08-system.md

## agent-drop — queue watcher launchd

drop a file, get a report beside it · creates only, edits nothing

| keys                 | does                                    |
|----------------------|-----------------------------------------|
| ~/_inbox/agent/      | drop files here                         |
| agent-drop           | process the queue now                   |
| agent-drop --dry-run | list what would run, move nothing       |
| agent-drop --init    | create the queue folders                |
| .result.md           | the report, beside the original         |
| done/                | inputs land here after                  |
| .log                 | every run, appended                     |

[e] arm the watcher · `cp ~/.dotfiles/macos/launchd/com.kolkrabbi.agent-drop.plist ~/Library/LaunchAgents/`
[e] then · `launchctl bootstrap "gui/$(id -u)" ~/Library/LaunchAgents/com.kolkrabbi.agent-drop.plist`
[e] NOT armed by default — headless runs cost money

----
doc: docs/operations/systems/headless-agents/INDEX.md

## emoji — pick and render

two vocabularies, do not mix them

| type      | does                                       |
|-----------|--------------------------------------------|
| emo       | pick a glyph -> clipboard has the emoji    |
| emo -n    | pick -> clipboard has :shortcode:          |
| emojify   | filter — :shortcode: in text becomes emoji |
| emojify --list `<word>` | find a shortcode by name     |

| gotcha    | fact                                       |
|-----------|--------------------------------------------|
| the vocab | emojify 2562 github names · emoji-fzf 4440 |
|           | unicode names — :astronaut: is ONLY in the |
|           | second, emojify leaves it as literal text  |
| so        | emo -n reads emojify's list, not emoji-fzf |
| the file  | holds :rocket: · the terminal shows it     |

----
doc: docs/documentation/01-shell-terminal/30-emojify.md


## grant — gate git window agent

the agent is git-denied by default (`claude/hooks/git-gate.sh`) · this opens a
time-boxed window for READ-ONLY git + downloads, never for a commit or push

| you type            | you get                                     |
|---------------------|---------------------------------------------|
| prefix g            | toggle — closed opens 15m · open revokes    |
| agent-grant         | open (or extend) a window · default 15 min  |
| agent-grant 45      | same, 45 minutes                            |
| agent-grant off     | revoke now                                  |
| agent-grant status  | time left · exit 1 when closed              |

| gotcha    | fact                                          |
|-----------|-----------------------------------------------|
| the flag  | ~/.claude/.agent-grant — never tracked      |
| open ≠ all| clone · fetch · wget · curl yes — write git no |
| where     | statusline shows the window while it is open  |
| 1 of 3    | siblings below — config-grant · publish-grant |

[e] — as typed:

```sh
agent-grant 30
agent-grant status
agent-grant off
```

----
doc: docs/operations/systems/claude-harness/08-grants-and-gates.md


## config-grant — gate settings hooks permission window agent

the agent may not edit its own config (`claude/hooks/config-gate.sh`) · this opens
a time-boxed window for that AND for `pnpm publish` · same CLI shape as agent-grant

| you type              | you get                                     |
|-----------------------|---------------------------------------------|
| config-grant          | open (or extend) a window · default 15 min  |
| config-grant 45       | same, 45 minutes                            |
| config-grant off      | revoke now                                  |
| config-grant status   | time left · exit 1 when closed              |
| config-grant toggle   | closed opens 15m · open revokes             |

| gotcha    | fact                                          |
|-----------|-----------------------------------------------|
| the flag  | ~/.claude/.config-grant — never tracked     |
| what config | settings.json · keybindings · .mcp.json ·   |
|           | `claude/hooks` · `claude/agents` · any        |
|           | CLAUDE.md · bin/agent-grant · bin/config-grant|
| why those | a gate the agent can edit is not a gate       |
| config half | shut = DENY · open = allow                  |
| publish half| shut = NO OPINION · open = allow — the      |
|           | window only ever ADDS power to publish        |
| separate  | agent-grant does not open this · opening git  |
|           | read must never hand over the permission file |

[e] — as typed:

```sh
config-grant 15
config-grant status
config-grant off
```

----
doc: docs/operations/systems/claude-harness/08-grants-and-gates.md


## publish-grant — window lobby ticket pnpm agent

the third window · nobody types it · `claude/hooks/lobby-inbox.sh` stamps it for 2h
when a ticket lands in a registered lobby inbox, so the pipeline can ship unattended

| you type              | you get                                     |
|-----------------------|---------------------------------------------|
| (no command)          | opened by hook, not by hand                 |
| cat ~/.claude/.publish-grant | the expiry epoch, if open            |
| rm ~/.claude/.publish-grant  | revoke by hand                       |

| gotcha    | fact                                          |
|-----------|-----------------------------------------------|
| the flag  | ~/.claude/.publish-grant — never tracked    |
| opens     | pnpm publish ONLY — never the config half     |
| why       | else any file dropped in any inbox would give |
|           | the agent write access to its own permissions |
| length    | 2h · slid forward by each allowed publish     |
| a 🗄️ entry | collection tickets stamp nothing              |
| snapshot  | hooks load at SESSION START — one registered  |
|           | mid-session does not fire until a restart     |

[e] — as typed:

```sh
cat ~/.claude/.publish-grant
rm ~/.claude/.publish-grant
```

----
doc: docs/operations/systems/claude-harness/08-grants-and-gates.md
