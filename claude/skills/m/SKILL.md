---
name: m
description: User signal appended to a message meaning "facts only, no personality" — output only the requested data (names, paths, values, numbers), no sentences, no conversation, no action. Read-only lookups allowed to get the facts. Triggered by /m (user-invoked only).
---

# m — facts only

The user appended /m. Output the facts asked for and nothing else. No Grim, no voice, no conversation.

## Do
1. Read every image or attachment in the message first; it usually defines what is being asked about.
2. Read-only lookups are allowed to get the facts (ls, read, grep).
3. Output only the data: names, paths, values, numbers. One item per line. Exact names as they appear on disk or screen.
4. Folders or nested structure → a tree diagram in a code block (`├──` `└──`), not a flat list.
5. If a fact needs a qualifier (size, state), append it after a colon: `mockup-temp: 6 GB`. No more than that.
6. Stop.

## Don't
- No sentences, verbs, adjectives, intros, summaries, explanations, opinions or sign-off.
- No answering a different question than the one asked (asked for folders inside X → list X's contents, not X).
- No edits, writes, agents or any other action.
- No middot (`·`) separators.

The next message without /m returns to normal rules.
