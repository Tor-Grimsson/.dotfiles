# Add the private B2 bucket `kol-print-master` to the B2 doc

**Staged:** 2026-11-29 · from a kol-hq session
**Change:** one table row in one doc, plus the snapshot if wanted.

---

## The problem, in one case
On 2026-11-29 kol-hq made a third B2 bucket, `kolkrabbi:kol-print-master`, with `rclone mkdir`. It is private: an unauthenticated `curl` of an object returned 401. It holds the print masters: 96 TIFs (A1–A4 for each of the 24 prints, about 17 GB) under `print-tif/<NN-slug>/<slug>-print-tif/`. `rclone check` found 0 differences against `print-live-lean` in iCloud.
`docs/operations/systems/cdn/01-b2.md` still lists two buckets (`website`, `vault-media`), so the repo map and the B2 doc don't know the masters exist.

## The fix
- `docs/operations/systems/cdn/01-b2.md` § Buckets: add a row: `print-master` | `kolkrabbi:kol-print-master` | none (private; print TIFs). Add a line under § Where it's used: kol-hq catalogue (`kol-hq/docs/kol-prints/catalogue/`); kol-website media is to read it signed-in.
- `bucket-tree.sh b2`: include the bucket in the snapshot if wanted.

## Rejected alternative
A `print-tif/` prefix in the public `kolkrabbi` bucket. B2 sets public or private for a whole bucket, so the masters would be downloadable by anyone with the URL.

## Definition of done
- [ ] `01-b2.md` lists `kol-print-master` as private.
- [ ] Snapshot includes it, or the doc says why not.

## ✅ RESOLUTION — 2026-12-03 · docs/operations/systems/cdn/01-b2.md

01-b2.md lists print-master (kolkrabbi:kol-print-master) as private, with its consumers; the cdn INDEX has the row. bucket-tree.sh snapshots it: 96 objects in 02-b2-tree.md and _files/print-master/. Found on the way: bucket-tree.sh had written every snapshot since the 2026-07-30 docs move into the retired docs/operations/05-cdn-r2b2/, so the live trees were stale since 2026-08-02. The script now writes to docs/operations/systems/cdn, both trees re-run there, and the stray folder is in _tmp/2026-12-03-stray-cdn-snapshots/.

**Remainder here:** none — kol-hq nothing.

