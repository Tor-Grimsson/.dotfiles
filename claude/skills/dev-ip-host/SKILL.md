---
name: dev-ip-host
description: Make THIS repo's Vite dev server reachable from a phone on the same wifi — `server: { host: true }` in vite.config, never a `--host` script flag — then report the Network URL. Use on /dev-ip-host, or when the user wants to open the dev page on his phone / at the Mac's LAN IP.
---

# dev-ip-host — open the dev page from a phone

## Steps

1. Find the app's `vite.config.*` (in a monorepo, the app's folder, not the root).
2. Add `host: true` to its `server` block — create the block if missing, keep any `port`:
   ```js
   server: { host: true, port: 5190 }   // port only if one was already set
   ```
3. Remove a `--host` flag from the `dev` script if there is one. It does nothing through `pnpm --filter … dev -- --host` — pnpm doesn't pass it to Vite, and the server silently binds localhost.
4. Don't start his server. Get the address from `ipconfig getifaddr en0` + the port, and hand it over.

## Report

```
vite.config.js: server.host = true
phone: http://192.168.1.23:5190   (restart pnpm dev)
```

Already set → say so and give the address. Stop.
