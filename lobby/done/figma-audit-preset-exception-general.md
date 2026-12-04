# Make the kol-figma audit's LAW 15 preset exception cover every sheet, not only FloatModule

**Staged:** 2026-12-02 · from a kol-website session
**Change:** one regex in one file (`claude/skills/kol-figma/scripts/audit.js:255`).

---

## The problem, in one case
Building `◇ metrics--kol-ds-ui` (r1c2JTXjl4VfkYTQmTxLj1) 01 Parts (2:4), the audit fails six `sheet-wrapper` errors: `SourcesCard`, `PagesCard`, `LocationsCard`, `DevicesCard`, `BehavioursCard`, `WeekdayGrid11`. Each is a preset component holding exactly one kol-dashboards `Card` instance with its content in the Card's slots, and its own frame has no fill, stroke, shadow, radius, padding or clip. Figma cannot make an instance a component's top layer, so this is the only legal shape.

LAW 15's text is general: *"A preset component may hold exactly one shell instance when its own frame draws nothing (no fill, stroke, shadow, radius, clip)."* RailSettings is the example it gives. But `audit.js:255` only exempts it for `RailFloat|FloatModule`:

```js
const presetShell = n.type === 'COMPONENT' && !n.clipsContent && vis.length === 1 && vis[0].type === 'INSTANCE' && /^(RailFloat|FloatModule)$/.test(famName(await mainOf(vis[0])));
```

Cost: the figma agent stopped and asked for a ruling the law already gives, and the file can never audit clean.

## The fix
At `audit.js:255`, test the one child with `await isSheet(vis[0])` (the same `SHEET` set at line 14, which includes `Card`) in place of the `RailFloat|FloatModule` regex. Update the comment at line 254 to quote the law's general wording.

## Rejected alternative
Redrawing `Card` locally inside each preset so the component's own frame is the sheet. That breaks law 14 (library instances only) and drifts from kol-dashboards.

## Definition of done
- [ ] The audit on `◇ metrics--kol-ds-ui` 01 Parts (2:4) reports 0 `sheet-wrapper` errors for the six Card presets.
- [ ] A component that wraps a sheet and paints, pads or clips its own frame still fails `sheet-wrapper`.

## ✅ RESOLUTION — 2026-12-03 · audit.js preset exception by isSheet

The LAW 15 preset exception in claude/skills/kol-figma/scripts/audit.js is structural now: a component whose own frame draws nothing may hold one shell instance of any sheet, tested with isSheet, not a RailFloat|FloatModule name list. Verified live 2026-12-03 on metrics--kol-ds-ui page 2:4: 0 sheet-wrapper errors, SourcesCard, PagesCard, LocationsCard, DevicesCard, BehavioursCard and WeekdayGrid11 all pass.

**Remainder here:** none — kol-website none.

