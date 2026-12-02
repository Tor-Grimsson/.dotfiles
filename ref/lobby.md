# lobby — cross-repo tickets

Filter: `ref-lobby <word …>` · file work where the owning repo reads it
Protocol, states, entry shape: docs/operations/systems/lobby/

## lobby — skills

| keys            | does                                     |
|-----------------|------------------------------------------|
| ## read         | look, route, audit — start nothing       |
| /lobby          | the router — asks file · read · audit    |
| /lobby-list     | print THIS repo's queue, start nothing   |
| /lobby-hygiene  | ledger vs reality, both directions       |
|                 |                                          |
| ## file         | write a ticket INTO another repo         |
| /lobby-dotfiles | → scripts · configs · ref cards · desk   |
| /lobby-humpty   | → agent behaviour · muzzle · gates       |
| /lobby-web      | → kol-website content · UI               |
| /lobby-ds       | → kol-ds-ui components · tokens          |
| /lobby-icon     | → an SVG into the shared icon set        |

## lobby — file a ticket

write a ticket INTO another repo — the owning repo reads it there

| keys            | does                                     |
|-----------------|------------------------------------------|
| /lobby          | the router — asks file · read · audit    |
| /lobby-dotfiles | → scripts · configs · ref cards · desk   |
| /lobby-humpty   | → agent behaviour · muzzle · gates       |
| /lobby-web      | → kol-website content · UI               |
| /lobby-ds       | → kol-ds-ui components · tokens          |
| /lobby-icon     | → an SVG into the shared icon set        |
| clip-drop.sh    | file a SCREENSHOT — see the scripts bit  |

## lobby — scripts

| keys                         | does                               |
|------------------------------|------------------------------------|
| pfx C-k                      | lobby — fzf over all seven queues  |
| lobby --counts               | queue · done · archived · out·owed |
| lobby --outbox               | receipts — filed out, what's owed  |
| lobby --paths                | the registered lobby paths         |
| lobby --lint                 | all 6 ledger sections · 1 on drift  |
| lobby --watch                | THIS repo — in · out · returns     |
|                              | in: a ticket lands in our inbox    |
|                              | out: one WE filed moved there      |
| lobby --watch --once         | same · exits after the 1st event   |
|                              | /ag-init runs it as a bg job       |
| (automatic)                  | lobby-peer hook — fires on a write  |
|                              | into any inbox/: row · receipt ·    |
|                              | SendMessage the live peer session   |
| ref-lobby                    | this card                          |
|                              |                                    |
| ## clip-drop                 | screenshot straight into a lobby   |
| clip-drop.sh --`<flag>` NAME | screenshot → entry + ledger row    |
| clip-drop.sh --lobby         | list the registered lobbies        |
| pfx C-p                      | the capture menu (clip-drop)       |

flags: `--dotfiles` · `--humpty` · `--kol-website` · `--kol-ds-ui`
flag-only (no skill): `--kol-mirror` · `--kol-monitor` · `--kol-r2b2` · `--kol-studio`

[e] screenshot in the clipboard, filing it from anywhere:

```sh
clip-drop.sh --lobby
clip-drop.sh --dotfiles ref-card-gap
clip-drop.sh --dotfiles ref-card-gap --desc "no video section"
clip-drop.sh --humpty overload
lobby --counts
```

## lobby — queue · inbox · outbox

| keys           | does                                    |
|----------------|-----------------------------------------|
| pfx C-k        | fzf over all seven queues               |
| /lobby-list    | print THIS repo's queue, start nothing  |
| lobby --counts | queue · done · archived · out·owed      |
| lobby --outbox | receipts — filed out, what's owed       |
| inbox/         | sent TO this repo — the queue           |
| outbox/        | filed BY this repo — the receipts       |
| 📌 remainder    | closed there, still owed HERE           |
| /ag-init       | prints 📌 first, at boot                 |

## lobby — the receipt

filing writes `<this repo>/lobby/outbox/<slug>.md`; the CLOSER writes back to it.

| keys            | does                                     |
|-----------------|------------------------------------------|
| inbox/          | sent TO this repo — the queue            |
| outbox/         | filed BY this repo — the receipts        |
| 📌 remainder     | closed there, still owed HERE            |
| /ag-init        | prints 📌 first, at boot                  |
| lobby --watch   | armed at boot — THIS repo, in + out      |

the destination ledger is the truth; a receipt is a dated copy of it.

----
doc: docs/operations/systems/lobby/05-lookup.md
