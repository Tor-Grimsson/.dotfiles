// kol-desk.widget — the desk column (Übersicht)
//
// ONE widget, three PANELS: bookmarks · notes · reference. They were three
// separate widgets until 2026-08-14 and were never really three things — same
// `command` shape (cat a text file + the theme JSON), same theme parse with the
// same kol-dark fallback, same root/top/head/row style vocabulary, same 280px
// column, same 48px origin. What that cost: each widget had to GUESS the
// rendered height of the one above it by re-implementing its CSS metrics, and
// one constant was 2px off (notes rows are line-height 17 + 1px padding = 19,
// the estimator said 21), so ten rows put this panel 20px too low. Stacked in
// ONE widget the panels sit in normal flow with a single `gap`, and there is
// no arithmetic left to get wrong.
//
// Files are the API: every panel reads a file that something else owns —
// tmux/bookmarks.txt (prefix C-b picker), kol-vault/desk-notes.md (cmd-alt-n
// sticky), ref/*.md + note/*.md (the `ref` CLI). Nothing here is a source.
//
// Themed by kol-theme; style doctrine is flat — hairlines, block hover, radius
// at the panel level only (4px).

import { run } from "uebersicht";

const NOTES = "$HOME/dev/projects/kol-vault/desk-notes.md";
const STATE = "$HOME/.cache/kol-ref-widget"; // reference panel's selection
const SELF = "kol-desk-widget-index-jsx";

// One shell pass for all three panels. The reference panel's selection is read
// FIRST so the shell can dispatch on it (`set -- $s`) — `command` is a static
// string and cannot know what was clicked.
export const command = `
s=$(cat "${STATE}" 2>/dev/null);
cat "$HOME/.config/kol-theme/current/colors.json" 2>/dev/null; echo "__T__";
cat "$HOME/.dotfiles/tmux/bookmarks.txt" 2>/dev/null; echo "__BM__";
cat "${NOTES}" 2>/dev/null; echo "__NOTE__";
"$HOME/.dotfiles/bin/agent-grim" list 2>/dev/null; echo "__AW__";
echo "$s"; echo "__S__";
(cd "$HOME/.dotfiles/ref" && ls *.md) 2>/dev/null; echo "__RC__";
(cd "$HOME/.dotfiles/note" && ls *.md) 2>/dev/null; echo "__NC__";
(cd "$HOME/.dotfiles" && grep -H '^## ' ref/*.md note/*.md) 2>/dev/null; echo "__TOC__";
set -- $s
if [ "$1" = quick ]; then "$HOME/.dotfiles/bin/ref" quick --raw 2>/dev/null
elif [ -n "$2" ]; then cat "$HOME/.dotfiles/$1/$2.md" 2>/dev/null; fi
`;

export const refreshFrequency = 10000; // 10s — the notes panel wants it; three cats is cheap

// Position + type only; every COLOR comes from the theme in render.
export const className = `
  top: 48px;
  right: 12px;
  width: 280px;
  bottom: 12px;                        /* top+bottom = the column fills the screen */
  font-family: "JetBrains Mono", Menlo, monospace;
  font-size: 12px;
  line-height: 17px;
`;

const KOL_DARK = {
  bgRgb: "18,18,21",
  fg: "#F5EBD8",
  muted: "#A39A78",
  accent: "#FFCF33",
  alert: "#FF6B4A",
  hairline: "rgba(245,235,216,.10)",
  hover: "rgba(255,207,51,.14)",
  empty: "rgba(245,235,216,.3)",
};

const GAP = 12;
const PAD = 4; // ONE left inset — every head, row and cell in all three panels

