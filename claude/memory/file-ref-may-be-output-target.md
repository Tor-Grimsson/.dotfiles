---
name: file-ref-may-be-output-target
description: "A file path the user gives alongside \"write/make/draft this\" may be the output destination, not just a source to read"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 0b465b5b-d894-4612-bf56-3d8f3ec4df35
  modified: 2026-08-03T04:38:47.176Z
---

When the user references a specific file path in the same breath as an authoring request ("use the .md I sent" while asking for a draft), don't assume the path is only a source to extract facts from — it may be *where the output should land*. In a 2026-08-02 session, the user asked for a client-facing draft "using the .md I sent" (a file already read earlier for an unrelated summary). The path got treated as background source material across several redrafts printed to chat, when the user meant it as the write target the whole time — costing many frustrated turns before "put it in the document" made it explicit.

**Why:** re-pasting a draft into chat for the user to manually copy is real, avoidable friction when a perfectly good target file was already named. Guessing wrong here doesn't fail loudly — it just produces technically-responsive output that misses the actual ask, which reads as not listening.

**How to apply:** when a message names a file path AND asks for something to be written/drafted/created, consider whether that path is the destination before defaulting to "print in chat." If ambiguous, a quick "want this in `<path>` or here in chat?" costs one turn; guessing wrong costs many.
