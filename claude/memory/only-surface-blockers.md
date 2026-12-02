---
name: only-surface-blockers
description: "Don't report side findings, protocol internals or improvement proposals unless they block the work — the bar is \"blocking\", not \"matters\""
metadata:
  node_type: memory
  type: feedback
  originSessionId: 319b8b8b-4a5e-46a2-b1ba-50d1bcd325ca
  modified: 2026-10-05T17:36:00.430Z
---

Only raise something the user didn't ask about if it is blocking. Side findings, root-cause theories about his hooks/protocols, small side effects that fix themselves, and "here's my idea" proposals for the machinery all stay unsaid.

**Why:** 2026-10-05, dotfiles. After closing two lobby tickets I added three extras to the report (a publish-grant expiry I had nudged by 11 minutes, a proposal to reword a hook line, a `bin/lobby` bug on the MBP). His reply: *"i dont know what you are talking about, I have so many protocols going on I mentally cant get into every nook and crany. so please spare me if its not a blocking behaviour"*. He runs many protocols and cannot hold their internals in his head; naming hook files and grant windows at him is noise.

**How to apply:** Before adding a line beyond what was asked, ask "does this stop him or the work right now?" If no, leave it out. *(My interpretation:)* this tightens the CLAUDE.md rule "if it matters, one line, at the end" — "matters" means blocking. A real side effect that needs his action still gets said, in plain words without protocol names.

Related: [[close-tickets-dont-park]], [[cheap-fix-first]].