const styles = (t) => ({
  // The column: normal flow, ONE gap. This is the whole point of the merge —
  // no widget measures another, nothing to drift.
  col:   { display: "flex", flexDirection: "column", gap: `${GAP}px`,
           height: "100%", overflow: "hidden" },
  // near-solid: the WebView doesn't run backdrop blur, so real translucency
  // just double-exposes the desktop behind
  panel: { background: `rgba(${t.bgRgb},0.96)`, color: t.fg,
           borderRadius: "4px", padding: "10px 12px 8px", flex: "0 0 auto" },
  grow:  { flex: "1 1 auto", overflowY: "auto", minHeight: 0 },
  top:   { display: "flex", justifyContent: "space-between", fontSize: "11px",
           lineHeight: "1", color: t.muted, paddingBottom: "7px" },
  head:  { fontSize: "11px", lineHeight: "1", letterSpacing: ".08em", color: t.accent,
           borderBottom: `1px solid ${t.hairline}`, padding: `8px ${PAD}px 5px`, marginBottom: "8px" },
  reveal:{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  row:   { color: t.muted, cursor: "pointer", padding: `2px ${PAD}px` },
  line:  { padding: `1px ${PAD}px`, whiteSpace: "pre-wrap", overflowWrap: "break-word" },
  click: { cursor: "pointer" },
  done:  { color: t.muted },
  gap:   { height: "8px" },
  tabs:  { display: "inline-flex", gap: "8px" },
  tab:   { cursor: "pointer", color: t.muted, letterSpacing: ".08em" },
  tabOn: { cursor: "pointer", color: t.accent, letterSpacing: ".08em" },
  sect:  { cursor: "pointer", padding: `1px ${PAD}px`, color: t.fg },
  // A REAL two-column table. `max-content` sizes the key column to the widest
  // key in THIS section and every row shares it, so the meanings line up on one
  // edge — by construction, not by eye. The old key-over-meaning stack was a
  // workaround for trying to keep the source's 46-char cells verbatim; the grid
  // does not care what the markdown column widths were.
  kv:    { padding: `1px ${PAD}px 1px ${PAD + 10}px`, whiteSpace: "pre-wrap",
           overflowWrap: "break-word" },
  tk:    { color: t.accent },
  tv:    { color: t.fg },
  grp:   { color: t.muted, fontSize: "11px", letterSpacing: ".08em",
           padding: `5px ${PAD}px 1px ${PAD + 10}px` },
  prose: { padding: `4px ${PAD}px 1px`, color: t.muted, whiteSpace: "pre-wrap", overflowWrap: "break-word" },
  // `[e] — caption:` above a fenced block — the marker in accent, the rest muted
  ex:    { padding: `6px ${PAD}px 1px`, color: t.muted, whiteSpace: "pre-wrap", overflowWrap: "break-word" },
  // A fenced line: fg, kept as typed. 280px wraps most commands, so a hanging
  // indent keeps each one reading as ONE command; the hairline on the left is
  // the block — flat doctrine, no fill.
  code:  { marginLeft: `${PAD}px`, padding: "0 0 0 18px", textIndent: "-12px", color: t.fg,
           borderLeft: `1px solid ${t.hairline}`, whiteSpace: "pre-wrap", overflowWrap: "break-word" },
  // The block wrapper is the copy target — the hairline still comes from the
  // lines, so it adds a hover ground and nothing else.
  codeBlock: { borderRadius: "2px" },
  // The head is the SAME construct the other two panels use for `paths` /
  // `desk notes` — accent, hairline under it, and it names where you are. The
  // card half is the way back, so there is no separate chevron vocabulary.
  crumb: { cursor: "pointer", color: t.accent },
  dim:   { color: t.muted },
  // toc: one flat tree, family → card → sections. Cards are heads, so the tree
  // reads with the same two levels the panels already use.
  tocC:  { cursor: "pointer", color: t.fg, padding: `4px ${PAD}px 1px`, letterSpacing: ".04em" },
  tocS:  { cursor: "pointer", color: t.muted, padding: `1px ${PAD}px 1px ${PAD + 12}px`,
           whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  tocG:  { cursor: "pointer", color: t.fg, padding: `2px ${PAD}px 0 ${PAD + 12}px` },
  chev:  { width: "12px", color: t.accent },
  tocS2: { cursor: "pointer", color: t.muted, padding: `1px ${PAD}px 1px ${PAD + 24}px`,
           whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  empty: { color: t.empty, fontSize: "10.5px", paddingTop: "4px" },
  // The roster. An idle session is information (muted, like a bookmark row); one
  // blocked on you is a REQUEST, and gets the one alert colour on the desk. Both
  // are clickable — the click is the whole point, so neither is styled as inert.
  agent: { padding: `2px ${PAD}px`, cursor: "pointer", display: "flex",
           justifyContent: "space-between", gap: "8px" },
  agentA:{ color: t.alert },      // blocked on a permission prompt
  agentQ:{ color: t.accent },     // stopped to ask you something
  agentI:{ color: t.muted },      // running, or quiet
  agentX:{ cursor: "pointer" },   // the tick box — clears a flag by hand
  agentW:{ whiteSpace: "nowrap", color: t.empty },
  // The key that jumps to this row, revealed on hover in place of the window —
  // same swap the bookmark rows use for short-path → full-path.
  agentK:{ color: t.accent },
  // Taller on purpose (user's call): the panel holds a roster that grows and
  // shrinks, and a box that resizes under you is harder to read at a glance
  // than one that keeps its place.
  agentB:{ minHeight: "84px" },
});

// Repaint THIS widget only — a bare `refresh` re-runs every widget's command,
// simple-bar included. Ids: `get id of every widget`.
const selfRefresh = ` && osascript -e 'tell application id "tracesOf.Uebersicht" to refresh widget id "${SELF}"'`;

// ---- bookmarks panel -------------------------------------------------------
const isUrl = (l) => /^https?:\/\//.test(l);
const isSection = (l) => /^##\s+/.test(l);
const label = (l) => (isUrl(l) ? l.replace(/^https?:\/\/(www\.)?/, "") : l.replace(/^\/Users\/[^/]+/, "~"));
// short display: last segment only, dirs keep a trailing slash; hover swaps the
// full ~-form back in (user call 2026-07-29)
const short = (l) => {
  if (isUrl(l)) return label(l);
  const seg = l.split("/").filter(Boolean).pop() || l;
  return /\.[A-Za-z0-9]+$/.test(seg) ? `/${seg}` : `/${seg}/`;
};
// paths COPY as listed (~ form, pasteable); URLs open
const openIt = (l) => run(isUrl(l) ? `open "${l}"` : `printf '%s' '${l}' | pbcopy`);

// A fenced block copies whole, via base64 — NOT quoted interpolation. Code
// carries $, backticks, quotes and newlines, every one of which a shell would
// eat inside "…" (the bookmark copy above gets away with '…' because a path
// never contains a quote). base64 is [A-Za-z0-9+/=], so nothing to escape.
const copyBlock = (text) =>
  run(`printf %s ${JSON.stringify(btoa(unescape(encodeURIComponent(text))))} | base64 -d | pbcopy`);

// ---- notes panel -----------------------------------------------------------
// Click a box → flip it in the FILE, then repaint. The sed is anchored to the
// box pattern so it can only ever rewrite a checkbox; the line number is from
// the last render, so an nvim edit inside the refresh window could land it on a
// neighbouring todo. Fine for a desk note.
const toggle = (n, on) =>
  run(`sed -i '' '${n}s/- \\[${on ? "x" : " "}\\]/- [${on ? " " : "x"}]/' "${NOTES}"` + selfRefresh);

// ---- reference panel -------------------------------------------------------
const go = (s) => run(`printf '%s' ${JSON.stringify(s)} > "${STATE}"` + selfRefresh);

const cards = (raw) =>
  (raw || "").split("\n").map((l) => l.trim().replace(/\.md$/, "")).filter(Boolean);

// Parse the card ONCE: every `## title` section owns ITS OWN lines, addressed
// by index. The old sectionBody() matched by FIRST WORD — ref/desk.md has eight
// sections starting "aerospace", so every one of those heads rendered the merged
// body of all eight and their pin ids collided. Index, never word.
const parseCard = (md) => {
  const secs = [];
  let cur = null, fold = false;
  for (const l of (md || "").split("\n")) {
    if (/^## /.test(l)) {
      const title = l.replace(/^## /, "").trim();
      cur = { title, word: title.split(/\s+/)[0], lines: [] };
      secs.push(cur); fold = false;
      continue;
    }
    if (/^----/.test(l)) { fold = true; continue; }   // doc: fold — CLI depth
    if (cur && !fold) cur.lines.push(l);
  }
  return secs;
};

// `grep -H '^## '` over both families → [{fam, card, word, title}]. One pass, so
// the toc knows every section without the widget opening 25 files itself.
const toc = (raw) =>
  (raw || "").split("\n").filter(Boolean).map((l) => {
    const m = l.match(/^(ref|note)\/(.+?)\.md:##\s+(.*)$/);
    if (!m) return null;
    return { fam: m[1], card: m[2], word: m[3].trim().split(/\s+/)[0], title: m[3].trim() };
  }).filter(Boolean);

// ONE header, three panels. It was hand-written per panel until 2026-08-15 and
// drifted immediately — reference had grown a third row, so the three headers
// had to be diffed by eye. Two lines, always: `name | right` then the accent
// title over a hairline. A panel's controls go in `right`, never in a new row.
// Hover-reveal, defined ONCE. A row shows `base`; hovering swaps `full` in and
// the block tint on. Bookmarks has worked this way since 2026-07-29 (short path
// → full ~-path); the reference rows now share it — key visible, meaning on
// hover — which is what buys the column its height back.
const Reveal = ({ S, theme, base, full, style, onClick }) => (
  <div style={{ ...S.reveal, ...(style || {}) }} title={full} onClick={onClick}
    onMouseOver={(e) => { e.currentTarget.style.background = theme.hover;
                          e.currentTarget.textContent = full; }}
    onMouseOut={(e) => { e.currentTarget.style.background = "transparent";
                         e.currentTarget.textContent = base; }}>
    {base}
  </div>
);

// Hover + click, both as CSS. A row is a TITLE — the key, on ONE line, clipped
// with an ellipsis if it is long. Hovering reveals the purpose under it and
// clicking PINS it revealed. No grid: two columns in a 280px panel either
// overflowed sideways (max-content) or wrapped every key onto two lines (45%),
// and a key that wraps is not a title. A table is for when you actually need
// one, which a keybind list does not.
const CSS = (t) => `
.koltog .kolchev { display: none; }
.koltog:hover .kolchev { display: inline-block; }
.kolrow { padding: 1px ${PAD}px 1px ${PAD + 10}px; cursor: pointer; }
.kolrow .kolk { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.kolrow .kolv { display: none; padding-left: 12px; }
.kolrow:hover { background: ${t.hover}; }
.kolrow:hover .kolv, .kolrow.pin .kolv { display: block; }
.kolrow.pin { background: ${t.hover}; }
.kolrow .kolnum { display: none; }
.kolrow:hover .kolnum { display: inline; }
.kolrow:hover .kolwin { display: none; }
.kolcode { cursor: pointer; }
.kolcode:hover { background: ${t.hover}; }
`;

const Panel = ({ S, name, right, title, grow, children }) => (
  <div style={grow ? { ...S.panel, ...S.grow } : S.panel}>
    <div style={S.top}><span>{name}</span><span>{right}</span></div>
    {title && <div style={S.head}>{title}</div>}
    {children}
  </div>
);

// One renderer for a section's lines — used by the accordion and by the
// deep-linked single-section view, so they cannot drift apart.
const rows = (lines, S, secIdx, pins, go, fam, card, slot3) => {
  // toggling a pin keeps slot 3 as-is, so pinning in the single-section view
  // does not dump you back to the whole card
  const toggle = (id) => {
    const next = pins.includes(id) ? pins.filter((x) => x !== id) : pins.concat(id);
    return `${fam} ${card} ${slot3} ${next.join(",")}`.trim();
  };
  const out = [];
  // `[e]` blocks: in the WHOLE-card view they fold under their caption (click =
  // pin open, same id scheme as a row) so the tables stay scannable; in the
  // section view — you asked for this section — they are always open.
  const whole = slot3 === "-";
  let fence = false; // inside ```…``` — lines are code, verbatim, backticks kept
  let hide = false;  // the current block's caption is folded
  let buf = [];      // the open block's raw lines — click copies all of them
  let kids = [];     // …and their rendered rows, so the look is unchanged
  lines.forEach((l, i) => {
    if (/^```/.test(l)) {
      fence = !fence;
      if (!fence) {                                   // closing fence — emit the block
        if (kids.length) {
          const text = buf.join("\n");
          out.push(
            <div key={`c${i}`} className="kolcode" style={S.codeBlock}
                 title="click to copy" onClick={() => copyBlock(text)}>{kids}</div>
          );
        }
        buf = []; kids = []; hide = false;
      }
      return;
    }
    if (fence) {
      if (!hide) { buf.push(l); kids.push(<div key={i} style={S.code}>{l || "\u00a0"}</div>); }
      return;
    }
    if (!l.trim()) return;
    const e = l.match(/^\[e\]\s*(?:—\s*)?(.*)$/);                     // example caption
    if (e) {
      const id = `${secIdx}:${i}`;
      const open = !whole || pins.includes(id);
      hide = !open;
      out.push(
        <div key={i} className={whole ? "koltog" : ""} style={{ ...S.ex, ...(whole ? S.click : {}) }}
             onClick={() => whole && go(toggle(id))}>
          {whole && <span className="kolchev" style={S.chev}>{open ? "▾" : "▸"}</span>}
          <span style={S.tk}>[e]</span> {e[1].replace(/`/g, "")}
        </div>
      );
      return;
    }
    if (/^\|\s*-+/.test(l)) return;                                   // table rule
    if (/^\|/.test(l)) {
      const c = l.replace(/\\\|/g, "\u0000").split("|").slice(1, -1)
        .map((x) => x.trim().replace(/\u0000/g, "|").replace(/`/g, ""));
      if (/^(keys?|you run|you type)$/i.test(c[0] || "")) return;      // header row
      if (!c[0] && !c[1]) return;                                      // category break
      const g = (c[0] || "").match(/^\*\*##\s*(.+?)\*\*$/);            // in-table group
      if (g) { out.push(<div key={i} style={S.grp}>{g[1]}</div>); return; }
      const id = `${secIdx}:${i}`;
      out.push(
        <div key={i} className={pins.includes(id) ? "kolrow pin" : "kolrow"}
             onClick={() => go(toggle(id))}>
          <div className="kolk" style={S.tk}>{c[0]}</div>
          {c[1] ? <div className="kolv" style={S.tv}>{c[1]}</div> : null}
        </div>
      );
      return;
    }
    out.push(<div key={i} style={S.prose}>{l.replace(/`/g, "")}</div>);
  });
  return out;
};

export const render = ({ output, error }) => {
  const [themeRaw, r1] = (output || "").split("__T__");
  const [bmRaw, r2] = (r1 || "").split("__BM__");
  const [notesRaw, r2b] = (r2 || "").split("__NOTE__");
  const [waitRaw, r3] = (r2b || "").split("__AW__");
  const [stateRaw, r4] = (r3 || "").split("__S__");
  const [refRaw, r5] = (r4 || "").split("__RC__");
  const [noteRaw, r6] = (r5 || "").split("__NC__");
  const [tocRaw, cardMd] = (r6 || "").split("__TOC__");

  let theme = KOL_DARK;
  try {
    theme = { ...KOL_DARK, ...JSON.parse(themeRaw) };
  } catch (e) {} // selector never run → kol-dark
  const S = styles(theme);

  if (error) return <div style={{ ...S.panel, ...S.empty }}>desk: {String(error)}</div>;

  // ---- panel 1 — bookmarks
  const lines = (bmRaw || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const loose = [];
  const named = [];
  let cur = null;
  for (const l of lines) {
    if (isSection(l)) { cur = { name: l.replace(/^##\s+/, ""), items: [] }; named.push(cur); }
    else if (cur) cur.items.push(l);
    else loose.push(l);
  }
  const urls = loose.filter(isUrl);
  const paths = loose.filter((l) => !isUrl(l));
  const Row = (l) => (
    <Reveal key={l} S={S} theme={theme} style={S.row}
            base={short(l)} full={label(l)} onClick={() => openIt(l)} />
  );

  // ---- panel 2 — notes
  // Rendered index → real file line: `command` echoes a newline before the file
  // and blank lines at its top are stripped for looks; measure the strip once.
  const rawNotes = (notesRaw || "").replace(/^\n/, "");
  const lead = rawNotes.match(/^\n*/)[0].length;
  const body = rawNotes.replace(/^\n+/, "").replace(/\s+$/, "");
  const noteEmpty = !body || body === "# desk notes"; // untouched seed = empty
  // The file's own H1 is the panel TITLE now, so it must not render twice.
  const bodyLines = body.split("\n").filter((l, i) => !(i === 0 && /^#\s/.test(l)));
  const NoteLine = (l, i) => {
    const h = l.match(/^#{1,6} (.*)/);
    if (h) return <div key={i} style={S.head}>{h[1]}</div>;
    if (!l.trim()) return <div key={i} style={S.gap} />;
    const todo = l.match(/^(\s*)- \[( |x)\] (.*)/);
    if (todo) {
      const on = todo[2] === "x";
      return (
        <div key={i} style={{ ...S.line, ...S.click, ...(on ? S.done : {}) }}
             onClick={() => toggle(i + lead + 1, on)}>
          {todo[1]}{on ? "■" : "□"} {todo[3]}
        </div>
      );
    }
    return <div key={i} style={S.line}>{l}</div>;
  };

  // ---- panel 3 — reference
  // Three views behind one tab row: `toc` (the tree over BOTH families), `ref`
  // and `note` (that family's cards). Picking anything out of the toc lands you
  // in its own family — the tab row follows, so the toc is an entry point, not
  // a mode you have to leave.
  // state: `fam card slot3 pins` — slot 3 is a section INDEX ("2") or `-` for
  // the whole card; pins are `secIdx:rowIdx`. Words cannot address a section:
  // eight of desk's sections share the word "aerospace".
  const tok = (stateRaw || "").trim().split(/\s+/).filter(Boolean);
  const fam = ["toc", "ref", "note", "quick"].includes(tok[0]) ? tok[0] : "ref";
  // `<fam> <openIds>` is a tree; a third token means a card. `quick` has no card
  // list to walk — the view IS the card — so it is in-card from the first click.
  const inCard = fam === "quick" || tok.length >= 3;
  const card = fam === "quick" ? "quick" : (inCard ? tok[1] : null);
  const slot3 = inCard ? tok[2] : "-";
  const pinRaw = inCard ? tok[3] : null;
  const openRaw = inCard ? null : tok[1];
  const secIdx = /^\d+$/.test(slot3) ? parseInt(slot3, 10) : null;
  const pins = (pinRaw || "").split(",").filter(Boolean);
  const list = cards(fam === "note" ? noteRaw : refRaw);
  const entries = toc(tocRaw);
  const parsed = card ? parseCard(cardMd) : [];
  const secSel = secIdx !== null ? parsed[secIdx] : null;

  // The panel's controls sit in the header's RIGHT slot — where bookmarks puts
  // `tmux ⌃a C-b` and notes puts `⌘⌥n edit`. They are also the way back, so
  // there is no second navigation vocabulary (the `‹ cards` chevron this
  // replaced) and no third header row.
  const Tabs = (
    <span style={S.tabs}>
      {["toc", "ref", "note", "quick"].map((f) => (
        <span key={f} style={fam === f ? S.tabOn : S.tab}
              onClick={() => go(f === "quick" ? "quick quick -" : f)}>{f}</span>
      ))}
    </span>
  );

  // Title = where you are, in the same accent-over-hairline the other two use.
  const refTitle = !card ? (
    <span style={S.tabs}>
      <span style={fam === "ref" ? S.tabOn : S.tab} onClick={() => go("ref")}>ref-*</span>
      <span style={S.dim}>|</span>
      <span style={fam === "note" ? S.tabOn : S.tab} onClick={() => go("note")}>note-*</span>
    </span>
  ) : (
    <span>
      <span style={secSel ? S.crumb : {}} onClick={() => secSel && go(`${fam} ${card} -`)}>
        {fam === "quick" ? "quick" : `${fam}-${card}`}</span>
      {secSel && <span style={S.dim}> › {secSel.title}</span>}
    </span>
  );

  let refBody;
  if (!card) {
    // A real fold: everything is COLLAPSED until you open it. Open ids ride in
    // slot 2 (the toc branch never reads `card`) — `desk` opens a card,
    // `desk:aerospace` opens a tool group inside it. Chevron ▸ closed · ▾ open.
    const open = (openRaw || "").split(",").filter(Boolean);
    const flip = (id) => go(`${fam} ${(open.includes(id)
      ? open.filter((x) => x !== id)
      : open.concat(id)).join(",")}`.trim());

    const byCard = [];
    for (const e of entries.filter((x) => fam === "toc" || x.fam === fam)) {
      const last = byCard[byCard.length - 1];
      if (last && last.card === e.card && last.fam === e.fam) last.secs.push(e);
      else byCard.push({ fam: e.fam, card: e.card, secs: [e] });
    }

    refBody = (
      <div>
        {byCard.length === 0 && <div style={S.empty}>no cards found</div>}
        {byCard.map((c, i) => {
          const cid = `${c.fam}:${c.card}`;
          const cOpen = open.includes(cid);
          // Sections are titled `tool — topic`; ones sharing a tool fold under it.
          const groups = [];
          c.secs.forEach((s, j) => {
            const cut = s.title.indexOf(" — ");
            const tool = cut > 0 ? s.title.slice(0, cut) : s.title;
            const topic = cut > 0 ? s.title.slice(cut + 3) : "";
            const g = groups.find((x) => x.tool === tool);
            if (g) g.items.push({ topic, j, title: s.title });
            else groups.push({ tool, items: [{ topic, j, title: s.title }] });
          });
          return (
            <div key={i}>
              <div className="koltog" style={S.tocC} onClick={() => flip(cid)}>
                <span className="kolchev" style={S.chev}>{cOpen ? "▾" : "▸"}</span>
                {c.fam}-{c.card}<span style={S.dim}> {c.secs.length}</span>
              </div>
              {cOpen && groups.map((g, k) => {
                if (g.items.length === 1) {
                  const it = g.items[0];
                  return (
                    <div key={k} style={S.tocS} title={it.title}
                         onClick={() => go(`${c.fam} ${c.card} ${it.j}`)}>{it.title}</div>
                  );
                }
                const gid = `${cid}:${g.tool}`;
                const gOpen = open.includes(gid);
                return (
                  <div key={k}>
                    <div className="koltog" style={S.tocG} onClick={() => flip(gid)}>
                      <span className="kolchev" style={S.chev}>{gOpen ? "▾" : "▸"}</span>
                      {g.tool}<span style={S.dim}> {g.items.length}</span>
                    </div>
                    {gOpen && g.items.map((it) => (
                      <div key={it.j} style={S.tocS2} title={it.title}
                           onClick={() => go(`${c.fam} ${c.card} ${it.j}`)}>{it.topic || it.title}</div>
                    ))}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  } else if (card && secSel) {
    refBody = <div>{rows(secSel.lines, S, secIdx, pins, go, fam, card, slot3)}</div>;
  } else if (card) {
    // The whole card, sections open. A section title is a head; each KEYBIND
    // under it is the gated unit — one line, purpose on hover, click pins.
    refBody = (
      <div>
        {parsed.length === 0 && <div style={S.empty}>no sections</div>}
        {parsed.map((s, i) => (
          <div key={i}>
            <div style={S.head} onClick={() => go(`${fam} ${card} ${i}`)}>{s.title}</div>
            {rows(s.lines, S, i, pins, go, fam, card, "-")}
          </div>
        ))}
      </div>
    );
  }

  // ---- panel 0 — agent grim
  // Every live Claude session on this desk, not just the blocked ones. ALWAYS
  // rendered (user's call, 2026-09-03): a panel that only exists when it has
  // something to say cannot be trusted when it is absent — you cannot tell
  // "nothing is waiting" from "the widget broke".
  // A row is `state repo window detail age pane`; clicking one jumps tmux there.
  // The roster is DISCOVERED by agent-grim from tmux + ps, so every running
  // agent appears whether or not a hook ever fired for it.
  const agents = (waitRaw || "").trim().split("\n").filter(Boolean)
    .map((l) => l.split("\t"));
  const goTo = (pane) => pane && run(`~/.dotfiles/bin/agent-grim go '${pane}'`);
  // The flag's clear rides hook events, and an event that does not fire leaves a
  // row asking for attention that was already given. A status display must never
  // be the only thing that cannot change its own status — same click-the-box
  // idiom the notes panel uses, and it writes through `agent-grim dismiss`.
  const dismiss = (pane, e) => {
    e.stopPropagation();                       // the row jumps; the box does not
    if (pane) run(`~/.dotfiles/bin/agent-grim dismiss '${pane}'` + selfRefresh);
  };

  return (
    <div style={S.col}>
      <style>{CSS(theme)}</style>
      <Panel S={S} name="agent" right="tmux ⌃a C-j" title="grim">
        <div style={S.agentB}>
          {agents.length === 0
            ? <div style={S.empty}>no sessions open</div>
            : agents.map(([state, repo, win, detail, age, pane], i) => (
                <div key={i} className="kolrow" style={{ ...S.agent,
                       ...(state === "attention" ? S.agentA
                         : state === "waiting"   ? S.agentQ : S.agentI) }}
                     title={`${win} · ${pane} — click, or ⌃a C-j then ${i + 1}`}
                     onClick={() => goTo(pane)}>
                  <span>
                    {state !== "idle" && (
                      <span style={S.agentX} title="clear this flag"
                            onClick={(e) => dismiss(pane, e)}>□ </span>
                    )}
                    {repo}{detail ? ` · ${detail}` : ""}
                  </span>
                  <span style={S.agentW}>
                    <span className="kolwin">{state === "idle" ? win : age}</span>
                    {i < 9 && <span className="kolnum" style={S.agentK}>⌃a C-j {i + 1}</span>}
                  </span>
                </div>
              ))}
        </div>
      </Panel>
      <Panel S={S} name="bookmarks" right="tmux ⌃a C-b" title={paths.length > 0 ? "paths" : null}>
        {paths.map(Row)}
        {urls.length > 0 && <div style={S.head}>links</div>}
        {urls.map(Row)}
        {named.map((s) => s.items.length > 0 && (
          <div key={s.name}>
            <div style={S.head}>{s.name}</div>
            {s.items.map(Row)}
          </div>
        ))}
        {lines.length === 0 && <div style={S.empty}>empty — add with prefix B / A</div>}
      </Panel>

      <Panel S={S} name="notes" right="⌘⌥n edit" title={noteEmpty ? null : "desk notes"}>
        {noteEmpty
          ? <div style={S.empty}>empty — ⌘⌥n to write</div>
          : bodyLines.map(NoteLine)}
      </Panel>

      <Panel S={S} name="reference" right={Tabs} title={refTitle} grow>
        {refBody}
      </Panel>
    </div>
  );
};
