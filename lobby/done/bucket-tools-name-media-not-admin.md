# The bucket tools name `media.kolkrabbi.io`, not `admin.`

**Staged:** 2026-10-05 · from a kol-website session
**Change:** three strings — one in a script, two in skill cards

---

## The problem, in one case

The media app (kol-r2b2, now `kol-website/apps/media`) has **one hostname** by the user's
ruling of 2026-10-05: `media.kolkrabbi.io` is the admin and the API; writes are gated by
the login, not by hostname. Deployed the same day: `media.kolkrabbi.io/api/list` answers
200, and `admin.kolkrabbi.io` only 301s to the same path on `media.` until it is detached.

Three places in dotfiles still name `admin.` as the API origin. They work today through
the redirect and stop working the day `admin.` is detached:

| File | Line | Says |
|---|---|---|
| `bin/bucket-tree.sh` | 28 | `kol-media)   echo "r2\|https://admin.kolkrabbi.io" ;;` |
| `claude/skills/kol-bucket-r2/SKILL.md` | 14 | `**Admin/API origin:** https://admin.kolkrabbi.io` |
| `claude/skills/kol-cdn-overview/SKILL.md` | 16 | `via admin.kolkrabbi.io / served at media.kolkrabbi.io` |

## The fix

`admin.kolkrabbi.io` → `media.kolkrabbi.io` in all three. The cdn-overview row loses its
"via / served at" split: one hostname, `media.kolkrabbi.io`, admin and API alike.

## Rejected alternative

Keeping `admin.` attached as a permanent redirect so nothing has to change. A redirect is a
second hostname by another name; the ruling was one.

## Definition of done

- [x] `bucket-tree.sh` lists `kol-media` through `media.kolkrabbi.io`
- [x] both skill cards name `media.kolkrabbi.io` and no `admin.`
- [x] receipt returned to kol-website, so it can detach `admin.`

---

## ✅ RESOLUTION — 2026-10-06

`admin.kolkrabbi.io` → `media.kolkrabbi.io` in the three files named, plus four the entry missed,
found by grepping instead of working the list:

- `bin/bucket-tree.sh:28`, `kol-bucket-r2/SKILL.md:14`, `kol-cdn-overview/SKILL.md:16` (now one hostname, no "via / served at" split)
- `claude/packages/kol-cdn/kol-bucket-r2/kol-bucket-r2` — **the `bucket-r2` CLI's own default API origin**, the one that would actually have broken
- `docs/operations/systems/cdn/03-r2.md`, `INDEX.md` (two), `05-scripts.md`

Verified: `media.kolkrabbi.io/api/list` 200, `admin.` 301 to it; `bucket-r2 ls` lists the store
through `media.`. Left alone: the `15-cloudflare/` beginner guide (narrates the old setup), the
kol-dash kiosk doc (a different package's default), and the generated `04-r2-tree.md`, which the
next `bucket-tree` run rewrites.

Receipt returned to **kol-website**. Remainder there: detach `admin.` as its stub plans.
