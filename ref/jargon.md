# jargon — the words this desk uses for its own state

Filter: `ref-jargon <word …>` · what a mark, a colour or a state NAME means when
one of your own tools says it back to you

## agent — roles

what a row in the desk's `agent grim` panel, or in `prefix C-j`, is telling you

| mark    | role                                 | colour |
|---------|--------------------------------------|--------|
| ●       | blocked — a permission prompt        | red    |
| ◐       | asked you something, and is waiting  | orange |
| ○       | running, or quiet                    | muted  |

## agent — what clears a role

one clear per way of answering · □ on the row clears it by hand

| you did             | event that clears it            |
|---------------------|---------------------------------|
| approved, it ran    | PostToolUse                     |
| denied it           | Stop — the turn just ends       |
| answered a question | UserPromptSubmit                |
| none of the above   | click □ · agent-grim dismiss    |

## lobby — states

the ledger is the truth, never a raw ls · see `ref-lobby`

| mark | state         | means                          |
|------|---------------|--------------------------------|
| 🔵   | filed         | captured, unread               |
| 🟡   | read          | understood, nothing shipped    |
| 🟠   | addressed     | a change meant to close it     |
| 🟢   | closed        | met the bar, resolution filed  |
| ⚪   | parked        | not now — revisitable          |
| ⚫   | retired       | not ever — terminal            |
| 🔴   | needs-ruling  | flag — blocked on your call    |
| 📌   | remainder     | flag — closed there, owed here |

## lobby — directions

| word    | means                                  |
|---------|----------------------------------------|
| inbox   | filed TO this repo — our queue         |
| outbox  | receipts for what WE filed elsewhere   |
| in      | a ticket landing here                  |
| out     | one we sent, moving at its destination |
| receipt | the stub their closer writes back to   |
