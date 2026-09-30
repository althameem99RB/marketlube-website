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
 *   node scripts/agent-tools/indexnow-submit.mjs --urls changed.txt    (one URL or path per line; "-" reads stdin)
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
 *   3. Every URL is https://<host>/…; anything else is dropped and listed.
 * Exit codes: 0 ok (or dry run), 1 refused by a guard, 2 bad arguments, 3 the API said no.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const BATCH = 1000; // the protocol allows 10,000 per request; our site has ~120 URLs
const TIMEOUT = 20000;

function parseArgs(argv) {
  const o = { host: "marketlube.in", live: false, all: false, since: "", urlsFile: "", key: process.env.INDEXNOW_KEY || "", from: "", endpoint: "https://api.indexnow.org/indexnow", urls: [] };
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
    else if (a === "--urls") o.urlsFile = next();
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
  if (!o.all && !o.since && !o.urlsFile && o.urls.length === 0) die(2, "say what to submit: --all, --since <date>, --urls <file> or URLs");
  return o;
}

function die(code, msg) {
  console.error(`indexnow: ${msg}`);
  process.exit(code);
}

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

/** Every <loc> in a sitemap index and its children, with <lastmod> where given */
async function sitemapUrls(origin) {
  const seen = new Map();
  const queue = [`${origin}/sitemap.xml`];
  const done = new Set();
  while (queue.length) {
    const sm = queue.shift();
    if (done.has(sm)) continue;
    done.add(sm);
    const r = await get(sm);
    const type = r.headers.get("content-type") || "";
    if (r.status !== 200 || !/xml/.test(type)) throw new Error(`${sm} answered ${r.status} ${type || "(no type)"}: not a sitemap`);
    const isIndex = /<sitemapindex/i.test(r.body);
    for (const block of r.body.match(/<(url|sitemap)>[\s\S]*?<\/\1>/gi) || []) {
      const loc = (block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/i) || [])[1];
      if (!loc) continue;
      const lastmod = (block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/i) || [])[1] || "";
      if (isIndex) queue.push(origin === "" ? loc : loc.replace(/^https?:\/\/[^/]+/, origin));
      else seen.set(loc, lastmod);
    }
  }
  return seen;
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

  // URLs
  let urls = [];
  if (o.all || o.since) {
    const origin = o.from || site;
    let map;
    try {
      map = await sitemapUrls(origin);
    } catch (e) {
      die(1, `sitemaps: ${e.message}`);
    }
    for (const [loc, lastmod] of map) {
      if (o.since && !(lastmod && lastmod.slice(0, 10) >= o.since)) continue;
      urls.push(loc);
    }
    console.log(`sitemaps at ${origin}: ${map.size} URLs, ${urls.length} selected${o.since ? ` (lastmod on or after ${o.since}; URLs without lastmod are skipped, list them with --urls)` : ""}`);
  }
  const extra = [...o.urls];
  if (o.urlsFile) {
    const text = o.urlsFile === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(o.urlsFile, "utf8");
    extra.push(...text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")));
  }
  for (const u of extra) urls.push(u.startsWith("/") ? `${site}${u}` : u);

  const dropped = urls.filter((u) => !u.startsWith(`${site}/`) && u !== site);
  urls = [...new Set(urls.filter((u) => !dropped.includes(u)))];
  if (dropped.length) console.log(`dropped ${dropped.length} URL(s) not on ${site}:\n  ${dropped.slice(0, 20).join("\n  ")}${dropped.length > 20 ? "\n  …" : ""}`);
  console.log(`to submit: ${urls.length} URL(s)`);
  for (const u of urls.slice(0, 15)) console.log(`  ${u}`);
  if (urls.length > 15) console.log(`  … and ${urls.length - 15} more`);

  if (problems.length) return console.log("dry run only: a live run would refuse (see the guards above).");
  if (!o.live) return console.log("dry run: nothing sent.");
  if (!urls.length) return console.log("nothing to send.");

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
  if (failed) die(3, `${failed} batch(es) failed`);
  console.log(`done ${new Date().toISOString()}: log this line in CUTOVER-RUNBOOK §13.`);
}

main().catch((e) => die(1, e.stack || String(e)));
