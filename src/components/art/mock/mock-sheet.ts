/**
 * The mockups' stylesheet, minified, and cut down to what a page draws
 * (server-only; used by MockStyles.tsx).
 *
 * mock-css.ts holds the source: ~40 KB of rules for ten variants, square
 * and tall frames. A project page draws one to five mockups, so
 * `sheetFor(classes)` keeps only the rules whose selectors can match the
 * mk- classes those mockups render (every class outside :is/:where/:not/
 * :has present), in source order, inside their @container/@media blocks.
 * A rule that cannot match any element on the page cannot style it, and the
 * kept rules keep their order, so the cascade is unchanged.
 */
import { MOCK_CSS } from "./mock-css";

// Comments and runs of whitespace out; spaces around ; { } , go (never around
// ":" — ".a :hover" is a descendant selector — or the operators inside calc()).
export const MOCK_SHEET = MOCK_CSS.replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .replace(/\s*([;{},])\s*/g, "$1")
  .trim();

/** A style rule, a grouping at-rule (@container, @media, @supports, @layer) or a verbatim block */
type Node =
  | { kind: "rule"; text: string; need: string[][] }
  | { kind: "group"; prelude: string; children: Node[] }
  | { kind: "raw"; text: string };

/** Index of the "}" closing the block whose "{" is at `open` (quote-aware) */
function closeOf(css: string, open: number) {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    const ch = css[i];
    if (ch === '"' || ch === "'") {
      i = css.indexOf(ch, i + 1);
      if (i < 0) break;
    } else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return i;
  }
  throw new Error("mock-sheet: unbalanced braces");
}

/** Split on commas outside ( ) and [ ] */
function splitTop(list: string) {
  const out: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < list.length; i++) {
    const ch = list[i];
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth--;
    else if (ch === "," && depth === 0) {
      out.push(list.slice(from, i));
      from = i + 1;
    }
  }
  out.push(list.slice(from));
  return out;
}

/** The mk- classes a selector needs: all of them, except inside :is/:where/:not/:has (kept conservatively) */
function required(selector: string) {
  let s = selector;
  for (let at = s.search(/:(is|where|not|has)\(/); at >= 0; at = s.search(/:(is|where|not|has)\(/)) {
    const open = s.indexOf("(", at);
    let depth = 0;
    let end = open;
    for (; end < s.length; end++) {
      if (s[end] === "(") depth++;
      else if (s[end] === ")" && --depth === 0) break;
    }
    s = s.slice(0, at) + s.slice(end + 1);
  }
  return [...s.matchAll(/\.(mk-[\w-]+)/g)].map((m) => m[1]);
}

const GROUPS = /^@(container|media|supports|layer)\b/;

function parse(css: string): Node[] {
  const nodes: Node[] = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    const prelude = css.slice(i, open).trim();
    const close = closeOf(css, open);
    const body = css.slice(open + 1, close);
    if (prelude.startsWith("@")) {
      nodes.push(
        GROUPS.test(prelude)
          ? { kind: "group", prelude, children: parse(body) }
          : { kind: "raw", text: `${prelude}{${body}}` },
      );
    } else {
      nodes.push({ kind: "rule", text: `${prelude}{${body}}`, need: splitTop(prelude).map(required) });
    }
    i = close + 1;
  }
  return nodes;
}

let tree: Node[] | null = null;

function emit(nodes: Node[], used: ReadonlySet<string>): string {
  let out = "";
  for (const n of nodes) {
    if (n.kind === "raw") out += n.text;
    else if (n.kind === "rule") {
      if (n.need.some((cls) => cls.every((c) => used.has(c)))) out += n.text;
    } else {
      const inner = emit(n.children, used);
      if (inner) out += `${n.prelude}{${inner}}`;
    }
  }
  return out;
}

/** The rules that can match elements carrying only `used` mk- classes, in source order */
export function sheetFor(used: ReadonlySet<string>) {
  tree ??= parse(MOCK_SHEET);
  return emit(tree, used);
}

/** FNV-1a (32-bit), base 36: names a sheet by its content (React dedupes hoisted styles by href) */
export function sheetId(text: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}
