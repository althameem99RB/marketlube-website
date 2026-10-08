#!/usr/bin/env node
/**
 * IndexNow submitter for marketlube.in (Phase B N4; docs/launch/indexnow.md).
 * IndexNow tells Bing (and the engines that share it: Yandex, Seznam, Naver…)
 * that URLs changed. It does nothing for Google. Bing's index also feeds Copilot
 * and ChatGPT search (PRACTICES §8).
 *
 * DRY RUN BY DEFAULT: it prints what it would send and sends nothing. Add --live.
 *
 *   node scripts/agent-tools/indexnow-submit.mjs --all                 (T-0: every URL in the sitemaps)
 *   node scripts/agent-tools/indexnow-submit.mjs --since 2026-10-15    (sitemap URLs with lastmod on/after a date)
 *   node scripts/agent-tools/indexnow-submit.mjs --urls changed.txt    (one URL or path per line; "-" reads stdin;
 *                                                                       repeat --urls for more files, never cat them together)
 *   node scripts/agent-tools/indexnow-submit.mjs /case-studies/bosq https://marketlube.in/work
 *   ... add --live to submit.
 *
 * Options
 *   --host <name>     the site host (default marketlube.in). Every URL must be on it.
 *   --key <key>       the IndexNow key. Default: $INDEXNOW_KEY, else the key file found
 *                     in public/ (a <key>.txt whose content is <key>).
 *   --from <origin>   read the sitemaps from another origin, for testing the parser
 *                     (e.g. https://marketlube-redesign.vercel.app). The guards still
 *                     check https://<host>/.
 *   --endpoint <url>  default https://api.indexnow.org/indexnow
 *
 * Guards (a live run refuses unless all pass; a dry run reports them):
 *   1. https://<host>/ answers 200 with no X-Robots-Tag and no robots noindex meta,
 *      i.e. the live site is really live (never announce the noindexed review copy).
 *   2. https://<host>/<key>.txt answers 200 and its body is exactly the key.
 *   3. Every URL, from the sitemaps, a list file or the command line, is checked
 *      before anything is sent (checkUrl): one absolute https://<host>/… URL (a
 *      path such as /blog/x gets https://<host> in front), no whitespace or control
 *      character, no second "http://" or "https://" inside it, no port, login or
 *      #fragment. Duplicates go. An invalid URL is printed with the reason and
 *      skipped; the rest are still sent, and the closing line counts the skipped.
 *      Why: the 7 Oct 2026 14:58 IST run sent
 *      "https://marketlube.in/blog/whatsapp-ai-chatbot-businesshttps://marketlube.in/blog".
 *      Its list file was built in the shell from a slug file whose last line had no
 *      line break (written with "\n".join), so sed's last output line ran straight
 *      into the next printf; this script split the file correctly but only checked
 *      that each line started with https://marketlube.in/. Neither the post nor
 *      /blog was announced.
 * Sitemaps: a URL in more than one sitemap keeps the first real lastmod found; a
 * later entry without one (the video sitemap dates no page) never erases it (K15),
 * so --since still picks the case studies with films (/case-studies/bosq). /ai-videos
 * and /services/saas-explainer-videos carry no lastmod in any sitemap, so --since
 * never picks them: send them by name (--urls) whenever they change.
 * Exit codes: 0 ok (or dry run), 1 refused by a guard, 2 bad arguments, 3 the API said no.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const BATCH = 1000; // the protocol allows 10,000 per request; our site has ~120 URLs
const TIMEOUT = 20000;

function parseArgs(argv) {
  const o = { host: "marketlube.in", live: false, all: false, since: "", urlsFiles: [], key: process.env.INDEXNOW_KEY || "", from: "", endpoint: "https://api.indexnow.org/indexnow", urls: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) die(2, `missing value after ${a}`);
      return v;
    };
    if (a === "--live") o.live = true;
    else if (a === "--all") o.all = true;
    else if (a === "--since") o.since = next();
    else if (a === "--urls") o.urlsFiles.push(next());
    else if (a === "--host") o.host = next();
    else if (a === "--key") o.key = next();
    else if (a === "--from") o.from = next().replace(/\/+$/, "");
    else if (a === "--endpoint") o.endpoint = next();
    else if (a === "-h" || a === "--help") {
      console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0]);
      process.exit(0);
    } else if (a.startsWith("--")) die(2, `unknown option ${a}`);
    else o.urls.push(a);
  }
  if (o.since && !/^\d{4}-\d{2}-\d{2}$/.test(o.since)) die(2, "--since wants YYYY-MM-DD");
  if (!o.all && !o.since && !o.urlsFiles.length && o.urls.length === 0) die(2, "say what to submit: --all, --since <date>, --urls <file> or URLs");
  return o;
}

function die(code, msg) {
  console.error(`indexnow: ${msg}`);
  process.exit(code);
}

/* ———————————————— URL checks (pure: exported for scripts/indexnow.test.mjs) ———————————————— */

