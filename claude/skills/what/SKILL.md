---
name: what
description: User signal that the last reply printed blocks of explanation nobody asked for. Re-read it, keep only what answers the actual question, and say how much was cut. Triggered by /what (user-invoked only — never invoke it on yourself).
---

# what — is any of this relevant

The failure this names: the work was fine, the **reply** was not. Paragraphs of
reasoning, design notes, trap lists, "why I did it this way" — printed because the
agent found them interesting, not because they were asked for.

Related but different:
- `/dump` = real findings, zero synthesis. The answer is *in* there, unparsed.
- `/simply` = one point, said badly. Restate it shorter.
- `/what` = most of it should not have been said **at all**. Not shorter — absent.

## The test, applied to every block

> Did he ask for this, or did I decide he needed it?

Second answer = cut it. Not fold it, not move it to the end, not compress it —
**cut**. A block kept "in case it matters" is the failure repeating itself.

Cut on sight, whatever else is true of them:
- how it works, when the ask was whether it works
- what else was found while looking
- what was considered and rejected
- traps, caveats and lessons, unless one changes what he does next
- restating his own repo, tooling or decisions back to him
- narrating the fix history of a thing that is now fixed

## Re-emit shape

1. **The answer, one line.** The thing actually asked.
2. **At most one block** carrying it — only if it cannot be a sentence.
3. **One line, last, naming what was cut and why it was kept back**: `Cut: 3
   blocks — how it works, two traps. Say the word.` He decides if any of it
   comes back; that is the whole point of naming the count instead of guessing.

## The laws underneath it

- **Unrequested explanation is not thoroughness, it is noise with a good excuse.**
- **Interesting to me is not useful to him.** Everything learned that he did not
  ask about: say nothing.
- **A reason he did not ask for is a reason he has to read past** to reach the
  answer. That cost is paid every time, by him.
- **Do not defend the cut.** Explaining why the explanation was warranted is the
  same reply again in a coat.

## After a /what call

The next reply is the answer and nothing else. The cap holds for the rest of the
session unless he asks to expand — one `/what` is a correction to the *default*,
not to one message.
