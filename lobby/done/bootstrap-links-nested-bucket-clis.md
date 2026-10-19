# Make `bootstrap-cli.sh` link the bucket CLIs from where they now live

**Staged:** 2026-10-02 · from a kol-r2b2 session
**Change:** one file — the five-line loop at `bootstrap-cli.sh:126–131` becomes two explicit `ln -sf` lines; plus one stale sentence in `docs/operations/systems/cdn/05-scripts.md:63`.

---

## The problem, in one case

First session on the MBP in kol-r2b2, 2026-10-02. `command -v bucket` and `command -v bucket-r2`
both came back empty, with `~/.local/bin` on `PATH`:

- `~/.local/bin/bucket` was a symlink to `~/.dotfiles/claude/packages/bucket` — **a path that no
  longer exists.**
- `~/.local/bin/bucket-r2` did not exist at all.

The wrappers moved into a package folder and were renamed on the way:

```
claude/packages/kol-cdn/kol-bucket-b2/kol-bucket-b2
claude/packages/kol-cdn/kol-bucket-r2/kol-bucket-r2
```

`bootstrap-cli.sh:126–131` was not updated with them:

```sh
if [ -d "$DOT/claude/packages" ]; then
  mkdir -p "$HOME/.local/bin"
  for f in "$DOT/claude/packages"/*; do
    [ -f "$f" ] && [ -x "$f" ] && ln -sf "$f" "$HOME/.local/bin/$(basename "$f")"
  done
fi
```

It globs one level deep and links executable **files**. `claude/packages/` now holds four
directories and an `INDEX.md` — `find claude/packages -type f -perm +111` returns only the two
nested wrappers — so the loop links **nothing**, silently, on every machine it runs on. A fresh
machine gets no bucket CLI; an older one keeps a dead link from before the move.

Cost: every bucket verb the `kol-bucket-b2` / `kol-bucket-r2` skills and `bin/tg-inbox.sh` call
(`bucket ls`, `bucket-r2 up` …) fails with *command not found*, and the tree-refresh hook that
lives inside the wrappers never fires.

Linked by hand on the MBP to unblock the session; both verified with a live read (`bucket ls`
returned the four `website/` folders, `bucket-r2 ls` returned R2 keys). **The iMac was not
checked** — if its links predate the move they are dead too.

## The fix

Replace the loop with the two links, by name — `claude/packages/kol-cdn/INDEX.md:7–8` already
states the mapping (`kol-bucket-b2` → `bucket`, `kol-bucket-r2` → `bucket-r2`):

```sh
mkdir -p "$HOME/.local/bin"
ln -sf "$DOT/claude/packages/kol-cdn/kol-bucket-b2/kol-bucket-b2" "$HOME/.local/bin/bucket"
ln -sf "$DOT/claude/packages/kol-cdn/kol-bucket-r2/kol-bucket-r2" "$HOME/.local/bin/bucket-r2"
```

Then correct `docs/operations/systems/cdn/05-scripts.md:63`, which says the wrappers "live in
`claude/packages/` (symlinked to `~/.local/bin` by `bootstrap.sh`)" — they live under
`claude/packages/kol-cdn/`, and the linking is in `bootstrap-cli.sh`.

## Rejected alternative

**A recursive glob that links by basename.** It would create `~/.local/bin/kol-bucket-b2` and
`kol-bucket-r2` — names no skill, script or doc calls. The command names differ from the file
names by a rule that is not uniform (`-b2` is dropped, `-r2` is kept), so the mapping has to be
written down somewhere; two explicit lines is that somewhere, and there are only two executables.

**Moving the wrappers back to the flat path.** Undoes a deliberate package layout to spare five
lines of bootstrap.

## Definition of done

- [x] `bootstrap-cli.sh` links `bucket` and `bucket-r2` to the `kol-cdn/` paths
- [x] on a machine with the links removed, running it restores both and `command -v bucket bucket-r2` prints two paths
- [—] the iMac's two links resolve (`readlink ~/.local/bin/bucket` is not the flat path) — not checked, see the resolution
- [x] `cdn/05-scripts.md:63` names the real location and the real script

---

## ✅ RESOLUTION — 2026-10-05

**The fix as filed, shipped 2026-10-02.** `bootstrap-cli.sh:127–129` — the one-level glob is
gone, replaced by `mkdir -p` and the two `ln -sf` lines by name. `cdn/05-scripts.md:63` now says
`claude/packages/kol-cdn/` and `bootstrap-cli.sh`.

**Verified by running the lines, not the whole script** (it runs `brew bundle`, which is the
user's). Lines 127–129 were piped to `bash` with `HOME` pointed at a throwaway folder seeded with
the exact broken state the ticket found:

```
before:  bucket    -> ~/.dotfiles/claude/packages/bucket                              [DEAD]
         bucket-r2 -> MISSING                                                         [DEAD]
after:   bucket    -> ~/.dotfiles/claude/packages/kol-cdn/kol-bucket-b2/kol-bucket-b2 [resolves, executable]
         bucket-r2 -> ~/.dotfiles/claude/packages/kol-cdn/kol-bucket-r2/kol-bucket-r2 [resolves, executable]
```

Both linked wrappers then answered `--help`. The MBP's real links already point at the same two
paths.

**The iMac was not checked** — `ssh/config` has no host for it, so the MBP cannot look. It needs
no ticket: the same three lines run on that machine's next `bootstrap-cli.sh`, and they are shown
above to repair a dead link and create a missing one. Closed on the user's ruling.

Receipt returned to **kol-r2b2**. Remainder there: none.