/**
 * One candidate URL (a sitemap <loc>, a list line or an argument) → { url } with
 * the URL to send (normalised by the URL parser: "https://marketlube.in" becomes
 * "https://marketlube.in/"), or { reason } saying why it can't be sent.
 */
export function checkUrl(raw, host = "marketlube.in") {
  const site = `https://${host}`;
  if (typeof raw !== "string" || raw === "") return { reason: "empty" };
  // eslint-disable-next-line no-control-regex
  if (/[\s\u0000-\u001f\u007f]/.test(raw)) return { reason: "contains whitespace or a control character (two URLs on one line?)" };
  // a site path gets the site in front; "//host/…" is not a path
  const candidate = raw.startsWith("/") && !raw.startsWith("//") ? `${site}${raw}` : raw;
  if ((candidate.match(/https?:/gi) || []).length > 1) return { reason: "a second http(s):// inside it: two URLs run together (a list line missing its line break?)" };
  let u;
  try {
    u = new URL(candidate);
  } catch {
    return { reason: "not an absolute URL or a /path" };
  }
  if (u.protocol !== "https:") return { reason: `not https (${u.protocol.replace(/:$/, "")})` };
  // written out in full: the parser would also take "https:marketlube.in/x" or backslashes for slashes
  if (!/^https:\/\/[^/\\]/i.test(candidate) || candidate.includes("\\")) return { reason: "not written as https://host/path" };
  if (u.hostname !== host) return { reason: `not on ${site} (host ${u.hostname})` };
  if (u.port || u.username || u.password) return { reason: "carries a port or a login" };
  if (u.hash || candidate.includes("#")) return { reason: "carries a #fragment (submit the page itself)" };
  return { url: u.href };
}

/**
 * Every candidate checked (checkUrl) and deduplicated, in first-seen order:
 * { urls, invalid: [{ value, reason }], duplicates }.
 */
export function prepareUrls(candidates, host = "marketlube.in") {
  const urls = [];
  const invalid = [];
  const seen = new Set();
  let duplicates = 0;
  for (const value of candidates) {
    const r = checkUrl(value, host);
    if (r.reason) invalid.push({ value, reason: r.reason });
    else if (seen.has(r.url)) duplicates++;
    else {
      seen.add(r.url);
      urls.push(r.url);
    }
  }
  return { urls, invalid, duplicates };
}

/** A --urls file's lines: trimmed (a byte-order mark too), blank lines and "#" comments dropped. Each line is one candidate */
export function listFromText(text) {
  return text
    .split(/\r\n|\r|\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decodeXml = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, e) => {
    if (e[0] !== "#") return ENTITIES[e.toLowerCase()] ?? m;
    const cp = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1));
    return cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : m;
  });

/**
 * One sitemap document → { isIndex, entries: [{ loc, lastmod }] }: the <loc> of
 * each <url> or <sitemap> block, its XML entities decoded and kept whole (a bad
 * <loc> reaches checkUrl and is reported, never dropped in silence), and its
 * <lastmod> or "". A video sitemap's <video:content_loc> and friends are not <loc>.
 */
