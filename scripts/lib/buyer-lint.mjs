/**
 * The SEO lint's checks for buyer pages under an industry and their family
 * (push 23, spec §4.7; scripts/seo-lint.mjs runs them on the build, and
 * scripts/segments.test.mjs proves each one fails when it should). Pure
 * functions over HTML and markdown strings: no file reads, no build.
 *
 * - h2-family: no two pages or posts in an industry's family share more
 *   than two H2s once buyer nouns are stripped (two H2s match at a Jaccard
 *   similarity of 0.6 or more of their token sets; each H2 counted once, on
 *   the side with fewer matches). The normaliser is the spec's own code.
 * - overlap: 8-word sequences of the visible main text (lower-cased;
 *   template strings, nav, breadcrumb and footer excluded) shared by two
 *   pages, as a share of the smaller page's sequences; over 20% fails.
 * - island: a buyer page and its hub link each other from their <main>,
 *   outside the breadcrumb.
 */

/* ———————————————— HTML ———————————————— */

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–" };
export function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;

/** `html` without the elements whose opening tag `marked` accepts, their content included (nesting counted) */
export function dropElements(html, marked) {
  let out = "";
  let last = 0;
  let skip = null; // { name, depth }
  for (const m of html.matchAll(TAG)) {
    const [tag, close, rawName, selfClose] = m;
    const name = rawName.toLowerCase();
    if (skip) {
      if (name === skip.name && !VOID.has(name) && !selfClose) {
        skip.depth += close ? -1 : 1;
        if (skip.depth === 0) {
          last = m.index + tag.length;
          skip = null;
        }
      }
      continue;
    }
    if (close || !marked(tag)) continue;
    out += html.slice(last, m.index);
    last = m.index + tag.length;
    if (!VOID.has(name) && !selfClose) skip = { name, depth: 1 };
  }
  return skip ? out : out + html.slice(last);
}

const isTemplate = (tag) => /\sdata-lint-template(?:=|\s|>|\/)/i.test(tag);
const isBreadcrumb = (tag) => /^<nav\b/i.test(tag) && /\saria-label="Breadcrumb"/i.test(tag);

/** The page's <main>, without scripts, styles, comments and the breadcrumb */
export function mainOf(html) {
  const main = /<main\b[^>]*>([\s\S]*)<\/main>/i.exec(html)?.[1] ?? "";
  return dropElements(
    main
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, ""),
    isBreadcrumb,
  );
}

const textOf = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** Visible main text: <main> without the breadcrumb and any element marked data-lint-template */
export function visibleMainText(html) {
  return textOf(dropElements(mainOf(html), isTemplate));
}

/** The element that opens at `start` in `html`, its closing tag included (nesting counted) */
export function elementAt(html, start) {
  let name;
  let depth = 0;
  for (const m of html.slice(start).matchAll(TAG)) {
    const [tag, close, rawName, selfClose] = m;
    const n = rawName.toLowerCase();
    if (name === undefined) {
      name = n;
      if (close) return "";
      if (VOID.has(n) || selfClose) return tag;
      depth = 1;
      continue;
    }
    if (n !== name || VOID.has(n) || selfClose) continue;
    depth += close ? -1 : 1;
    if (depth === 0) return html.slice(start, start + m.index + tag.length);
  }
  return html.slice(start);
}

/** The visible text of the first element in <main> whose opening tag carries `attr` (e.g. data-lint-buyer-sections) */
export function markedText(html, attr) {
  const main = mainOf(html);
  const at = main.search(new RegExp(`<[a-zA-Z][^>]*\\s${attr}(?:=|\\s|>)`));
  if (at < 0) return undefined;
  return textOf(dropElements(elementAt(main, at), isTemplate));
}

/** Every link in <main> outside the breadcrumb, as a path (our own) or as written (others), without #hash or ?query */
export function mainLinks(html, site = "https://marketlube.in") {
  const out = new Set();
  for (const m of mainOf(html).matchAll(/<a\s[^>]*?\bhref="([^"]*)"/gi)) {
    let href = decode(m[1]).split("#")[0].split("?")[0];
    if (href.startsWith(site)) href = href.slice(site.length) || "/";
    if (href.length > 1) href = href.replace(/\/$/, "");
    if (href) out.add(href);
  }
  return out;
}

/** The content H2s in <main>: every <h2> but those marked data-lint-h2="skip" */
export function htmlH2s(html) {
  const out = [];
  for (const m of mainOf(html).matchAll(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi)) {
    if (/\sdata-lint-h2="skip"/i.test(m[1])) continue;
    const t = textOf(m[2]);
    if (t) out.push(t);
  }
  return out;
}

/* ———————————————— markdown ———————————————— */

