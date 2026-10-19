# remote — quick reference

Filter: `ref-remote <word …>` · ssh · mosh · tailscale · vnc · smb — biskup & acyr
local listeners · PIDs · kill → `note-network`

## hosts — imac acyr ip tailnet

| host          | address                            |
|---------------|------------------------------------|
| biskup        | 100.116.173.43 — the iMac, tailnet |
| acyr — LAN    | 192.168.1.23 — `~/.ssh/config`     |
| acyr — tailnet| 100.120.6.62 — off-LAN             |
| ubuntu-vm     | 192.168.1.40 — user kolkrabbi      |
| this device   | `tailscale ip -4`                  |

[e] — as typed:

```sh
tailscale status
tailscale ip -4
ping -c 2 100.116.173.43
```

## ssh

| keys                          | does                              |
|--------------------------------|------------------------------------|
| `ssh biskup@100.116.173.43`   | iMac, keyless via tailscale SSH   |
| `ssh acyr`                    | LAN 192.168.1.23, auto-tmux       |
| `ssh acyr@100.120.6.62`       | acyr, off-LAN via tailscale       |
| `ssh biskup@<ip> '<cmd>'`     | one-shot, no tty — scripts, agents |
| `-o BatchMode=yes`            | never hang on a password prompt   |
| `-o ConnectTimeout=8`         | fail fast when the host is asleep |

[e] — as typed:

```sh
ssh biskup@100.116.173.43
ssh -o BatchMode=yes -o ConnectTimeout=8 biskup@100.116.173.43 'uptime'
ssh biskup@100.116.173.43 'ls -d /Volumes/*'
```

## scp — copy files folder transfer

`scp` = **secure copy**: `cp` across machines, over ssh. Run it from the machine
that receives the files. Remote side is `user@host:/path`, local side a plain path.

| keys                          | does                              |
|--------------------------------|------------------------------------|
| `scp SRC DEST`                | copy one file                     |
| `-r`                          | recursive — a folder + contents   |
| `user@host:/path`             | the remote side of SRC or DEST    |
| symlinks                      | copied as real files, not links   |
| `TERM=xterm-256color` prefix  | if kitty's TERM is refused        |

[e] — iMac folder → MBP:

```sh
scp -r biskup@100.116.173.43:/Users/biskup/dev/projects/kol-monitor/docs /Users/kolkrabbi/dev/projects/kol-mirror/
```

A folder full of links (an Obsidian `.obsidian/` is one) comes across as copies of
what they pointed at — 336K became 25M on 2026-10-13. Copy those with
`rsync -a` instead, which keeps links as links.

## mosh

| keys                           | does                              |
|---------------------------------|------------------------------------|
| `mosh biskup@100.116.173.43`   | biskup, roaming/latency-tolerant  |
| `racyr`                        | alias: mosh acyr + auto-tmux      |

[e] — as typed:

```sh
mosh biskup@100.116.173.43
racyr
```

## tailscale

| keys                | does                        |
|---------------------|------------------------------|
| `tailscale status`  | list tailnet devices + IPs  |
| `tailscale ip -4`   | this device's tailnet IP    |

## vnc — screen share desktop

| keys                                | does                            |
|-------------------------------------|----------------------------------|
| `open vnc://biskup@100.116.173.43`  | screen-share the iMac           |
| `⌘K` in Finder                      | Connect to Server — same target |

[e] — as typed:

```sh
open vnc://biskup@100.116.173.43
```

## smb — finder files share

| keys                                | does                                 |
|-------------------------------------|---------------------------------------|
| `open smb://biskup@100.116.173.43`  | mount the iMac's files in Finder     |
| `smb://<name>.local`                | ✗ mDNS does not route over tailscale |
| `⌘K` in Finder                      | Connect to Server — use the IP       |

[e] — as typed:

```sh
open smb://biskup@100.116.173.43
open smb://biskup@100.116.173.43/BISKUP_8TB
```

## volumes — mount drives disk

| keys                     | does                        |
|---------------------------|------------------------------|
| `/Volumes/4TB_Diskur`    | biskup — fonts, archive     |
| `/Volumes/BISKUP_8TB`    | biskup — 8TB store          |
| `/Volumes/kol-ssd-4000`  | biskup — 4TB ssd            |
| `/Volumes/kol-ssd-480`   | biskup — 480GB ssd          |

[e] — list what is mounted on the iMac, then mount one:

```sh
ssh biskup@100.116.173.43 'ls -d /Volumes/*'
open smb://biskup@100.116.173.43/BISKUP_8TB
```

## jellyfin — media server login browser

| thing         | value                                          |
|---------------|------------------------------------------------|
| url           | http://biskup.tail485b10.ts.net:8096           |
| server        | Skipholt — runs on the iMac (biskup)           |
| must be       | `http://` — no TLS here, https fails silently  |
| no password   | Dashboard → Quick Connect → 6-digit code       |
| needs         | tailscale on, on the device you browse from    |

[e] — is it up? JSON back = healthy:

```sh
curl -s http://biskup.tail485b10.ts.net:8096/System/Info/Public
```

----
doc: docs/operations/04-remote-machine/03-tailscale-remote-access.md