export function parseSitemap(xml) {
  const isIndex = /<sitemapindex[\s>]/i.test(xml);
  const entries = [];
  for (const block of xml.match(/<(url|sitemap)>[\s\S]*?<\/\1>/gi) || []) {
    const loc = decodeXml(((block.match(/<loc>([^<]*)<\/loc>/i) || [])[1] ?? "").trim());
    if (!loc) continue;
    const lastmod = ((block.match(/<lastmod>([^<]*)<\/lastmod>/i) || [])[1] ?? "").trim();
    entries.push({ loc, lastmod });
  }
  return { isIndex, entries };
}

/**
 * Records one sitemap entry. A URL listed by more than one sitemap keeps the
 * first real lastmod found; a later entry without one (the video sitemap dates
 * no page) never erases it (K15).
 */
export function addEntry(map, loc, lastmod) {
  if (!map.has(loc) || (!map.get(loc) && lastmod)) map.set(loc, lastmod || "");
}

/**
 * Every <loc> in a sitemap index and its children, with <lastmod> where given.
 * `fetchXml(url)` answers a sitemap's body (the network by default; the test
 * passes its own). Child sitemaps are read from `origin` (--from).
 */
export async function sitemapUrls(origin, fetchXml = fetchSitemap) {
  const seen = new Map();
  const queue = [`${origin}/sitemap.xml`];
  const done = new Set();
  while (queue.length) {
    const sm = queue.shift();
    if (done.has(sm)) continue;
    done.add(sm);
    const { isIndex, entries } = parseSitemap(await fetchXml(sm));
    for (const { loc, lastmod } of entries) {
      if (isIndex) queue.push(loc.replace(/^https?:\/\/[^/]+/, origin));
      else addEntry(seen, loc, lastmod);
    }
  }
  return seen;
}

/* ———————————————— network ———————————————— */

/** The key file in public/: <key>.txt whose content is the key (8–128 of a-z A-Z 0-9 -) */
function findKey() {
  const dir = path.join(ROOT, "public");
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const m = f.match(/^([A-Za-z0-9-]{8,128})\.txt$/);
    if (!m) continue;
    const body = fs.readFileSync(path.join(dir, f), "utf8").trim();
    if (body === m[1]) return m[1];
  }
  return "";
}

async function get(url, method = "GET") {
  const res = await fetch(url, { method, redirect: "manual", signal: AbortSignal.timeout(TIMEOUT), headers: { "User-Agent": "marketlube-indexnow/1.0" } });
  const body = method === "GET" ? await res.text() : "";
  return { status: res.status, headers: res.headers, body };
}

