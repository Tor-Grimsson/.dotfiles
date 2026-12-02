# Put the kol-media R2 bucket tree in the Cloudflare docs

**Staged:** 2026-10-30 · from a kol-website session
**Change:** one doc, one short section (a link and the top-level lanes)

---

## The problem, in one case
On 2026-10-30, 2,235 files went into R2 `kol-media` from `~/dev/bucket-proxy/r2-bucket-proxy`, under five new top-level folders: `kol-artwork/`, `kol-image/`, `kol-quick/`, `kol-repo/` and `kol-work/`. The bucket now holds 2,833 objects. The user asked for the bucket's tree somewhere it can be referenced from the tooling side. Dotfiles' `docs/documentation/15-cloudflare/02-r2-and-buckets.md` and `05-kol-media-setup.md` name the bucket, but neither shows what's in it.

## The fix
Add a short "What's in it" section to `docs/documentation/15-cloudflare/05-kol-media-setup.md`, or to `02-r2-and-buckets.md`:
- The top-level lanes: `01.jpg`–`07.jpg`, `kol-artwork/`, `kol-image/`, `kol-quick/`, `kol-repo/`, `kol-work/`, `labs-render-examples/`, `meshes/`, `print-library/`, `type/`, `video/` and `work/`.
- A pointer to the full tree with file counts, in kol-website `docs/documentation/04-media/01-buckets/01-r2-kol-media.md` § Tree.
- A pointer to the local staging copy, `~/dev/bucket-proxy/r2-bucket-proxy/INDEX.md`, which carries sizes.

## Rejected alternative
Copying the whole 97-line tree into dotfiles. Two copies drift; kol-website's media doc is where the bucket is documented.

## Definition of done
- [x] The Cloudflare doc lists the top-level lanes and links kol-website's § Tree
- [x] `ref --lint` and the docs links are clean

## ✅ RESOLUTION — 2026-10-30

`docs/documentation/15-cloudflare/05-kol-media-setup.md` § What's in it: the top-level lanes (2,833 objects), with pointers to kol-website's `01-r2-kol-media.md` § Tree and the staging `INDEX.md`; both targets checked to exist. `ref --lint`: 30 cards clean.

**Remainder here:** none — kol-website none.
