---
name: peer
description: Ask another Claude session on this machine a question, wait for its reply, report the answer in a short summary, then stop and wait for instructions. Usage `/peer <repo> <question>` (or a question taken from the conversation). Never acts on the reply. Triggered by /peer (user-invoked only).
---

# peer — ask another session, report, wait

The user wants an answer from the agent working in another repo. The job is **ask → get reply → report → stop**. Acting on the reply is not part of it.

## 1. Find the session
- Run `ListAgents`. Pick the row whose name matches `<repo>` (e.g. `kol-ds-ui` → `kol-ds-ui-9c`).
- Several rows match → pick the local session that is not this one; still ambiguous → ask the user which, one line.
- None match → say "No live session for `<repo>`." and stop.

## 2. Ask
- Load `SendMessage` via ToolSearch (`select:SendMessage`) if needed. Send to the exact name from the row (append ` [ref]` only if names collide).
- The message: the question, self-contained (the peer has none of this conversation — name the repo, file, package version, what was tried), ending with: **"Reply to me with SendMessage — answer only, no changes in my repo."**
- Tell the user one line: "Asked `<session>`: <question in a few words>." Then wait — the reply arrives as a "Message from @<session>" turn.

## 3. Report
When the reply arrives:
- Summarise it in **2–4 short lines**: the answer, plus the exact call/file/path if it gave one.
- If it said something is a workaround, unsupported, or not shipped, include that in one line.

## 4. Stop
- **Do not act on the reply.** No edits, no builds, no browser checks, no follow-up messages to the peer.
- End on the summary. The user decides what happens next.

## Rules
- Never relay the user's private details beyond what the question needs.
- No reply yet when the user asks → say it's still waiting; never guess the answer.
