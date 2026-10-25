# Scaffolded Vite apps listen on the network: `server: { host: true }` in vite.config, never a `--host` flag

**Staged:** 2026-10-23 · from a kol-ds-ui session
**Change:** two skills, one step each (`scaffold-dev-stack` § 3 and `scaffold-dev-stack-kol`'s vite.config step)

---

## The problem, in one case
The user opened kol-ds-ui's `apps/studio-hub` from his phone at the Mac's LAN IP and got nothing. The root script was `pnpm --filter studio-hub dev -- --host`; the flag never reached Vite, and `lsof` showed the server bound to `[::1]:5190` only. His ruling (2026-10-23): *"this should be the preferred way of pnpm localhost dev pages"* — every dev page reachable from a phone on the same wifi. Now written into kol-ds-ui `docs/operations/07-apps-tier/01-tier-rules.md` § Viewing.

## The fix
`claude/skills/scaffold-dev-stack/SKILL.md` § 3 (vite.config.js) and the matching step in `claude/skills/scaffold-dev-stack-kol/SKILL.md`: the scaffolded config carries `server: { host: true }` (with the app's port, where one is set), and the closing check names the Network line Vite prints (`http://<LAN IP>:<port>`) as the address to give the user.

## Rejected alternative
`vite --host` in the package script. A flag passed through `pnpm --filter … dev -- --host` does not reach Vite and the server silently binds localhost; the config is read however the server is started.

## Definition of done
- [x] both scaffold skills write `server: { host: true }` into vite.config.js
- [x] the scaffold's verification step names the Network URL for a phone

## ✅ RESOLUTION — 2026-10-23
`claude/skills/scaffold-dev-stack/SKILL.md` § 3 and `claude/skills/scaffold-dev-stack-kol/SKILL.md` § 4 now write `server: { host: true }` (port beside it when the app has one), with the reason a `--host` script flag fails. Both verify steps (§ 7 and § 9) name the **Network** URL Vite prints as the phone address. Skill text only — no app was scaffolded to exercise it.
