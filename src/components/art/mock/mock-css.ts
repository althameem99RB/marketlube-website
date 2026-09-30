/**
 * The code-drawn mockups' stylesheet (global, every class prefixed mk-).
 *
 * It used to be mock.module.css. Turbopack merges every CSS module in the
 * app into one render-blocking stylesheet, so the mockups' 47 KB of rules
 * loaded on the home, service, industry, blog and case-study pages that
 * never draw a mockup. It now ships as server-rendered <style>s
 * (MockStyles.tsx) only on pages that render <MockArt>: whole on the /work
 * grid, cut to the rules its mockups use on a project page (mock-sheet.ts).
 * Why not a static .css file: one more render-blocking request cost the
 * mobile lab score more than the bytes it saved (docs/progress/
 * final-d-polish-perf.md).
 *
 * Classes are read through `s` (./classes.ts): `s.board` → "mk-board".
 * Edit the CSS here as plain CSS; comments and whitespace are stripped
 * before it ships (mock-sheet.ts). On a project page a rule ships only if
 * every mk- class it needs (outside :is/:where/:not/:has) is in some mock
 * part's className, as rendered for that page, so keep classes in the
 * parts' JSX: a class added any other way would find its rules missing.
 */
export const MOCK_CSS = /* css */ String.raw`
/* ————————————————————————————————————————————————————————————
   Concept mockups — presentation shots on seamless paper.
   The root is a size container. Each variant renders a '.board' (an
   artboard of --bw × --bh em) fitted inside it; slots on the board are
   placed with --x/--y (board units) and scaled with --s, and every device
   has fixed dimensions in its own em. So one composition renders the same
   from a thumbnail to a hero, and square / tall frames get their own
   arrangement through container queries. Palette arrives as --bg --ac
   --ink --on-ac --stage --on-stage --soft on the root.
   Flat colour, real device chrome, soft contact shadows. No glows.
   ———————————————————————————————————————————————————————————— */

.mk-root {
  position: absolute;
  inset: 0;
  overflow: hidden;
  container-type: size;
  isolation: isolate;
  pointer-events: none;
  user-select: none;
  color: var(--on-stage);
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: normal;
  text-align: left;
  white-space: nowrap;
  --serif: ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  /* seamless paper: one flat colour, lit softly from above */
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.08) 0%, rgb(255 255 255 / 0) 40%, rgb(0 0 0 / 0) 70%, rgb(0 0 0 / 0.08) 100%),
    var(--stage);
}

.mk-root p {
  margin: 0;
}

/* ———————————————— Artboard + slots ———————————————— */

.mk-board {
  --bw: 60;
  --bh: 40;
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(var(--bw) * 1em);
  height: calc(var(--bh) * 1em);
  translate: -50% -50%;
  font-size: min(calc(100cqw / var(--bw)), calc(100cqh / var(--bh)));
}

.mk-slotWin,
.mk-slotPhone,
.mk-slotMain,
.mk-slotA,
.mk-slotB,
.mk-slotC,
.mk-slotLaptop,
.mk-slotSerp,
.mk-slotPost,
.mk-slotPlayer {
  position: absolute;
  left: calc(var(--x, 0) / var(--bw) * 100%);
  top: calc(var(--y, 0) / var(--bh) * 100%);
  font-size: calc(var(--s, 1) * 1em);
}

.mk-slotPhone,
.mk-slotB {
  z-index: 2;
}

/* ———————————————— Shared ———————————————— */

.mk-icon {
  width: 1em;
  height: 1em;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.mk-iconFill {
  fill: currentColor;
  stroke: none;
}

.mk-photo {
  position: relative;
  overflow: hidden;
  background: var(--soft);
}
.mk-photoImg {
  object-fit: cover;
}
.mk-fill {
  position: absolute;
  inset: 0;
}

.mk-logo {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  font-size: 0.62em;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.mk-logoMark {
  display: inline-grid;
  place-items: center;
  width: 1.9em;
  height: 1.9em;
  border-radius: 0.45em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.82em;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.mk-logoWord {
  line-height: 1;
}

/* Screen themes: light = the brand's pale ink as paper, dark = the brand ground */
.mk-themeLight {
  --pg: var(--ink);
  --tx: var(--bg);
  --tx2: color-mix(in oklab, var(--bg) 62%, var(--ink));
  --tx3: color-mix(in oklab, var(--bg) 42%, var(--ink));
  --ln: color-mix(in oklab, var(--bg) 12%, var(--ink));
  --sf: color-mix(in oklab, var(--bg) 5%, var(--ink));
  --sf2: color-mix(in oklab, var(--bg) 10%, var(--ink));
  --ac-tx: color-mix(in oklab, var(--ac) 62%, var(--bg));
  background: var(--pg);
  color: var(--tx);
}
.mk-themeDark {
  --pg: var(--bg);
  --tx: var(--ink);
  --tx2: color-mix(in oklab, var(--ink) 66%, var(--bg));
  --tx3: color-mix(in oklab, var(--ink) 44%, var(--bg));
  --ln: color-mix(in oklab, var(--ink) 13%, var(--bg));
  --sf: color-mix(in oklab, var(--ink) 7%, var(--bg));
  --sf2: color-mix(in oklab, var(--ink) 12%, var(--bg));
  --ac-tx: var(--ac);
  background: var(--pg);
  color: var(--tx);
}

.mk-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  padding: 0.85em 1.3em;
  border-radius: 0.55em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.5em;
  font-weight: 600;
  white-space: nowrap;
}
.mk-btnRow {
  display: flex;
  align-items: center;
  gap: 0.4em;
  margin-top: 0.35em;
}
.mk-btnGhost {
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  padding: 0.85em 0.6em;
  font-size: 0.5em;
  font-weight: 600;
  color: var(--tx);
}
.mk-btnIcon {
  width: 1.1em;
  height: 1.1em;
}

/* Device shadow: a tight contact shadow + a long soft one (static, never animated) */
.mk-win,
.mk-phone,
.mk-serp,
.mk-post,
.mk-player {
  box-shadow:
    0 0 0 0.05em rgb(0 0 0 / 0.08),
    0 0.3em 0.7em rgb(0 0 0 / 0.12),
    0 1.4em 3em -0.6em rgb(0 0 0 / 0.34);
}

/* ———————————————— Browser window ———————————————— */

.mk-win {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 48em;
  height: 31em;
  overflow: hidden;
  border-radius: 0.6em;
  background: #fff;
}
.mk-winBar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 1em;
  height: 2.1em;
  padding: 0 0.9em;
  background: #ececee;
  border-bottom: 0.05em solid #d7d7db;
  color: #3c3c43;
}
.mk-dots {
  display: flex;
  gap: 0.38em;
  width: 3.4em;
}
.mk-dots i {
  width: 0.64em;
  height: 0.64em;
  border-radius: 50%;
  background: #ff5f57;
}
.mk-dots i:nth-child(2) {
  background: #febc2e;
}
.mk-dots i:nth-child(3) {
  background: #28c840;
}
.mk-url {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4em;
  max-width: 36em;
  height: 2.1em;
  margin: 0 auto;
  border-radius: 0.6em;
  background: #fff;
  font-size: 0.6em;
}
.mk-urlLock {
  width: 0.95em;
  height: 0.95em;
  opacity: 0.6;
}
.mk-winBarEnd {
  width: 3.4em;
}
.mk-winBody {
  position: relative;
  flex: 1;
  overflow: hidden;
}

/* ———————————————— Website ———————————————— */

.mk-site {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
}
.mk-nav {
  position: relative;
  z-index: 1;
  flex: none;
  display: flex;
  align-items: center;
  gap: 1.4em;
  height: 3em;
  padding: 0 1.8em;
  border-bottom: 0.05em solid var(--ln);
}
.mk-navLinks {
  display: flex;
  gap: 1.3em;
  margin-left: auto;
}
.mk-navLinks span {
  font-size: 0.5em;
  color: var(--tx2);
}
.mk-navOnPhoto {
  color: #fff;
  border-color: rgb(255 255 255 / 0.2);
}
.mk-navOnPhoto .mk-navLinks span {
  color: rgb(255 255 255 / 0.86);
}
.mk-navIcons {
  display: flex;
  align-items: center;
  gap: 0.9em;
}
.mk-navIcon {
  width: 0.85em;
  height: 0.85em;
}
.mk-bag {
  position: relative;
  display: inline-flex;
}
.mk-bag i {
  position: absolute;
  right: -0.9em;
  top: -0.8em;
  display: grid;
  place-items: center;
  min-width: 1.6em;
  height: 1.6em;
  border-radius: 1em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.36em;
  font-style: normal;
  font-weight: 700;
}

.mk-eyebrow {
  font-size: 0.44em;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ac-tx);
}
.mk-h1 {
  max-width: 10.5em;
  font-size: 2.05em;
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.028em;
  white-space: normal;
  text-wrap: balance;
}
.mk-h1Big {
  max-width: 13em;
  font-size: 2.6em;
}
.mk-h2 {
  max-width: 10em;
  font-size: 1.45em;
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.024em;
  white-space: normal;
  text-wrap: balance;
}
.mk-sub {
  max-width: 30em;
  font-size: 0.56em;
  line-height: 1.45;
  color: var(--tx2);
  white-space: normal;
}

/* hero: text left, photo right */
.mk-heroSplit {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
}
.mk-splitText {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.65em;
  padding: 1.4em 1.2em 1.2em 1.8em;
}
.mk-splitImg {
  margin: 1em 1.8em 0 0;
  border-radius: 0.35em;
}

/* hero: full-bleed photo, text on a scrim */
.mk-heroCover {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  color: #fff;
}
.mk-coverShade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgb(0 0 0 / 0.56) 0%, rgb(0 0 0 / 0.14) 62%, rgb(0 0 0 / 0) 100%),
    linear-gradient(0deg, rgb(0 0 0 / 0.3), rgb(0 0 0 / 0) 45%);
}
.mk-coverText {
  position: relative;
  z-index: 1;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  max-width: 26em;
  padding: 0 1.8em 1.9em;
}
.mk-coverText .mk-eyebrow,
.mk-coverText .mk-h1,
.mk-coverText .mk-btnGhost {
  color: #fff;
}
.mk-coverText .mk-sub {
  color: rgb(255 255 255 / 0.86);
}

/* hero: big type, photo strip below */
.mk-heroEd {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding: 2em 1.8em 1.3em;
}
.mk-edStrip {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 0.5em;
  padding: 0 1.8em;
}
.mk-edStrip > .mk-photo {
  border-radius: 0.3em 0.3em 0 0;
}

.mk-cards {
  flex: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.7em;
  height: 8.6em;
  padding: 1.1em 1.8em 0;
}
.mk-card {
  display: flex;
  flex-direction: column;
  gap: 0.3em;
  min-width: 0;
}
.mk-cardImg {
  flex: 1;
  border-radius: 0.3em;
}
.mk-cardTitle {
  font-size: 0.5em;
  font-weight: 600;
}
.mk-cardSub {
  display: flex;
  align-items: center;
  gap: 0.2em;
  font-size: 0.44em;
  color: var(--tx2);
}

/* ———————————————— Storefront ———————————————— */

.mk-banner {
  flex: none;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  height: 12.6em;
  margin: 1em 1.8em 0;
  overflow: hidden;
  border-radius: 0.4em;
  background: var(--sf);
}
.mk-bannerImg {
  order: 2;
}
.mk-bannerText {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 0.6em;
  padding: 1.5em;
}
.mk-shelf {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.8em;
  padding: 1em 1.8em 0;
}
.mk-pcard {
  display: flex;
  flex-direction: column;
  gap: 0.25em;
  min-width: 0;
}
.mk-pcardImg {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1 / 1.02;
  overflow: hidden;
  border-radius: 0.3em;
  background: var(--sf);
}
.mk-pcardName {
  overflow: hidden;
  font-size: 0.46em;
  font-weight: 500;
}
.mk-pcardPrice {
  font-size: 0.44em;
  color: var(--tx2);
}

/* Product silhouettes (shop shelves and app tiles) */
.mk-prod {
  position: relative;
  display: grid;
  place-items: center;
  width: 44%;
  height: 64%;
  margin-top: 8%;
  border-radius: 0.3em;
  background:
    linear-gradient(90deg, rgb(255 255 255 / 0.16), rgb(255 255 255 / 0) 34%, rgb(0 0 0 / 0) 64%, rgb(0 0 0 / 0.18)),
    var(--pc);
  box-shadow: 0 0.5em 0.6em -0.4em rgb(0 0 0 / 0.35);
}
.mk-prod::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 100%;
  translate: -50% 0;
}
.mk-prodLabel {
  display: grid;
  place-items: center;
  width: 2.2em;
  height: 2.2em;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.9);
  color: #0b0d12;
  font-size: 0.34em;
  font-weight: 700;
}
.mk-pr_bottle {
  width: 28%;
  height: 58%;
  border-radius: 0.5em 0.5em 0.2em 0.2em;
}
.mk-pr_bottle::before {
  width: 40%;
  height: 18%;
  border-radius: 0.1em 0.1em 0 0;
  background: #1c1c1e;
}
.mk-pr_tube {
  width: 26%;
  height: 66%;
  margin-top: 0;
  border-radius: 0.1em 0.1em 0.5em 0.5em;
}
.mk-pr_jar {
  width: 46%;
  height: 40%;
  margin-top: 14%;
  border-radius: 0.3em 0.3em 0.4em 0.4em;
}
.mk-pr_jar::before {
  width: 96%;
  height: 22%;
  border-radius: 0.15em;
  background: #2b2b2e;
}
.mk-pr_tub {
  width: 50%;
  height: 48%;
  margin-top: 12%;
  border-radius: 0.2em 0.2em 0.4em 0.4em;
}
.mk-pr_tub::before {
  width: 104%;
  height: 16%;
  border-radius: 0.2em;
  background: #1c1c1e;
}
.mk-pr_pouch {
  width: 48%;
  height: 62%;
  border-radius: 0.2em 0.2em 0.7em 0.7em;
}
.mk-pr_box {
  width: 50%;
  height: 58%;
  border-radius: 0.12em;
}
.mk-pr_tile {
  width: 68%;
  height: 68%;
  margin-top: 0;
  border-radius: 0.06em;
}
/* tiles: the surface is the product */
.mk-pr_tile[data-i="0"] {
  background:
    linear-gradient(118deg, rgb(0 0 0 / 0) 38%, rgb(90 90 90 / 0.16) 39.5%, rgb(0 0 0 / 0) 42%),
    linear-gradient(160deg, rgb(0 0 0 / 0) 58%, rgb(90 90 90 / 0.12) 59.5%, rgb(0 0 0 / 0) 62%),
    #f1efea;
}
.mk-pr_tile[data-i="1"] {
  background:
    radial-gradient(circle at 25% 30%, #8d8a85 0.1em, rgb(0 0 0 / 0) 0.13em) 0 0 / 0.9em 0.9em,
    radial-gradient(circle at 70% 65%, #e6e1d8 0.13em, rgb(0 0 0 / 0) 0.16em) 0 0 / 1.1em 1.1em,
    radial-gradient(circle at 50% 50%, #6f6c68 0.08em, rgb(0 0 0 / 0) 0.1em) 0.3em 0.2em / 0.7em 0.7em,
    #b8b4ad;
}
.mk-pr_tile[data-i="2"] {
  background:
    repeating-linear-gradient(0deg, rgb(0 0 0 / 0.05) 0 0.08em, rgb(0 0 0 / 0) 0.08em 0.3em),
    repeating-linear-gradient(90deg, #b88a5b 0 1.1em, #9c7249 1.1em 1.15em, #c39668 1.15em 2.25em, #9c7249 2.25em 2.3em);
}
.mk-pr_tile[data-i="3"] {
  background:
    linear-gradient(135deg, rgb(255 255 255 / 0.2), rgb(255 255 255 / 0) 42%),
    #1b1c1f;
}
.mk-pr_flacon {
  width: 42%;
  height: 44%;
  margin-top: 16%;
  border-radius: 0.3em;
}
.mk-pr_flacon::before {
  width: 42%;
  height: 26%;
  border-radius: 0.1em;
  background: linear-gradient(90deg, #a67c2e, #ecd092 40%, #b48a3a 75%, #d8b565);
}

/* ———————————————— Phone ———————————————— */

.mk-phone {
  position: relative;
  width: 15em;
  height: 31em;
  padding: 0.5em;
  border-radius: 2.5em;
  background: #0e0e10;
  box-shadow:
    inset 0 0 0 0.08em #45454b,
    inset 0 0 0 0.16em #111113,
    0 0 0 0.05em rgb(0 0 0 / 0.08),
    0 0.3em 0.7em rgb(0 0 0 / 0.14),
    0 1.4em 3em -0.6em rgb(0 0 0 / 0.4);
}
.mk-phoneScreen {
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: 2em;
  background: #fff;
  color: #0b0d12;
}
.mk-scrDark,
.mk-scrPhoto {
  color: #fff;
}
.mk-scrDark {
  background: #000;
}
.mk-island {
  position: absolute;
  top: 0.95em;
  left: 50%;
  z-index: 4;
  width: 4.3em;
  height: 1.25em;
  translate: -50% 0;
  border-radius: 1em;
  background: #000;
}
.mk-homeBar {
  position: absolute;
  left: 50%;
  bottom: 0.45em;
  z-index: 4;
  width: 5em;
  height: 0.2em;
  translate: -50% 0;
  border-radius: 1em;
  background: currentColor;
}
.mk-status {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 2.3em;
  padding: 0 1.35em 0 1.8em;
}
.mk-status > span:first-child {
  font-size: 0.58em;
  font-weight: 600;
}
.mk-statusIcons {
  display: flex;
  align-items: center;
  gap: 0.25em;
}
.mk-statusIcons svg {
  width: auto;
  height: 0.48em;
  fill: currentColor;
}

/* Mobile website (in the web board's phone) */
.mk-msite {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6em;
  padding: 2.6em 0.9em 0;
  white-space: normal;
}
.mk-mnav {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mk-mIcon {
  width: 1em;
  height: 1em;
}
.mk-mPhoto {
  flex: none;
  height: 11.5em;
  border-radius: 0.5em;
}
.mk-mH {
  font-size: 1.2em;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.022em;
  text-wrap: balance;
}
.mk-mSub {
  font-size: 0.52em;
  line-height: 1.45;
  color: var(--tx2);
}
.mk-mBtn {
  align-self: flex-start;
}

/* App screens */
.mk-app {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55em;
  padding: 2.6em 0.9em 0;
  white-space: normal;
}
.mk-appTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 1.3em;
}
.mk-appTopIcon {
  width: 0.95em;
  height: 0.95em;
}
.mk-appH {
  margin-top: 0.15em;
  font-size: 1.05em;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.mk-appMeta {
  margin-top: -0.35em;
  font-size: 0.48em;
  color: var(--tx2);
}
.mk-appHero {
  flex: none;
  height: 8em;
  border-radius: 0.6em;
}
.mk-appHeroTag {
  position: absolute;
  left: 0.9em;
  bottom: 0.9em;
  display: flex;
  align-items: center;
  gap: 0.35em;
  padding: 0.5em 0.9em;
  border-radius: 2em;
  background: rgb(255 255 255 / 0.94);
  color: #0b0d12;
  font-size: 0.44em;
  font-weight: 600;
}
.mk-tagIcon {
  width: 1em;
  height: 1em;
  color: #f5a524;
}
.mk-appLabel {
  margin-top: 0.2em;
  font-size: 0.48em;
  font-weight: 600;
  color: var(--tx2);
}
.mk-dates {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.3em;
}
.mk-date {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1em;
  padding: 0.55em 0;
  border-radius: 0.7em;
  background: var(--sf);
  font-size: 0.6em;
  font-weight: 600;
}
.mk-date small {
  font-size: 0.72em;
  font-weight: 500;
  color: var(--tx2);
}
.mk-dateOn {
  background: var(--ac);
  color: var(--on-ac);
}
.mk-dateOn small {
  color: inherit;
  opacity: 0.8;
}
.mk-times {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.3em;
}
.mk-time {
  padding: 0.6em 0;
  border-radius: 0.7em;
  box-shadow: inset 0 0 0 0.1em var(--ln);
  text-align: center;
  font-size: 0.5em;
  font-weight: 500;
}
.mk-timeOn {
  background: var(--tx);
  color: var(--pg);
  box-shadow: none;
}
.mk-timeOff {
  opacity: 0.4;
  text-decoration: line-through;
}
.mk-appCta {
  display: block;
  margin: auto 0 3.2em;
  padding: 1em;
  border-radius: 0.8em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.56em;
  font-weight: 600;
  text-align: center;
}

.mk-search {
  display: flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.75em 0.9em;
  border-radius: 0.8em;
  background: var(--sf);
  color: var(--tx3);
  font-size: 0.5em;
}
.mk-searchIcon {
  width: 1.1em;
  height: 1.1em;
}
.mk-chips {
  display: flex;
  gap: 0.3em;
}
.mk-chip {
  padding: 0.5em 0.9em;
  border-radius: 2em;
  background: var(--sf);
  color: var(--tx2);
  font-size: 0.44em;
  font-weight: 500;
  white-space: nowrap;
}
.mk-chipOn {
  background: var(--tx);
  color: var(--pg);
}
.mk-grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6em 0.45em;
}
.mk-tile {
  display: flex;
  flex-direction: column;
  gap: 0.15em;
  min-width: 0;
}
.mk-tileImg {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1 / 1.08;
  overflow: hidden;
  border-radius: 0.5em;
  background: var(--sf);
}
.mk-tileHeart {
  position: absolute;
  top: 0.4em;
  right: 0.4em;
  width: 0.7em;
  height: 0.7em;
  color: var(--tx2);
}
.mk-tileName {
  overflow: hidden;
  font-size: 0.46em;
  font-weight: 500;
  white-space: nowrap;
}
.mk-tilePrice {
  font-size: 0.44em;
  color: var(--tx2);
}
.mk-tabbar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: 3.3em;
  padding-bottom: 0.9em;
  border-top: 0.05em solid var(--ln);
  background: var(--pg);
}
.mk-tabIcon {
  width: 1em;
  height: 1em;
  color: var(--tx3);
}
.mk-tabOn {
  color: var(--tx);
}

.mk-avatarSm {
  display: grid;
  place-items: center;
  width: 3.2em;
  height: 3.2em;
  border-radius: 50%;
  background: var(--sf2);
  font-size: 0.5em;
  font-weight: 600;
}
.mk-rows {
  display: flex;
  flex-direction: column;
  padding: 0 0.6em;
  border-radius: 0.7em;
  background: var(--sf);
}
.mk-row {
  display: flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.55em 0;
  border-bottom: 0.05em solid var(--ln);
}
.mk-row:last-child {
  border-bottom: 0;
}
.mk-rowAv {
  flex: none;
  display: grid;
  place-items: center;
  width: 3.4em;
  height: 3.4em;
  border-radius: 50%;
  background: var(--sf2);
  font-size: 0.44em;
  font-weight: 600;
}
.mk-rowAvOn {
  background: var(--ac);
  color: var(--on-ac);
}
.mk-rowText {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.1em;
}
.mk-rowText b {
  overflow: hidden;
  font-size: 0.5em;
  font-weight: 600;
  white-space: nowrap;
}
.mk-rowText small {
  font-size: 0.42em;
  color: var(--tx2);
  white-space: nowrap;
}
.mk-pill {
  flex: none;
  padding: 0.4em 0.8em;
  border-radius: 2em;
  background: var(--sf2);
  color: var(--tx2);
  font-size: 0.4em;
  font-weight: 600;
  white-space: nowrap;
}
.mk-pillOn {
  background: color-mix(in oklab, var(--ac) 26%, var(--pg));
  color: var(--tx);
}
.mk-rowPhoto {
  flex: none;
  height: 6.2em;
  border-radius: 0.7em;
}
.mk-fab {
  position: absolute;
  right: 0.9em;
  bottom: 4.1em;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 2.4em;
  height: 2.4em;
  border-radius: 50%;
  background: var(--ac);
  color: var(--on-ac);
  box-shadow: 0 0.3em 0.7em rgb(0 0 0 / 0.2);
}
.mk-fabIcon {
  width: 1em;
  height: 1em;
}

/* Launch screen */
.mk-splash {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--ink);
  white-space: normal;
}
.mk-splashImg {
  flex: none;
  height: 54%;
}
.mk-splashBody {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.55em;
  padding: 1.1em 1em 0;
}
.mk-splashMark {
  display: grid;
  place-items: center;
  width: 2.3em;
  height: 2.3em;
  border-radius: 0.6em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.8em;
  font-weight: 700;
}
.mk-splashH {
  font-size: 1.25em;
  font-weight: 600;
  line-height: 1.07;
  letter-spacing: -0.022em;
  text-wrap: balance;
}
.mk-splashSub {
  font-size: 0.5em;
  line-height: 1.45;
  color: color-mix(in oklab, var(--ink) 72%, var(--bg));
}
.mk-splash .mk-appCta {
  margin-bottom: 2.4em;
}

/* ———————————————— Web board: browser + phone ———————————————— */

.mk-bWeb .mk-slotWin {
  --x: 3;
  --y: 4.6;
  --s: 0.96;
}
.mk-bWeb .mk-slotPhone {
  --x: 44.5;
  --y: 12;
  --s: 0.8;
}

/* ———————————————— Single phone + launch line ———————————————— */

.mk-side {
  position: absolute;
  left: 9%;
  top: 50%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1em;
  width: 24em;
  translate: 0 -50%;
  color: var(--on-stage);
  white-space: normal;
}
.mk-sideLogo {
  font-size: 0.9em;
}
.mk-root[data-stage="accent"] .mk-side .mk-logoMark {
  background: var(--on-stage);
  color: var(--stage);
}
.mk-sideH {
  max-width: 9em;
  font-size: 2.7em;
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.032em;
  text-wrap: balance;
}
.mk-sideSub {
  max-width: 22em;
  font-size: 0.85em;
  line-height: 1.45;
  opacity: 0.78;
}
.mk-stores {
  display: flex;
  gap: 0.5em;
  margin-top: 0.3em;
}
.mk-stores span {
  padding: 0.85em 1.3em;
  border-radius: 0.6em;
  background: #0b0d12;
  color: #fff;
  font-size: 0.6em;
  font-weight: 600;
}
.mk-bPhone .mk-slotMain {
  --x: 36;
  --y: 2.64;
  --s: 1.12;
}

/* ———————————————— Three phones ———————————————— */

.mk-bPhones .mk-slotA,
.mk-bPhones .mk-slotB,
.mk-bPhones .mk-slotC {
  --s: 0.94;
}
.mk-bPhones .mk-slotA {
  --x: 6.4;
  --y: 7.4;
}
.mk-bPhones .mk-slotB {
  --x: 22.95;
  --y: 3.5;
}
.mk-bPhones .mk-slotC {
  --x: 39.5;
  --y: 7.4;
}

/* ———————————————— Laptop + CRM ———————————————— */

.mk-laptop {
  position: relative;
  width: 58em;
  height: 32.6em;
}
.mk-lid {
  position: absolute;
  left: 5em;
  top: 0;
  width: 48em;
  height: 31.2em;
  padding: 0.9em 0.9em 1.4em;
  border-radius: 1.2em 1.2em 0.3em 0.3em;
  background: #0e0e10;
  box-shadow:
    inset 0 0 0 0.1em #34343a,
    0 0.3em 0.8em rgb(0 0 0 / 0.14),
    0 1.6em 3em -0.8em rgb(0 0 0 / 0.36);
}
.mk-lidScreen {
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: 0.25em;
  background: #fff;
}
.mk-cam {
  position: absolute;
  top: 0.35em;
  left: 50%;
  width: 0.3em;
  height: 0.3em;
  translate: -50% 0;
  border-radius: 50%;
  background: #2c2c30;
}
.mk-base {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5em;
  border-radius: 0.2em 0.2em 1.4em 1.4em / 0.2em 0.2em 1em 1em;
  background: linear-gradient(180deg, #e6e7eb 0%, #cdd0d6 40%, #9fa3ab 100%);
  box-shadow: 0 1em 1.6em -0.6em rgb(0 0 0 / 0.45);
}
.mk-notch {
  position: absolute;
  top: 0;
  left: 50%;
  width: 8em;
  height: 0.55em;
  translate: -50% 0;
  border-radius: 0 0 0.5em 0.5em;
  background: #b4b7be;
}

.mk-crm {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: 8.4em 1fr;
}
.mk-crmSide {
  display: flex;
  flex-direction: column;
  gap: 0.15em;
  padding: 1em 0.65em;
  border-right: 0.05em solid var(--ln);
  background: var(--sf);
}
.mk-crmLogo {
  margin: 0 0 1em 0.3em;
  font-size: 0.56em;
}
.mk-crmIcon {
  width: 1.15em;
  height: 1.15em;
}
.mk-crmSearch {
  display: flex;
  align-items: center;
  gap: 0.5em;
  margin-bottom: 0.9em;
  padding: 0.7em 0.8em;
  border-radius: 0.6em;
  background: var(--pg);
  box-shadow: inset 0 0 0 0.1em var(--ln);
  color: var(--tx3);
  font-size: 0.44em;
}
.mk-crmNav {
  display: flex;
  align-items: center;
  gap: 0.6em;
  padding: 0.75em 0.8em;
  border-radius: 0.6em;
  color: var(--tx2);
  font-size: 0.46em;
}
.mk-crmNavOn {
  background: var(--pg);
  box-shadow: inset 0 0 0 0.1em var(--ln);
  color: var(--tx);
  font-weight: 600;
}
.mk-crmMe {
  display: flex;
  align-items: center;
  gap: 0.6em;
  margin-top: auto;
  padding: 0.6em;
  color: var(--tx2);
  font-size: 0.44em;
}
.mk-crmAv {
  display: grid;
  place-items: center;
  width: 2.3em;
  height: 2.3em;
  border-radius: 50%;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.9em;
  font-weight: 600;
}
.mk-crmMain {
  display: flex;
  flex-direction: column;
  gap: 0.85em;
  min-width: 0;
  padding: 1.1em 1.3em;
  overflow: hidden;
}
.mk-crmTop {
  display: flex;
  align-items: center;
  gap: 0.5em;
}
.mk-crmTitle {
  margin-right: auto;
  font-size: 1.05em;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.mk-crmRange,
.mk-crmBtn {
  display: flex;
  align-items: center;
  gap: 0.45em;
  padding: 0.65em 0.95em;
  border-radius: 0.6em;
  font-size: 0.44em;
}
.mk-crmRange {
  box-shadow: inset 0 0 0 0.1em var(--ln);
  color: var(--tx2);
}
.mk-crmBtn {
  background: var(--ac);
  color: var(--on-ac);
  font-weight: 600;
}
.mk-crmKpis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.6em;
}
.mk-crmKpi {
  display: flex;
  flex-direction: column;
  gap: 0.3em;
  padding: 0.7em 0.85em;
  border-radius: 0.45em;
  box-shadow: inset 0 0 0 0.05em var(--ln);
}
.mk-crmKpi small {
  font-size: 0.42em;
  color: var(--tx2);
}
.mk-crmKpi b {
  font-size: 1.05em;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.mk-crmChart {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  height: 6.8em;
  padding: 0.7em 0.85em;
  border-radius: 0.45em;
  box-shadow: inset 0 0 0 0.05em var(--ln);
}
.mk-crmLabel {
  font-size: 0.42em;
  color: var(--tx2);
}
.mk-crmBars {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: flex-end;
  gap: 0.35em;
}
.mk-crmBars i {
  flex: 1;
  border-radius: 0.12em 0.12em 0 0;
  background: color-mix(in oklab, var(--tx) 14%, var(--pg));
}
.mk-crmBars .mk-crmBarOn {
  background: var(--ac);
}
.mk-crmTable {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 0.45em;
  box-shadow: inset 0 0 0 0.05em var(--ln);
}
.mk-crmTr {
  display: grid;
  grid-template-columns: 1.5fr 1.4fr 1fr 0.95fr;
  align-items: center;
  gap: 1.2em;
  padding: 1em 1.9em;
  border-top: 0.1em solid var(--ln);
  font-size: 0.44em;
}
.mk-crmTr > span {
  min-width: 0;
  overflow: hidden;
}
.mk-crmTh {
  border-top: 0;
  background: var(--sf);
  color: var(--tx2);
}
.mk-crmWho {
  display: flex;
  align-items: center;
  gap: 0.6em;
  font-weight: 500;
}
.mk-crmDot {
  flex: none;
  display: grid;
  place-items: center;
  width: 2.1em;
  height: 2.1em;
  border-radius: 50%;
  background: var(--sf2);
  font-size: 0.82em;
  font-style: normal;
  font-weight: 600;
}
.mk-crmPill {
  padding: 0.3em 0.75em;
  border-radius: 2em;
  background: var(--sf2);
  color: var(--tx2);
  font-size: 0.92em;
  font-style: normal;
  font-weight: 500;
}
.mk-crmPillOn {
  background: color-mix(in oklab, var(--ac) 26%, var(--pg));
  color: var(--tx);
}

.mk-bDash .mk-slotLaptop {
  --x: 3.3;
  --y: 4.2;
  --s: 0.92;
}
.mk-bDash .mk-slotPhone {
  --x: 47.5;
  --y: 16.4;
  --s: 0.66;
}

/* ———————————————— Ads: search ad + sponsored post ———————————————— */

.mk-serp {
  width: 30em;
  padding-bottom: 1.1em;
  overflow: hidden;
  border-radius: 0.6em;
  background: #fff;
  color: #202124;
  white-space: normal;
}
.mk-serpBar {
  padding: 1em 1.2em 0.7em;
}
.mk-serpField {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8em 1.3em;
  border-radius: 2em;
  box-shadow:
    inset 0 0 0 0.1em #dfe1e5,
    0 0.15em 0.5em rgb(32 33 36 / 0.1);
  font-size: 0.56em;
}
.mk-serpIcon {
  width: 1.15em;
  height: 1.15em;
  color: #1a73e8;
}
.mk-serpTabs {
  display: flex;
  gap: 1.1em;
  padding: 0 1.2em;
  border-bottom: 0.05em solid #e8eaed;
}
.mk-serpTabs span {
  padding: 0.6em 0 0.8em;
  color: #5f6368;
  font-size: 0.46em;
}
.mk-serpTabs .mk-serpTabOn {
  color: #1a73e8;
  box-shadow: inset 0 -0.25em 0 #1a73e8;
}
.mk-serpAd,
.mk-serpOrg {
  display: flex;
  flex-direction: column;
  gap: 0.35em;
  padding: 1em 1.2em 0.2em;
}
.mk-serpOrg {
  opacity: 0.5;
}
.mk-serpSp {
  font-size: 0.46em;
  font-weight: 700;
}
.mk-serpSite {
  display: flex;
  align-items: center;
  gap: 0.5em;
}
.mk-serpSite > span:last-child {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}
.mk-serpSite b {
  font-size: 0.5em;
  font-weight: 500;
}
.mk-serpSite small {
  font-size: 0.42em;
  color: #4d5156;
}
.mk-serpFav {
  display: grid;
  place-items: center;
  width: 3.1em;
  height: 3.1em;
  border-radius: 50%;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.42em;
  font-weight: 700;
}
.mk-serpFavOrg {
  background: #f1f3f4;
  color: #5f6368;
}
.mk-serpTitle {
  font-size: 0.8em;
  line-height: 1.25;
  color: #1a0dab;
}
.mk-serpDesc {
  font-size: 0.5em;
  line-height: 1.5;
  color: #4d5156;
}
.mk-serpLinks {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2em 1.2em;
}
.mk-serpLinks span {
  font-size: 0.5em;
  color: #1a0dab;
}

.mk-feed {
  gap: 0;
  padding: 2.4em 0 0;
}
.mk-feedTop,
.mk-postTop {
  display: flex;
  align-items: center;
  gap: 0.45em;
  padding: 0.55em 0.7em;
}
.mk-feedAv {
  flex: none;
  display: grid;
  place-items: center;
  width: 3.2em;
  height: 3.2em;
  border-radius: 50%;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.46em;
  font-weight: 700;
}
.mk-feedWho {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}
.mk-feedWho b {
  font-size: 0.5em;
  font-weight: 600;
}
.mk-feedWho small {
  font-size: 0.42em;
  color: var(--tx2);
}
.mk-feedMore {
  width: 1em;
  height: 1em;
  margin-left: auto;
}
.mk-feedMedia {
  flex: none;
  aspect-ratio: 4 / 5;
}
.mk-feedBand {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 0.8em 1em 0.9em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 0.78em;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.015em;
  white-space: normal;
  text-wrap: balance;
}
.mk-feedCta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9em 1.3em;
  background: color-mix(in oklab, var(--ac) 16%, var(--pg));
  font-size: 0.5em;
  font-weight: 600;
}
.mk-feedCtaIcon {
  width: 1.1em;
  height: 1.1em;
}
.mk-feedActions {
  display: flex;
  gap: 0.7em;
  padding: 0.55em 0.7em 0.35em;
}
.mk-feedSave {
  margin-left: auto;
}
.mk-feedCap {
  padding: 0 1.45em;
  font-size: 0.48em;
  line-height: 1.4;
  white-space: normal;
}
.mk-feedCap b {
  font-weight: 600;
}
.mk-feedNext {
  flex: none;
  height: 8em;
  margin-top: 0.9em;
}

.mk-bAds .mk-slotSerp {
  --x: 4.5;
  --y: 9.5;
  --s: 1;
}
.mk-bAds .mk-slotPhone {
  --x: 38;
  --y: 3.9;
  --s: 1.04;
}

/* ———————————————— Social: profile + one post ———————————————— */

.mk-post {
  width: 22em;
  padding-bottom: 0.9em;
  overflow: hidden;
  border-radius: 0.6em;
  white-space: normal;
}
.mk-postMedia {
  aspect-ratio: 1;
}
.mk-postBlock {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 44%;
  padding: 1.2em 1.3em 1em;
  background: var(--ac);
  color: var(--on-ac);
}
.mk-postLine {
  max-width: 11em;
  font-size: 1.5em;
  font-weight: 600;
  line-height: 1.03;
  letter-spacing: -0.026em;
  text-wrap: balance;
}
.mk-postMark {
  font-size: 0.48em;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.8;
}

.mk-ig {
  gap: 0.6em;
  padding-top: 2.5em;
}
.mk-igTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mk-igTop b {
  font-size: 0.56em;
  font-weight: 600;
}
.mk-igHead {
  display: flex;
  align-items: center;
  gap: 0.7em;
}
.mk-igAv {
  flex: none;
  display: grid;
  place-items: center;
  width: 3.1em;
  height: 3.1em;
  border-radius: 50%;
  background: var(--ac);
  color: var(--on-ac);
  font-weight: 700;
  box-shadow:
    0 0 0 0.14em var(--pg),
    0 0 0 0.26em var(--ac);
}
.mk-igBio {
  display: flex;
  flex-direction: column;
  gap: 0.15em;
  min-width: 0;
  line-height: 1.3;
}
.mk-igBio b {
  font-size: 0.54em;
  font-weight: 600;
}
.mk-igBio span {
  font-size: 0.44em;
  color: var(--tx2);
}
.mk-igBio small {
  font-size: 0.42em;
  font-weight: 500;
  color: var(--ac-tx);
}
.mk-igBtns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.3em;
}
.mk-igBtns span {
  padding: 0.65em 0;
  border-radius: 0.8em;
  background: var(--sf2);
  text-align: center;
  font-size: 0.48em;
  font-weight: 600;
}
.mk-igBtns .mk-igFollow {
  background: var(--ac);
  color: var(--on-ac);
}
.mk-igHi {
  display: flex;
  gap: 0.6em;
}
.mk-igHiItem {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25em;
  width: 2.6em;
}
.mk-igHiImg {
  width: 2.3em;
  height: 2.3em;
  border-radius: 50%;
  box-shadow:
    0 0 0 0.1em var(--pg),
    0 0 0 0.18em var(--ln);
}
.mk-igHiItem small {
  font-size: 0.36em;
  color: var(--tx2);
  white-space: nowrap;
}
.mk-igGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.1em;
  margin: 0.15em -0.9em 0;
}
.mk-igCell {
  position: relative;
  min-width: 0;
  aspect-ratio: 4 / 5;
}
.mk-igType {
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  padding: 0.8em;
  font-size: 0.42em;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.01em;
  white-space: normal;
}
.mk-igBig {
  font-size: 0.58em;
}
.mk-ig_ac {
  background: var(--ac);
  color: var(--on-ac);
}
.mk-ig_bg {
  background: var(--bg);
  color: var(--ink);
}
.mk-ig_ink {
  background: var(--soft);
  color: var(--bg);
}

.mk-bSocial .mk-slotPost {
  --x: 7;
  --y: 5.2;
  --s: 1;
}
.mk-bSocial .mk-slotMain {
  --x: 36.5;
  --y: 3.7;
  --s: 1.05;
  z-index: 2;
}

/* ———————————————— Film: player + reel ———————————————— */

.mk-player {
  position: relative;
  width: 46em;
  height: 25.875em;
  overflow: hidden;
  border-radius: 0.5em;
  background: #000;
  color: #fff;
}
.mk-lbTop {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 10.5%;
  background: #000;
}
.mk-lbBottom {
  position: absolute;
  left: 1.3em;
  bottom: 16%;
  display: flex;
  flex-direction: column;
  gap: 0.3em;
  max-width: 16em;
  font-size: 1.3em;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.02em;
  white-space: normal;
  text-shadow: 0 0.05em 0.5em rgb(0 0 0 / 0.35);
}
.mk-lbBottom small {
  font-size: 0.4em;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.85;
}
.mk-playBtn {
  position: absolute;
  left: 50%;
  top: 50%;
  display: grid;
  place-items: center;
  width: 4em;
  height: 4em;
  translate: -50% -50%;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.94);
  box-shadow: 0 0.3em 1em rgb(0 0 0 / 0.25);
}
.mk-playIcon {
  width: 1.5em;
  height: 1.5em;
  margin-left: 0.2em;
  color: #0b0d12;
}
.mk-controls {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 0.9em;
  height: 10.5%;
  padding: 0 1.2em;
  background: #000;
}
.mk-ctrlIcon {
  width: 0.85em;
  height: 0.85em;
}
.mk-track {
  position: relative;
  flex: 1;
  height: 0.22em;
  overflow: hidden;
  border-radius: 1em;
  background: rgb(255 255 255 / 0.28);
}
.mk-track i,
.mk-reelBar i {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background: var(--ac);
}
.mk-tc {
  font-size: 0.5em;
  font-variant-numeric: tabular-nums;
  opacity: 0.9;
}
.mk-hd {
  padding: 0.15em 0.4em;
  border-radius: 0.25em;
  box-shadow: inset 0 0 0 0.12em rgb(255 255 255 / 0.8);
  font-size: 0.42em;
  font-weight: 700;
}

.mk-reel {
  position: absolute;
  inset: 0;
  background: #000;
  color: #fff;
  white-space: normal;
}
.mk-reelShade {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgb(0 0 0 / 0.6) 0%, rgb(0 0 0 / 0) 45%);
}
.mk-reelSide {
  position: absolute;
  right: 0.75em;
  bottom: 6em;
  display: flex;
  flex-direction: column;
  gap: 1em;
}
.mk-reelSide .mk-icon {
  width: 1.15em;
  height: 1.15em;
}
.mk-reelInfo {
  position: absolute;
  left: 0.85em;
  right: 3em;
  bottom: 2.1em;
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}
.mk-reelWho {
  display: flex;
  align-items: center;
  gap: 0.45em;
}
.mk-reelWho b {
  font-size: 0.5em;
  font-weight: 600;
}
.mk-reelFollow {
  padding: 0.3em 0.8em;
  border-radius: 0.6em;
  box-shadow: inset 0 0 0 0.12em rgb(255 255 255 / 0.8);
  font-size: 0.42em;
  font-weight: 600;
}
.mk-reelCap {
  font-size: 0.54em;
  line-height: 1.35;
}
.mk-reelAudio {
  display: flex;
  align-items: center;
  gap: 0.4em;
  font-size: 0.42em;
  opacity: 0.9;
}
.mk-reelNote {
  width: 1.1em;
  height: 1.1em;
}
.mk-reelBar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1.2em;
  height: 0.12em;
  background: rgb(255 255 255 / 0.3);
}
.mk-reelBar i {
  background: #fff;
}

.mk-bVideo .mk-slotPlayer {
  --x: 3;
  --y: 5.5;
  --s: 1;
}
.mk-bVideo .mk-slotPhone {
  --x: 44;
  --y: 11;
  --s: 0.82;
}

/* ———————————————— Identity board ———————————————— */

.mk-bBrand {
  display: grid;
  grid-template:
    "w w p" 1fr
    "m l p" 1fr
    / 1fr 1fr 1fr;
  gap: 0.8em;
  padding: 2.2em;
}
.mk-bbTile {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border-radius: 0.3em;
}
.mk-bbWord {
  grid-area: w;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.6em 1.8em;
  background: var(--ac);
  color: var(--on-ac);
}
.mk-bbWordmark {
  font-size: calc(var(--fs, 4) * 1em);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.035em;
}
.mk-bbTag {
  max-width: 22em;
  font-size: 0.8em;
  font-weight: 500;
  opacity: 0.86;
  white-space: normal;
}
.mk-bbPhoto {
  grid-area: p;
}
.mk-bbScrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgb(0 0 0 / 0.5) 0%, rgb(0 0 0 / 0) 45%);
}
.mk-bbPhotoLogo {
  position: absolute;
  left: 1.4em;
  bottom: 1.3em;
  color: #fff;
  font-size: 1em;
}
.mk-bbMono {
  grid-area: m;
  display: grid;
  place-items: center;
  background: var(--bg);
}
.mk-bbMark {
  display: grid;
  place-items: center;
  width: 2.2em;
  height: 2.2em;
  border-radius: 0.5em;
  background: var(--ac);
  color: var(--on-ac);
  font-size: 3.1em;
  font-weight: 700;
  letter-spacing: -0.04em;
}
.mk-bbPal {
  grid-area: l;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.mk-bbPal span {
  display: flex;
  align-items: flex-end;
  padding: 0.7em 0.55em;
}
.mk-bbPal small {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.46em;
  letter-spacing: 0.02em;
  opacity: 0.85;
}

/* ———————————————— Packaging ———————————————— */

.mk-pkPanel {
  position: absolute;
  left: 50%;
  top: 4em;
  bottom: 6em;
  z-index: -2;
  width: 30em;
  translate: -50% 0;
  border-radius: 0.3em 0.3em 0 0;
  background: var(--ac);
}
.mk-root[data-stage="accent"] .mk-pkPanel {
  display: none;
}
.mk-pkRow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 6em;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.mk-pk {
  position: relative;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
}
/* contact shadow on the paper */
.mk-pk::after {
  content: "";
  position: absolute;
  left: -14%;
  right: -14%;
  bottom: -0.9em;
  z-index: -1;
  height: 1.8em;
  background: radial-gradient(closest-side, rgb(0 0 0 / 0.3), rgb(0 0 0 / 0));
}
.mk-pkHero {
  z-index: 2;
  height: 21em;
}
.mk-pkSide {
  height: 16em;
  margin-right: -1.2em;
}
.mk-pkSmall {
  height: 12em;
  margin-left: -0.8em;
  z-index: 1;
}
.mk-pkCap {
  flex: none;
  display: none;
}
.mk-pkBody {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  overflow: hidden;
  background: var(--pc);
  color: var(--pt);
}
/* soft key light from the left, falloff to the right */
.mk-pkBody::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgb(255 255 255 / 0.16) 0%, rgb(255 255 255 / 0) 30%, rgb(0 0 0 / 0) 60%, rgb(0 0 0 / 0.18) 100%);
}
.mk-pkLabel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35em;
  padding: 0 0.6em;
  text-align: center;
  white-space: normal;
}
.mk-pkHero .mk-pkLabel {
  font-size: 1.05em;
}
.mk-pkSide .mk-pkLabel {
  font-size: 0.82em;
}
.mk-pkSmall .mk-pkLabel {
  font-size: 0.66em;
}
.mk-pkMark {
  display: grid;
  place-items: center;
  width: 2.5em;
  height: 2.5em;
  border-radius: 50%;
  box-shadow: inset 0 0 0 0.1em currentColor;
  font-size: 0.6em;
  font-weight: 700;
}
.mk-pkBrand {
  font-size: 0.52em;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.mk-pkName {
  max-width: 7em;
  font-size: 1em;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.01em;
  text-wrap: balance;
}
.mk-pkUnit {
  font-size: 0.42em;
  letter-spacing: 0.04em;
  opacity: 0.75;
}

/* carton: a lighter lid edge on top */
.mk-pk_box {
  aspect-ratio: 0.76;
}
.mk-pk_box .mk-pkCap {
  display: block;
  width: 100%;
  height: 5%;
  border-radius: 0.1em 0.1em 0 0;
  background: color-mix(in oklab, var(--pc) 80%, #fff);
}
.mk-pk_box .mk-pkBody {
  border-radius: 0 0 0.12em 0.12em;
}
.mk-pk_box .mk-pkLabel {
  padding: 1.2em 0.6em;
  box-shadow:
    inset 0 0.35em 0 var(--pa),
    inset 0 -0.35em 0 var(--pa);
}

/* stand-up pouch: crimped seal, rounded gusset */
.mk-pk_pouch {
  aspect-ratio: 0.7;
}
.mk-pk_pouch .mk-pkCap {
  display: block;
  width: 100%;
  height: 8%;
  border-radius: 0.2em 0.2em 0 0;
  background:
    repeating-linear-gradient(90deg, rgb(0 0 0 / 0.14) 0 0.12em, rgb(255 255 255 / 0.06) 0.12em 0.3em),
    var(--pc);
}
.mk-pk_pouch .mk-pkBody {
  border-radius: 0 0 1.2em 1.2em / 0 0 0.7em 0.7em;
  background:
    linear-gradient(180deg, rgb(0 0 0 / 0) 64%, var(--pa) 64% 70%, rgb(0 0 0 / 0) 70%),
    var(--pc);
}

/* jar: ridged lid, label band */
.mk-pk_jar {
  aspect-ratio: 0.8;
}
.mk-pk_jar .mk-pkCap {
  display: block;
  width: 94%;
  height: 17%;
  border-radius: 0.25em 0.25em 0.08em 0.08em;
  background:
    repeating-linear-gradient(90deg, rgb(0 0 0 / 0.18) 0 0.14em, rgb(255 255 255 / 0.08) 0.14em 0.34em),
    #232326;
}
.mk-pk_jar .mk-pkBody {
  border-radius: 0.5em 0.5em 0.8em 0.8em;
}
.mk-pk_jar .mk-pkLabel,
.mk-pk_bottle .mk-pkLabel {
  align-self: stretch;
  justify-content: center;
  padding: 0.9em 0.3em;
  background: var(--pa);
  color: var(--pat);
}

/* oil bottle: black cap over a neck, rounded shoulders */
.mk-pk_bottle {
  aspect-ratio: 0.36;
}
.mk-pk_bottle .mk-pkCap {
  display: block;
  width: 42%;
  height: 22%;
  border-radius: 0.25em 0.25em 0 0;
  background: linear-gradient(180deg, #1b1b1d 0 60%, color-mix(in oklab, var(--pc) 80%, #000) 60% 100%);
}
.mk-pk_bottle .mk-pkBody {
  border-radius: 1.3em 1.3em 0.4em 0.4em / 1.6em 1.6em 0.4em 0.4em;
}
.mk-pk_bottle .mk-pkLabel {
  font-size: 0.7em;
}

/* tube, standing on its cap */
.mk-pk_tube {
  aspect-ratio: 0.32;
  flex-direction: column-reverse;
}
.mk-pk_tube .mk-pkCap {
  display: block;
  width: 64%;
  height: 13%;
  border-radius: 0.1em 0.1em 0.3em 0.3em;
  background: var(--pa);
}
.mk-pk_tube .mk-pkBody {
  border-radius: 0.1em 0.1em 0.9em 0.9em / 0.1em 0.1em 1.4em 1.4em;
  background:
    linear-gradient(180deg, rgb(0 0 0 / 0.14) 0 1.5%, rgb(0 0 0 / 0) 1.5% 4%, rgb(0 0 0 / 0.1) 4% 5%, rgb(0 0 0 / 0) 5%),
    var(--pc);
}
.mk-pk_tube .mk-pkLabel {
  font-size: 0.7em;
}

/* tub: wide lid */
.mk-pk_tub {
  aspect-ratio: 0.92;
}
.mk-pk_tub .mk-pkCap {
  display: block;
  width: 100%;
  height: 14%;
  border-radius: 0.3em 0.3em 0.12em 0.12em;
  background: var(--pa);
}
.mk-pk_tub .mk-pkBody {
  width: 95%;
  border-radius: 0.1em 0.1em 0.5em 0.5em;
}

/* perfume flacon: metal cap, thick glass */
.mk-pk_flacon {
  aspect-ratio: 0.74;
}
.mk-pk_flacon .mk-pkCap {
  display: block;
  width: 44%;
  height: 26%;
  border-radius: 0.2em 0.2em 0.06em 0.06em;
  background: linear-gradient(90deg, #a67c2e, #ecd092 38%, #b48a3a 72%, #d8b565);
}
.mk-pk_flacon .mk-pkBody {
  border-radius: 0.5em;
  background: color-mix(in oklab, var(--pc) 90%, #fff);
  box-shadow: inset 0 0 0 0.55em rgb(255 255 255 / 0.1);
}
.mk-pk_flacon .mk-pkLabel {
  width: 60%;
  padding: 0.9em 0.4em;
  background: var(--ink);
  color: var(--bg);
}

/* carrier bag: rope handles, folded top edge */
.mk-pk_bag {
  aspect-ratio: 0.8;
}
.mk-pk_bag .mk-pkCap {
  display: block;
  width: 46%;
  height: 22%;
  margin-bottom: -0.4em;
  border-radius: 3em 3em 0 0;
  box-shadow: inset 0 0 0 0.3em color-mix(in oklab, var(--pc) 65%, #000);
  clip-path: inset(0 0 0.4em 0);
}
.mk-pk_bag .mk-pkBody {
  border-radius: 0.1em;
  background:
    linear-gradient(180deg, rgb(0 0 0 / 0.12) 0 7%, rgb(0 0 0 / 0) 7%),
    var(--pc);
}

/* ———————————————— Serif brands ———————————————— */

.mk-root[data-serif] :is(.mk-h1, .mk-h2, .mk-mH, .mk-appH, .mk-sideH, .mk-splashH, .mk-logoWord, .mk-bbWordmark, .mk-pkBrand, .mk-pkName, .mk-postLine, .mk-lbBottom, .mk-crmTitle) {
  font-family: var(--serif);
  font-weight: 500;
  letter-spacing: -0.01em;
}
.mk-root[data-serif] .mk-pkBrand {
  letter-spacing: 0.12em;
}

/* ———————————————— Square frames ———————————————— */

@container (max-aspect-ratio: 119/100) {
  .mk-bWeb {
    --bw: 50;
    --bh: 46;
  }
  .mk-bWeb .mk-slotWin {
    --x: 1.6;
    --y: 4;
    --s: 0.92;
  }
  .mk-bWeb .mk-slotPhone {
    --x: 35.4;
    --y: 18.6;
    --s: 0.8;
  }

  .mk-bPhone {
    --bw: 44;
    --bh: 44;
  }
  .mk-bPhone .mk-side {
    display: none;
  }
  .mk-bPhone .mk-slotMain {
    --x: 12.25;
    --y: 1.85;
    --s: 1.3;
  }

  .mk-bPhones {
    --bw: 48;
    --bh: 44;
  }
  .mk-bPhones .mk-slotA,
  .mk-bPhones .mk-slotB,
  .mk-bPhones .mk-slotC {
    --s: 0.86;
  }
  .mk-bPhones .mk-slotA {
    --x: 3.3;
    --y: 10;
  }
  .mk-bPhones .mk-slotB {
    --x: 17.55;
    --y: 5.5;
  }
  .mk-bPhones .mk-slotC {
    --x: 31.8;
    --y: 10;
  }

  .mk-bDash {
    --bw: 50;
    --bh: 46;
  }
  .mk-bDash .mk-slotLaptop {
    --x: 1.2;
    --y: 5;
    --s: 0.82;
  }
  .mk-bDash .mk-slotPhone {
    --x: 37;
    --y: 20;
    --s: 0.7;
  }

  .mk-bAds {
    --bw: 48;
    --bh: 46;
  }
  .mk-bAds .mk-slotPhone {
    --x: 5;
    --y: 3;
    --s: 1.1;
    z-index: 1;
  }
  .mk-bAds .mk-slotSerp {
    --x: 16.5;
    --y: 22;
    --s: 0.95;
    z-index: 2;
  }

  .mk-bSocial {
    --bw: 48;
    --bh: 46;
  }
  .mk-bSocial .mk-slotPost {
    --x: 3.5;
    --y: 11;
    --s: 0.8;
  }
  .mk-bSocial .mk-slotMain {
    --x: 24;
    --y: 4.4;
    --s: 1.2;
  }

  .mk-bVideo {
    --bw: 50;
    --bh: 46;
  }
  .mk-bVideo .mk-slotPlayer {
    --x: 1.5;
    --y: 4;
    --s: 0.95;
  }
  .mk-bVideo .mk-slotPhone {
    --x: 35;
    --y: 18.5;
    --s: 0.8;
  }

  .mk-bBrand {
    --bw: 44;
    --bh: 44;
    grid-template:
      "w w" 1fr
      "m p" 1fr
      "l p" 1fr
      / 1fr 1fr;
  }
  .mk-bBrand .mk-bbWordmark {
    font-size: calc(var(--fs, 4) * 0.95em);
  }

  .mk-bPack {
    --bw: 46;
    --bh: 46;
  }
  .mk-bPack .mk-pkRow,
  .mk-bPack .mk-pkPanel {
    bottom: 8em;
  }
  .mk-bPack .mk-pkPanel {
    top: 6em;
    width: 26em;
  }
  .mk-bPack .mk-pkHero {
    height: 21em;
  }
  .mk-bPack .mk-pkSide {
    height: 16em;
  }
  .mk-bPack .mk-pkSmall {
    height: 12em;
  }
}

/* ———————————————— Tall frames ———————————————— */

@container (max-aspect-ratio: 84/100) {
  .mk-bWeb {
    --bw: 40;
    --bh: 52;
  }
  .mk-bWeb .mk-slotWin {
    --x: 3;
    --y: 5;
    --s: 0.92;
  }
  .mk-bWeb .mk-slotPhone {
    --x: 12.5;
    --y: 18;
    --s: 1;
  }

  .mk-bPhone {
    --bw: 36;
    --bh: 48;
  }
  .mk-bPhone .mk-slotMain {
    --x: 7.5;
    --y: 2.3;
    --s: 1.4;
  }

  .mk-bPhones {
    --bw: 36;
    --bh: 48;
  }
  .mk-bPhones .mk-slotA {
    display: none;
  }
  .mk-bPhones .mk-slotB,
  .mk-bPhones .mk-slotC {
    --s: 1;
  }
  .mk-bPhones .mk-slotB {
    --x: 2.5;
    --y: 5;
  }
  .mk-bPhones .mk-slotC {
    --x: 18.5;
    --y: 12;
  }

  .mk-bDash {
    --bw: 40;
    --bh: 52;
  }
  .mk-bDash .mk-slotLaptop {
    --x: 2;
    --y: 4;
    --s: 0.9;
  }
  .mk-bDash .mk-slotPhone {
    --x: 13.25;
    --y: 21;
    --s: 0.9;
  }

  .mk-bAds {
    --bw: 36;
    --bh: 48;
  }
  .mk-bAds .mk-slotPhone {
    --x: 9.75;
    --y: 2.5;
    --s: 1.1;
  }
  .mk-bAds .mk-slotSerp {
    --x: 3.75;
    --y: 29;
    --s: 0.95;
  }

  .mk-bSocial {
    --bw: 36;
    --bh: 48;
  }
  .mk-bSocial .mk-slotPost {
    display: none;
  }
  .mk-bSocial .mk-slotMain {
    --x: 7.5;
    --y: 2.3;
    --s: 1.4;
  }

  .mk-bVideo {
    --bw: 36;
    --bh: 48;
  }
  .mk-bVideo .mk-slotPlayer {
    display: none;
  }
  .mk-bVideo .mk-slotPhone {
    --x: 7.5;
    --y: 2.3;
    --s: 1.4;
  }

  .mk-bBrand {
    --bw: 36;
    --bh: 48;
    grid-template:
      "w w" 1.05fr
      "p p" 1.5fr
      "m l" 1fr
      / 1fr 1fr;
    gap: 0.7em;
    padding: 1.8em;
  }
  .mk-bBrand .mk-bbWordmark {
    font-size: calc(var(--fs, 4) * 0.82em);
  }
  .mk-bBrand .mk-bbMark {
    font-size: 2.4em;
  }

  .mk-bPack {
    --bw: 36;
    --bh: 48;
  }
  .mk-bPack .mk-pkSmall {
    display: none;
  }
  .mk-bPack .mk-pkRow,
  .mk-bPack .mk-pkPanel {
    bottom: 9em;
  }
  .mk-bPack .mk-pkPanel {
    top: 7em;
    width: 24em;
  }
  .mk-bPack .mk-pkHero {
    height: 24em;
  }
  .mk-bPack .mk-pkSide {
    height: 18em;
  }
}
`;
