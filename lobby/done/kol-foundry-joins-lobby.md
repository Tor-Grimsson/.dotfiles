# Register kol-foundry as a lobby (both directions)

**Staged:** 2026-11-08 · from a kol-foundry session
**Change:** one `lobby/` scaffold in kol-foundry + one row in `files/folders.md` + one row each in `01-registry.md` and `05-lookup.md`

---

## The problem, in one case

kol-foundry (`~/dev/projects/kol-foundry`) has no `lobby/`. On 2026-11-08 it filed three tickets into kol-ds-ui — `TypeTester`, `IdentityFoundry`, `KolPageShrinksInPageShell` — and none has a receipt, because there is no `outbox/` to write one into. `kol-kerner`'s plan 03 records it plainly: *"no receipt: kol-foundry has no lobby/"*. When kol-ds-ui closes them, nothing comes back here and `/ag-init` reports nothing at boot. Nothing can be filed *to* kol-foundry either.

## The fix

Run `01-registry.md` § How a fifth repo joins for kol-foundry:
1. `mkdir -p ~/dev/projects/kol-foundry/lobby/{inbox,done,archive,outbox,_assets}`
2. Ledger from `~/.dotfiles/lobby/INDEX.md`, all six sections; bar for closed: the changed font or tool verified (export / proof / page checked), cited by file. `bin/lobby --lint` clean.
3. Row in `files/folders.md` § `lobby` (flag `--kol-foundry`, holds: the TG typefaces, proofs and specimens, the foundry tools — kol-kerner, kol-specimen).
4. Rows in `01-registry.md` and `05-lookup.md`. No skill — `clip-drop.sh --kol-foundry` covers it until tickets arrive often.
5. Back-fill receipts in `outbox/` for the three kol-ds-ui tickets above.

## Rejected alternative

Filing receipts into a kol-foundry `lobby/outbox/` made by hand without the registry row — the kol-monitor and kol-fxr pattern: a folder without a ledger and registry row is invisible to `bin/lobby`.

## Definition of done

- [ ] `bin/lobby --lint` passes with kol-foundry listed.
- [ ] `clip-drop.sh --kol-foundry` resolves.
- [ ] kol-foundry `lobby/outbox/` holds receipts for TypeTester, IdentityFoundry and KolPageShrinksInPageShell, each listed under **Filed elsewhere**.

## ✅ RESOLUTION — 2026-12-03 · kol-foundry/lobby/INDEX.md

kol-foundry is a registered lobby, both directions: inbox, done, archive, outbox and _assets under ~/dev/projects/kol-foundry/lobby with a six-section ledger; rows in files/folders.md (lobby), 01-registry.md and 05-lookup.md. Receipts back-filled for TypeTester and IdentityFoundry; KolPageShrinksInPageShell already had one and keeps its width check as owed. Verified: lobby --lint clean, lobby --counts lists kol-foundry, the --kol-foundry flag resolves from the registry.

**Remainder here:** none — kol-foundry nothing — the lobby is live.