/** A post body's "## " headings, outside code fences, without inline markup */
export function markdownH2s(body) {
  const out = [];
  let fence = false;
  for (const line of body.split("\n")) {
    if (line.trim().startsWith("```")) fence = !fence;
    if (fence) continue;
    const m = /^##\s+(.+?)\s*#*$/.exec(line);
    if (m) out.push(m[1].replace(/\*\*|__|`|\[(.*?)\]\(.*?\)/g, "$1").trim());
  }
  return out;
}

/** A post body as plain text: no code fences, images or link targets (the anchor words stay) */
export function markdownText(body) {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[`*_>#|[\]]/g, " ");
}

/* ———————————————— h2-family ———————————————— */

// the spec's normaliser (§4.7 item 4), as prototyped in edu-build/checks/h2family.mjs
export const H2_BUYER = /\b(study abroad|overseas education|educational institutions?|education(?:al)?|institutions?|institutes?|consultanc(?:y|ies)|consultants?|pre-?schools?|play ?schools?|schools?|colleges?|universit(?:y|ies)|higher education|higher ed|coaching(?: centres?| institutes?| classes)?|tuition(?: centres?)?|training institutes?|academ(?:y|ies)|edtech|nursing|paramedical|kerala|admissions?|students?|learners?|parents?|famil(?:y|ies)|programmes?|courses?|batch(?:es)?)\b/g;
export const H2_STOP = new Set(
  "a an the and or of for to in on at by with your you do does did is are be can should what which how why when where who whom whose it its this that these those than from into before after not no our we us their they them i my me as so if then each every one more most much many just about over under there here".split(
    " ",
  ),
);
export const H2_TEMPLATE = /^(faq|frequently asked questions|changelog|sources|what to do next)$/i;
const stem = (t) =>
  t.length > 4 && t.endsWith("ies")
    ? t.slice(0, -3) + "y"
    : t.length > 4 && /[sxz]es$/.test(t)
      ? t.slice(0, -2)
      : t.length > 3 && t.endsWith("s") && !t.endsWith("ss")
        ? t.slice(0, -1)
        : t;
export const h2Tokens = (h) =>
  new Set(
    h
      .toLowerCase()
      .replace(/’/g, "'")
      .replace(/'s\b/g, "")
      .replace(H2_BUYER, " ")
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter((t) => t && !H2_STOP.has(t))
      .map(stem),
  );
const jaccard = (a, b) => {
  const inter = [...a].filter((x) => b.has(x)).length;
  const union = new Set([...a, ...b]).size;
  return union ? inter / union : 0;
};
export const H2_MATCH = 0.6;
export const H2_LIMIT = 2;

/** How many H2s two pages share (each counted once, on the side with fewer matches), with the matching pairs */
export function sharedH2s(a, b) {
  const ta = a.map(h2Tokens);
  const tb = b.map(h2Tokens);
  const ma = new Set();
  const mb = new Set();
  const pairs = [];
  ta.forEach((x, i) =>
    tb.forEach((y, j) => {
      const s = jaccard(x, y);
      if (s >= H2_MATCH) {
        ma.add(i);
        mb.add(j);
        pairs.push([a[i], b[j], Number(s.toFixed(2))]);
      }
    }),
  );
  return { shared: Math.min(ma.size, mb.size), pairs };
}

/**
 * Every pair of members ({ name, h2s }; template H2s such as "FAQ" left out)
 * sharing at least one H2: `fails` share more than H2_LIMIT, `notes` exactly
 * H2_LIMIT; `worst` is the most any pair shares.
 */
export function h2Family(members) {
  const fam = members.map((m) => ({ name: m.name, h2s: m.h2s.filter((h) => !H2_TEMPLATE.test(h.trim())) }));
  const fails = [];
  const notes = [];
  let worst = 0;
  for (let i = 0; i < fam.length; i++)
    for (let j = i + 1; j < fam.length; j++) {
      const r = sharedH2s(fam[i].h2s, fam[j].h2s);
      worst = Math.max(worst, r.shared);
      const row = { a: fam[i].name, b: fam[j].name, ...r };
      if (r.shared > H2_LIMIT) fails.push(row);
      else if (r.shared === H2_LIMIT) notes.push(row);
    }
  return { worst, fails, notes };
}

/* ———————————————— overlap ———————————————— */

export const OVERLAP_N = 8;
export const OVERLAP_MAX = 0.2;

/** Lower-cased words, the prototype's tokens (edu-build/checks/overlap.py): letters, digits, ₹ ' . , % + -, trimmed of . and , */
export function words(text) {
  return (text.toLowerCase().replace(/[’‘]/g, "'").match(/[a-z0-9₹'.,%+-]+/g) ?? [])
    .map((w) => w.replace(/^[.,]+|[.,]+$/g, ""))
    .filter(Boolean);
}

/** The text's distinct n-word sequences */
export function shingles(text, n = OVERLAP_N) {
  const w = words(text);
  const out = new Set();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
  return out;
}

/** Sequences two texts share, as a share of the smaller one's ({ shared, of, share, sample }) */
export function overlap(a, b, n = OVERLAP_N) {
  const A = shingles(a, n);
  const B = shingles(b, n);
  const shared = [...A].filter((g) => B.has(g));
  const of = Math.min(A.size, B.size);
  return { shared: shared.length, of, share: of ? shared.length / of : 0, sample: shared.slice(0, 3) };
}

/* ———————————————— island ———————————————— */

/**
 * What a buyer page and its hub fail to link (empty when both links hold):
 * the hub's <main> must link the buyer page, and the buyer page's <main>
 * must link the hub (a #section of it counts), both outside the breadcrumb.
 */
export function islandGaps(buyerPath, buyerHtml, hubPath, hubHtml) {
  const gaps = [];
  if (!hubHtml) gaps.push(`${hubPath} is not prerendered`);
  else if (!mainLinks(hubHtml).has(buyerPath)) gaps.push(`${hubPath} doesn't link ${buyerPath} from its main content (outside the breadcrumb)`);
  if (!mainLinks(buyerHtml).has(hubPath)) gaps.push(`${buyerPath} doesn't link ${hubPath} from its main content (outside the breadcrumb)`);
  return gaps;
}
