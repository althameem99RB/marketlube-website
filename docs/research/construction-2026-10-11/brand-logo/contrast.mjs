// Measures every colour pair in Lintora's brand file (docs/research/construction-2026-10-11/brand.md §4), WCAG 2.
// From the repo root: node docs/research/construction-2026-10-11/brand-logo/contrast.mjs
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => lin(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const C = {
  ink: "#15181E", ink2: "#4B5260", ink3: "#5B6270", paper: "#F6F5F2", card: "#FFFFFF", line: "#E7E4DE",
  blueprint: "#2457D6", amber: "#FFB81C", night: "#0E1726", rail: "#AEB8C8", railMuted: "#8D99AE", edge: "#34435F",
  white: "#FFFFFF",
};
const tints = { amber: "#FFF3D6", blue: "#E6EEFC", green: "#E3F4EA", red: "#FDE8E6", slate: "#EEF0F3", orange: "#FFEADB" };
const chips = [["amber", "#7A4B00", "#FFF3D6"], ["blue", "#1B4FB8", "#E6EEFC"], ["green", "#17683B", "#E3F4EA"], ["red", "#A32A20", "#FDE8E6"], ["slate", "#4B5260", "#EEF0F3"], ["orange", "#9A4A00", "#FFEADB"]];
const charts = ["#2457D6", "#8C6200", "#1A7A43", "#C9372C", "#6B4FBB", "#0E7C86"];
const r2 = (a, b) => ratio(a, b).toFixed(2);
const row = (label, a, b) => console.log(`${label.padEnd(34)} ${a} on ${b}  ${r2(a, b)}`);

console.log("# text on the grounds");
for (const t of ["ink", "ink2", "ink3"]) for (const g of ["paper", "card"]) row(`${t} on ${g}`, C[t], C[g]);
row("line on card (hairline, not text)", C.line, C.card);
row("line on paper", C.line, C.paper);
console.log("# blueprint and amber");
row("white on blueprint", C.white, C.blueprint);
row("ink on blueprint (not used)", C.ink, C.blueprint);
row("ink on amber", C.ink, C.amber);
row("white on amber (never)", C.white, C.amber);
row("amber on paper (never text)", C.amber, C.paper);
row("amber on card (never text)", C.amber, C.card);
row("blueprint on paper (links)", C.blueprint, C.paper);
row("blueprint on card", C.blueprint, C.card);
console.log("# night");
row("white on night", C.white, C.night);
row("rail text on night", C.rail, C.night);
row("rail muted on night", C.railMuted, C.night);
row("amber on night", C.amber, C.night);
row("ink on amber (rail lit item)", C.ink, C.amber);
console.log("# the mark");
row("amber beam on night tile", C.amber, C.night);
row("white posts on night tile", C.white, C.night);
row("edge hairline on night", C.edge, C.night);
row("night tile on paper", C.night, C.paper);
row("night tile on white", C.night, C.white);
row("night tile on amber", C.night, C.amber);
row("night tile on blueprint", C.night, C.blueprint);
console.log("# text on the tints");
for (const [k, t] of Object.entries(tints)) for (const s of ["ink", "ink2", "ink3"]) row(`${s} on ${k} tint`, C[s], t);
console.log("# chips (text on tint)");
for (const [k, a, b] of chips) row(`${k} chip`, a, b);
console.log("# chart colours");
for (const c of charts) console.log(`${c}  on white ${r2(c, C.card)}  on paper ${r2(c, C.paper)}  white text on it ${r2(C.white, c)}`);
