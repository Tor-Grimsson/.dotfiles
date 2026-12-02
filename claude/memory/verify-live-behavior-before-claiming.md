---
name: verify-live-behavior-before-claiming
description: "Test the actual running behavior before asserting a config/code claim as fact — reading the source isn't enough"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 0b465b5b-d894-4612-bf56-3d8f3ec4df35
  modified: 2026-08-03T04:38:38.114Z
---

Reading source code and reasoning about what it *should* do is not verification — run it, render it, or otherwise observe the real behavior before stating a claim as fact. In one dotfiles session (2026-08-02/03), three separate claims were wrong despite looking source-verified: a ref card's documented keybinds turned out backwards vs. the actual `keymap.set()` calls; a "conceal hides `#` too" claim was wrong because the treesitter query never actually set a conceal directive on heading markers (only checked by reading, not by rendering); and a "statusline already shortens `~`" claim was wrong because reading `${cwd/#$HOME/~}` looked obviously correct, but bash silently tilde-expands a bare `~` used as *replacement* text back into `$HOME`, making it a no-op — only caught by actually piping real input through the real script.

**Why:** the user catches these by testing/screenshotting the real thing, and being told "verified" for something that was only reasoned-about erodes trust fast — especially in a session that already had friction. Plausible-looking code is not the same as correct code.

**How to apply:** before asserting how a script, config, keybind, or query actually behaves — run it (headless nvim, pipe real input through a hook script, actual command invocation) rather than stopping at "the code reads like it should do X." Applies hardest to: shell parameter expansion edge cases, treesitter/syntax query behavior, anything the user can trivially screenshot to disprove. Related: [[verify-state-before-handoff]] (same instinct, narrower scope — that one's about installation state, this one's about behavioral correctness).

Also: a returned DS feature is not "live" in a consumer until it has been opened there and the screenshot read against what he asked (kol-website 2026-10-30, a ⌘I overlay reported live with no container).
