# A tone-of-voice skill + review agent for Kolkrabbi writing

**Staged:** 2026-08-06 · from a kol-website session
**Change:** one new skill dir (`claude/skills/tone-of-voice/`) + one agent definition (`claude/agents/`) — skills dir is a whole-dir symlink, live once the files exist.

---

## The problem, in one case

The user asked *"did we at some point make a skill or agent for tone of voice?"*
— the answer was **no**: nothing under that name in `~/.claude/skills/`,
`~/.dotfiles/claude/skills/`, or the agent roster (checked all three,
2026-08-06). Meanwhile Kolkrabbi's voice is written in **three places with no
enforcement between them**:

| Register | Source | Updated |
|---|---|---|
| Brand voice | `~/dev/projects/kol-studio/data/studio/11-brand-voice-guide.md` | 2026-02-17 |
| Docs voice | `kol-website/docs/documentation/01-foundation/07-writing-guidelines.md` | 2026-02-28 |
| Public-facing Tone page | `kol-website/apps/brand/src/pages/brand/Tone.jsx` | hand-authored JSX, reads from **neither** guide |

Cost: content authored in any repo (brand book copy, site copy, docs, press
material) has nothing to check it against the studio's voice, and the three
sources drift independently — the Tone page already says things its own guide
doesn't.

## The fix

Two artifacts, both dotfiles' because voice is cross-repo (kol-studio, brand,
web, docs, press research all write in it):

1. **`claude/skills/tone-of-voice/SKILL.md`** — loads both guides, states which
   register applies (brand copy vs docs prose), and guides authoring to it.
   Cites both sources by path; where they disagree, surfaces the conflict
   rather than silently merging.
2. **`claude/agents/kol-voice-agent.md`** — a review agent that audits a given
   file/text against the applicable register. Naming follows the existing
   roster precedent: `kol-color-agent`, `kol-div-agent`, `kol-docs-agent`,
   `kol-type-agent`.

## Rejected alternative

- **Homing the skill in kol-website** — voice applies in at least four repos;
  a repo-local skill re-creates the drift this exists to close.
- **Folding into `kol-press-research`** — that skill researches a subject's
  public presence; authoring/reviewing in the studio's own voice is a different
  job with different sources.

## Definition of done

- [ ] The skill exists, loads both registers, and names which one applies to
      the text at hand
- [ ] The review agent is in the roster and can audit a file against the guides
- [ ] Both guides cited by path; disagreements between them are surfaced as
      findings, not merged away

## ✅ RESOLUTION — 2026-08-06

Both artifacts shipped the same day the ticket was filed, on the user's go
("you can get started with information based on studio repo and this repo"):

- `claude/skills/tone-of-voice/SKILL.md` — two-register router; **verified
  running**: the harness registered it mid-session and its review procedure ran
  on `kol-website/apps/brand/src/pages/brand/Tone.jsx`.
- `claude/agents/kol-voice-agent.md` — **verified in the roster**: the harness
  listed it as an available agent type the same session.

DoD, all three met: skill loads both registers and names which applies · agent
in the roster · guides cited by path with the staleness conflict surfaced (the
Writing Guidelines' structural half predates the 2026-07-05 docs reorg — the
skill scopes to § Voice and Tone + § Language Rules).

First live run found the brand book speaking as **Another Creation** (client-era
residue); the user ordered the rewrite and all four rendered surfaces now carry
Kolkrabbi copy drawn from the canon prose. Remainder to kol-website: none.