async function fetchSitemap(url) {
  const r = await get(url);
  const type = r.headers.get("content-type") || "";
  if (r.status !== 200 || !/xml/.test(type)) throw new Error(`${url} answered ${r.status} ${type || "(no type)"}: not a sitemap`);
  return r.body;
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const key = o.key || findKey();
  const site = `https://${o.host}`;
  const mode = o.live ? "LIVE" : "DRY RUN (add --live to submit)";
  console.log(`indexnow: ${mode} · host ${o.host} · key ${key ? key.slice(0, 6) + "…" : "(none)"}`);

  // Guards
  const problems = [];
  try {
    const home = await get(`${site}/`);
    const xrt = home.headers.get("x-robots-tag");
    if (home.status !== 200) problems.push(`${site}/ answered ${home.status} (expected 200; a redirect means the host isn't the canonical one yet)`);
    if (xrt) problems.push(`${site}/ sends X-Robots-Tag: ${xrt} (the site is not live for search yet)`);
    if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(home.body)) problems.push(`${site}/ carries a robots noindex meta`);
  } catch (e) {
    problems.push(`${site}/ could not be fetched: ${e.message}`);
  }
  if (!key) problems.push("no key: set INDEXNOW_KEY, pass --key, or add public/<key>.txt (docs/launch/indexnow.md)");
  else {
    try {
      const kf = await get(`${site}/${key}.txt`);
      if (kf.status !== 200 || kf.body.trim() !== key) problems.push(`${site}/${key}.txt answered ${kf.status}${kf.status === 200 ? " but its body is not the key" : ""}: the key file is not live`);
    } catch (e) {
      problems.push(`key file could not be fetched: ${e.message}`);
    }
  }

  if (problems.length) {
    console.log(`guards: ${problems.length} problem(s)`);
    for (const p of problems) console.log(`  ✗ ${p}`);
    if (o.live) die(1, "refused: fix the guards first (CUTOVER-RUNBOOK §6.1 must pass before this runs)");
  } else console.log("guards: all pass");

  // URLs: every source goes through the same checks
  const candidates = [];
  if (o.all || o.since) {
    const origin = o.from || site;
    let map;
    try {
      map = await sitemapUrls(origin);
    } catch (e) {
      die(1, `sitemaps: ${e.message}`);
    }
    let picked = 0;
    for (const [loc, lastmod] of map) {
      if (o.since && !(lastmod && lastmod.slice(0, 10) >= o.since)) continue;
      candidates.push(loc);
      picked++;
    }
    console.log(`sitemaps at ${origin}: ${map.size} URLs, ${picked} selected${o.since ? ` (lastmod on or after ${o.since}; URLs without lastmod are skipped, list them with --urls)` : ""}`);
  }
  for (const file of o.urlsFiles) candidates.push(...listFromText(file === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(file, "utf8")));
  candidates.push(...o.urls);

  const { urls, invalid, duplicates } = prepareUrls(candidates, o.host);
  if (invalid.length) {
    console.log(`skipped ${invalid.length} invalid URL(s), not sent:`);
    for (const { value, reason } of invalid.slice(0, 50)) console.log(`  ✗ ${JSON.stringify(value)}: ${reason}`);
    if (invalid.length > 50) console.log("  …");
  }
  if (duplicates) console.log(`dropped ${duplicates} duplicate(s)`);
  console.log(`to submit: ${urls.length} URL(s)`);
  for (const u of urls.slice(0, 15)) console.log(`  ${u}`);
  if (urls.length > 15) console.log(`  … and ${urls.length - 15} more`);
  const skippedNote = invalid.length ? `, ${invalid.length} invalid skipped (listed above)` : "";

  if (problems.length) return console.log(`dry run only: a live run would refuse (see the guards above)${skippedNote}.`);
  if (!o.live) return console.log(`dry run: nothing sent${skippedNote}.`);
  if (!urls.length) return console.log(`nothing to send${skippedNote}.`);

  let failed = 0;
  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH);
    const res = await fetch(o.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: o.host, key, keyLocation: `${site}/${key}.txt`, urlList }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const meaning = { 200: "OK, submitted", 202: "accepted, key check pending", 400: "bad request", 403: "key not valid (key file missing or wrong)", 422: "URLs not on this host, or the key doesn't match", 429: "too many requests: wait and retry" }[res.status] || "unexpected";
    console.log(`batch ${i / BATCH + 1}: ${urlList.length} URL(s) → ${res.status} ${meaning}`);
    if (res.status !== 200 && res.status !== 202) failed++;
  }
  if (failed) die(3, `${failed} batch(es) failed${skippedNote}`);
  console.log(`done ${new Date().toISOString()}: ${urls.length} URL(s) sent${skippedNote}. Log this line in CUTOVER-RUNBOOK §13.`);
}

// Run only as a command: scripts/indexnow.test.mjs imports the checks above and must never reach the network
function invokedDirectly() {
  try {
    return Boolean(process.argv[1]) && fs.realpathSync(path.resolve(process.argv[1])) === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}
if (invokedDirectly()) main().catch((e) => die(1, e.stack || String(e)));
