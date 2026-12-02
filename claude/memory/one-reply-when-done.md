---
name: one-reply-when-done
description: No progress updates mid-task; one complete reply after the last tool call
metadata:
  type: feedback
---

No status updates or partial findings while a task runs; one report when it is done. When a turn has tool calls, the whole answer goes in one message after the last call; text above tools scrolls off unread.
**Why:** kol-ds-ui 2026-10-02 (*"please dont give me update until you are done"*); kol-mirror 2026-10-15 (*"I'm not scrolling up"*).
**How to apply:** a pre-tool line is one short line at most, repeated in substance at the end.
