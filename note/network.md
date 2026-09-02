# network — explainer notes

Filter: `note-network <word …>` · what's listening, whose PID, how to kill it —
reaching the OTHER machines is `ref-remote`'s job

A "server" is just a process holding a port open in LISTEN state. Everything
here is one chain: **port → PID → signal**. lsof answers the first two links,
kill is the third.

## servers — lsof listeners

| you run                         | it shows                        |
|---------------------------------|---------------------------------|
| `lsof -iTCP -sTCP:LISTEN -n -P` | every listening TCP port + PID  |

`-iTCP -sTCP:LISTEN` = only sockets in LISTEN state — servers, not outgoing
connections. `-n -P` = skip DNS and port-name lookups; numbers only, instant.
Without them lsof stalls and prints `http-alt` where you expect `8080`.
lsof only shows YOUR processes — port busy but the list looks empty means a
root-owned listener: rerun with `sudo`.

## pid — who owns the port

| you run          | it shows                              |
|------------------|---------------------------------------|
| `lsof -i :5173`  | every process on port 5173, any state |
| `lsof -ti :5173` | the PID alone — pipeable              |

The COMMAND and PID columns are the answer: which program, and the number
`kill` needs. `-t` strips the output to bare PIDs.

## kill — stop it by pid

| you run                  | it means                            |
|--------------------------|-------------------------------------|
| `kill <pid>`             | polite stop (SIGTERM, can clean up) |
| `kill -9 <pid>`          | force stop (SIGKILL, no cleanup)    |
| `kill $(lsof -ti :5173)` | port → pid → dead, one line         |

Plain `kill` first — the process gets to close its files and sockets. `-9`
only when it ignores you; nothing gets to clean up.

## ping — is the host up

| you run                    | it means                         |
|----------------------------|----------------------------------|
| `ping -c 4 <host>`         | 4 probes, then stats — always -c |
| `ping -c 2 100.116.173.43` | is the iMac on the tailnet?      |

macOS ping runs FOREVER without `-c` — Ctrl-C stops it. A reply says the host
is up, not that any port is open; port questions are lsof's.

[e] — as typed:

```sh
lsof -iTCP -sTCP:LISTEN -n -P
kill $(lsof -ti :5173)
ping -c 4 192.168.1.23
```

----
doc: docs/documentation/05-network-security/INDEX.md
