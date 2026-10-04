#!/usr/bin/env node
/**
 * Re-slot the scheduled blog posts: one a day from a start date, India time
 * (scheduled publishing, src/lib/publish.ts; docs/CONTENT-AUTHORING.md §9).
 *
 *   node scripts/reslot-posts.mjs 2026-10-05 --dry-run   # print the schedule, write nothing
 *   node scripts/reslot-posts.mjs 2026-10-05             # write it
 *
 * Which posts: every post that is not public on the live site, whatever its date.
 * - A post can be public only if it is on the deployed branch (github/main: every
 *   deploy is pushed there, scripts/agent-tools/deploy-git.sh) and its go-live
 *   time THERE has passed. Those never move. A post that is not deployed is not
 *   public, even on or after its day: until a release deploys, all of its posts
 *   move (release 15's E1, dated 5 Oct, too). Its date alone says nothing.
 * - A post dated HELD_FROM (2099-01-01) or later is held: it never moves, and
 *   its registry row reads "held". Give it a real date to bring it back.
 *
 * Order: education-marketing-case-studies (E1; the founder wants it first),
 * then the other posts to re-slot by their current date (then publishAt, then
 * their row's order in docs/SEO-BLOG-PLAN.md, then slug), then the E-wave posts
 * after E1 (rows E2, E3, ... of the registry) in E order, so an E post that
 * appears later always lands after the last post already scheduled, then the
 * posts whose registry rows sit below the E-wave's last row (waves planned after
 * it, such as release 16's V1 and N3), by their current date, so they stay after
 * the E-wave too. They get start, start + 1, ...: one a day, never two on a day.
 *
 * What it writes:
 * - Each post's `date` line, keeping its quotes and any trailing comment; a
 *   "Day N" in that comment becomes the post's new day number (Day 1 =
 *   start). A `publishAt` moves with it and keeps its time of day in India.
 * - docs/SEO-BLOG-PLAN.md: each re-slotted post's row ("| C1 · scheduled
 *   9 Oct |" gets the new day), "held" on a held post's row. An E row with no
 *   post yet ("provisional") gets the days after the last scheduled post, in
 *   E order.
 * - docs/research/content-wave-2-plan.md §8.2, only if its schedule table
 *   has a "Date" column (on 4 Oct 2026 it numbers days and carries no dates).
 * Not the dates written in prose (the consent register, the founder's
 * approval pack, the registry's status note, CONTENT-AUTHORING §9 and the wave
 * 2 plan's release note): the report lists them, to update by hand. Then check
 * with `node scripts/validate-posts.mjs`, which prints the schedule.
 *
 * Options: --dry-run · --first <slug>[,<slug>...] (these posts first, in that
 * order; e.g. --first education-marketing-case-studies,convert-enquiries-into-admissions) or --first none
 * (no post first: E1 then goes with the E-wave, after the last other post,
 * where it still goes live by itself; to hold it, date it HELD_FROM) ·
 * --deployed <ref> (the git ref the live site is built from; default
 * github/main, as last pushed or fetched here: `git fetch github main` first
 * if a deploy went out from another machine) · --today YYYY-MM-DD (treat the
 * start of that day, India time, as now, for tests).
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS = path.join(ROOT, "src/content/blog");
const PLAN = path.join(ROOT, "docs/SEO-BLOG-PLAN.md");
const WAVE2 = path.join(ROOT, "docs/research/content-wave-2-plan.md");
/** E1: the founder's first post of the release (--first changes it) */
const DEFAULT_FIRST = "education-marketing-case-studies";
/** A post dated on or after this day is held: never re-slotted (CONTENT-AUTHORING §9, "Pause or move a post") */
const HELD_FROM = "2099-01-01";
const IST_MS = 330 * 60_000;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function die(message) {
  console.error(`reslot-posts: ${message}`);
  process.exit(1);
}

/* ———————————————— arguments ———————————————— */

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const todayAt = args.indexOf("--today");
const today = todayAt > -1 ? args[todayAt + 1] : new Date(Date.now() + IST_MS).toISOString().slice(0, 10);
const firstAt = args.indexOf("--first");
/** --first a,b: these posts open the schedule, in this order (default: E1 alone) */
const FIRSTS = firstAt > -1 ? (args[firstAt + 1] === "none" ? [] : (args[firstAt + 1] ?? "").split(",").filter(Boolean)) : [DEFAULT_FIRST];
const FIRST = FIRSTS[0] ?? "";
const deployedAt = args.indexOf("--deployed");
const DEPLOYED = deployedAt > -1 ? args[deployedAt + 1] : "github/main";
const start = args.find((a, i) => DAY.test(a) && (todayAt < 0 || i !== todayAt + 1));
const realDay = (d) => DAY.test(d) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d;
if (!start) die("give the first publish day, YYYY-MM-DD (India time), e.g. node scripts/reslot-posts.mjs 2026-10-05 --dry-run");
if (!realDay(start)) die(`${start} is not a real date`);
if (!realDay(today)) die(`--today ${today} is not a real date`);
if (start < today) die(`start ${start} is before today (${today}, India): those posts would go public the moment they are deployed`);
if (start >= HELD_FROM) die(`start ${start} is on or after ${HELD_FROM}, the date that holds a post: pick a real first day`);
if (firstAt > -1 && !args[firstAt + 1]) die("--first needs a slug, or none");
if (deployedAt > -1 && (!DEPLOYED || DEPLOYED.startsWith("--"))) die("--deployed needs a git ref, e.g. github/main");
/** "Now" in ms: the real clock, or the start of --today's day in India */
const nowMs = todayAt > -1 ? Date.parse(`${today}T00:00:00+05:30`) : Date.now();

/** "2026-10-05" + n days */
const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
/** "2026-10-05" → "5 Oct" (the registry's style) */
const short = (d) => `${Number(d.slice(8))} ${MONTHS[Number(d.slice(5, 7)) - 1]}`;
/** "2026-10-05" → "Mon 5 Oct 2026" */
const long = (d) => `${WEEKDAYS[new Date(`${d}T00:00:00Z`).getUTCDay()]} ${short(d)} ${d.slice(0, 4)}`;

/* ———————————————— posts ———————————————— */

const DATE_LINE = /^date:[ \t]*(["']?)(\d{4}-\d{2}-\d{2})\1([^\n]*)$/m;
const PUBLISH_AT_LINE = /^publishAt:[ \t]*(["']?)([^"'\s#]+)\1([^\n]*)$/m;
const FRONT_MATTER = /^---\n([\s\S]*?)\n---/;

const posts = fs
  .readdirSync(POSTS)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const file = path.join(POSTS, f);
    const raw = fs.readFileSync(file, "utf8");
    const head = FRONT_MATTER.exec(raw);
    if (!head) die(`${f}: no front matter`);
    const date = DATE_LINE.exec(head[1]);
    if (!date) die(`${f}: no date line like date: "2026-10-05"`);
    const publishAt = PUBLISH_AT_LINE.exec(head[1]);
    const at = publishAt ? Date.parse(publishAt[2]) : Date.parse(`${date[2]}T09:00:00+05:30`);
    if (Number.isNaN(at)) die(`${f}: publishAt "${publishAt[2]}" doesn't parse`);
    return { slug: f.replace(/\.md$/, ""), file, raw, head: head[1], date: date[2], at };
  });

/* ———————————————— what the live site has (the deployed branch) ———————————————— */

const git = (...a) => execFileSync("git", ["-C", ROOT, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20 });
let tree = "";
try {
  tree = git("ls-tree", "-r", DEPLOYED, "--", "src/content/blog");
} catch {
  die(
    `can't read ${DEPLOYED}, the branch the live site is built from, so there is no telling which posts are public. ` +
      `Run this inside the repository, or name the deployed ref with --deployed <ref>.`,
  );
}
/** slug → its `date` and go-live instant on the deployed branch (-Infinity when they can't be read: then it counts as public) */
const live = new Map();
for (const line of tree.split("\n")) {
  const m = /^\d+ blob ([0-9a-f]+)\tsrc\/content\/blog\/([a-z0-9-]+)\.md$/.exec(line);
  if (!m) continue;
  const head = FRONT_MATTER.exec(git("cat-file", "blob", m[1]))?.[1] ?? "";
  const date = DATE_LINE.exec(head)?.[2];
  const publishAt = PUBLISH_AT_LINE.exec(head)?.[2];
  const at = publishAt ? Date.parse(publishAt) : date ? Date.parse(`${date}T09:00:00+05:30`) : NaN;
  live.set(m[2], { date: date ?? "an unreadable date", at: Number.isNaN(at) ? -Infinity : at });
}
/** Public on the live site now: deployed, and its time there has passed */
const isPublic = (p) => (live.get(p.slug)?.at ?? Infinity) <= nowMs;

/* ———————————————— the registry (docs/SEO-BLOG-PLAN.md) ———————————————— */

const LABEL = String.raw`(?:\s*·\s*(?:(?:scheduled|provisional)\s+\d{1,2} [A-Z][a-z]{2}|held))?`;
const ROW = new RegExp(String.raw`^\|\s*([A-Z]\d+)${LABEL}\s*\|\s*` + "`([a-z0-9-]+)`" + String.raw`\s*\|`);
const ROW_HEAD = new RegExp(String.raw`^\|\s*[A-Z]\d+${LABEL}\s*\|`);
const planText = fs.readFileSync(PLAN, "utf8");
const planLines = planText.split("\n");
/** slug → { id, line } for every registry row */
const rows = new Map();
planLines.forEach((line, i) => {
  const m = ROW.exec(line);
  if (m && !rows.has(m[2])) rows.set(m[2], { id: m[1], line: i });
});
/** The registry line of the E-wave's last row: rows below it belong to waves planned after it */
const lastERow = Math.max(-1, ...[...rows.values()].filter((r) => /^E\d+$/.test(r.id)).map((r) => r.line));
/** A post from a wave registered after the E-wave (its row sits below the E-wave's last row): it stays after the E-wave */
const afterEWave = (slug) => lastERow > -1 && (rows.get(slug)?.line ?? -1) > lastERow && !/^E\d+$/.test(rows.get(slug)?.id ?? "") && !FIRSTS.includes(slug);
const eNumber = (slug) => {
  const id = rows.get(slug)?.id ?? "";
  return /^E\d+$/.test(id) && !FIRSTS.includes(slug) ? Number(id.slice(1)) : 0;
};

/* ———————————————— the new schedule ———————————————— */

const stays = posts.filter(isPublic);
const held = posts.filter((p) => !isPublic(p) && p.date >= HELD_FROM);
const scheduled = posts.filter((p) => !isPublic(p) && p.date < HELD_FROM);
if (!scheduled.length) die(`nothing to re-slot: every post is public on the live site (${DEPLOYED}) or held (dated ${HELD_FROM} or later)`);
const publicOnStart = stays.filter((p) => live.get(p.slug).date === start);
if (publicOnStart.length) die(`start ${start} is today, and ${publicOnStart.map((p) => p.slug).join(", ")} went public on it`);
for (const f of firstAt > -1 ? FIRSTS : [])
  if (!scheduled.some((p) => p.slug === f))
    die(`--first ${f}: no post by that slug is waiting to be scheduled (no such file, public on the live site, or held)`);

const byRow = (p) => rows.get(p.slug)?.line ?? Infinity;
const order = [
  ...FIRSTS.map((f) => scheduled.find((p) => p.slug === f)).filter(Boolean),
  ...scheduled
    .filter((p) => !FIRSTS.includes(p.slug) && !eNumber(p.slug) && !afterEWave(p.slug))
    .sort((a, b) => a.date.localeCompare(b.date) || a.at - b.at || byRow(a) - byRow(b) || a.slug.localeCompare(b.slug)),
  ...scheduled
    .filter((p) => eNumber(p.slug))
    .sort((a, b) => eNumber(a.slug) - eNumber(b.slug) || a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug)),
  ...scheduled
    .filter((p) => afterEWave(p.slug))
    .sort((a, b) => a.date.localeCompare(b.date) || a.at - b.at || byRow(a) - byRow(b) || a.slug.localeCompare(b.slug)),
];
const plan = order.map((p, i) => ({ ...p, day: i + 1, next: addDays(start, i) }));
const last = plan[plan.length - 1].next;

// --first none is how E1 is held back: refuse when E1 would still go live on or before the start
if (firstAt > -1 && !FIRSTS.length) {
  const e1 = plan.find((p) => p.slug === DEFAULT_FIRST) ?? stays.find((p) => p.slug === DEFAULT_FIRST);
  const e1Day = e1?.next ?? e1?.date;
  if (e1 && e1Day <= start)
    die(
      `--first none should hold E1 (${DEFAULT_FIRST}) back, but it would stay on ${e1Day}, on or before the start ` +
        `(${isPublic(e1) ? "it is already public on the live site" : "it is the only post to schedule"}). ` +
        `To hold it, date it "${HELD_FROM}" (CONTENT-AUTHORING §9).`,
    );
}

/* ———————————————— write the posts ———————————————— */

/** "HH:MM:SS" of an instant in India */
const istTime = (ms) => new Date(ms + IST_MS).toISOString().slice(11, 19);
const changedPosts = [];
for (const p of plan) {
  let head = p.head.replace(DATE_LINE, (_, q, _old, rest) => `date: ${q}${p.next}${q}${rest.replace(/\bDay \d+\b/, `Day ${p.day}`)}`);
  head = head.replace(PUBLISH_AT_LINE, (_, q, _old, rest) => `publishAt: ${q}${p.next}T${istTime(p.at)}+05:30${q}${rest}`);
  if (head === p.head) continue;
  changedPosts.push(p);
  if (!dryRun) fs.writeFileSync(p.file, p.raw.replace(p.head, () => head));
}

/* ———————————————— write the registry ———————————————— */

const setLabel = (i, id, label) => {
  planLines[i] = planLines[i].replace(ROW_HEAD, `| ${id} · ${label} |`);
};
const unlisted = [];
for (const p of plan) {
  const row = rows.get(p.slug);
  if (row) setLabel(row.line, row.id, `scheduled ${short(p.next)}`);
  else unlisted.push(p.slug);
}
for (const p of held) {
  const row = rows.get(p.slug);
  if (row) setLabel(row.line, row.id, "held");
}
// E rows with no post yet: the days after the last scheduled post, in E order
const onDisk = new Set(posts.map((p) => p.slug));
const waiting = [...rows]
  .filter(([slug, r]) => /^E\d+$/.test(r.id) && !FIRSTS.includes(slug) && !onDisk.has(slug))
  .sort((a, b) => Number(a[1].id.slice(1)) - Number(b[1].id.slice(1)))
  .map(([slug, r], i) => ({ slug, id: r.id, next: addDays(last, i + 1) }));
for (const w of waiting) setLabel(rows.get(w.slug).line, w.id, `provisional ${short(w.next)}`);
const planOut = planLines.join("\n");
if (!dryRun && planOut !== planText) fs.writeFileSync(PLAN, planOut);

/* ———————————————— the wave 2 plan §8.2, if it carries dates ———————————————— */

let wave2Note = "no file";
if (fs.existsSync(WAVE2)) {
  const text = fs.readFileSync(WAVE2, "utf8");
  const lines = text.split("\n");
  const from = lines.findIndex((l) => /^### 8\.2\b/.test(l));
  const to = from < 0 ? -1 : lines.findIndex((l, i) => i > from && /^#{2,3} /.test(l));
  const header = from < 0 ? -1 : lines.findIndex((l, i) => i > from && (to < 0 || i < to) && /^\|\s*Day\s*\|/.test(l));
  const cells = (l) => l.split("|").slice(1, -1).map((c) => c.trim());
  const dateCol = header < 0 ? -1 : cells(lines[header]).findIndex((c) => /^date$/i.test(c));
  if (dateCol < 0) wave2Note = "its §8.2 table has no Date column: nothing to update";
  else {
    let n = 0;
    for (let i = header + 2; i < lines.length && lines[i].startsWith("|"); i++) {
      const row = cells(lines[i]);
      const p = plan.find((q) => row.some((c) => c.includes(`\`${q.slug}\``)));
      if (!p) continue;
      row[dateCol] = /^\d{4}-/.test(row[dateCol]) ? p.next : short(p.next);
      lines[i] = `| ${row.join(" | ")} |`;
      n++;
    }
    wave2Note = `${n} §8.2 rows dated`;
    if (!dryRun && lines.join("\n") !== text) fs.writeFileSync(WAVE2, lines.join("\n"));
  }
}

/* ———————————————— report ———————————————— */

const pad = (s, n) => String(s).padEnd(n);
const nowLabel = `${new Date(nowMs + IST_MS).toISOString().slice(0, 16).replace("T", " ")} IST`;
console.log(
  `Schedule from ${long(start)}, one post a day at 09:00 IST (now: ${nowLabel}; live site: ${DEPLOYED}, ${live.size} posts)` +
    `${dryRun ? ", DRY RUN: nothing written" : ""}\n`,
);
for (const p of plan) {
  const id = rows.get(p.slug)?.id ?? "?";
  const was = p.date === p.next ? "" : `  (was ${p.date})`;
  console.log(`  Day ${pad(p.day, 3)} ${pad(long(p.next), 16)} ${pad(id, 4)} ${p.slug}${was}`);
}
for (const w of waiting) console.log(`  (no post yet)  ${pad(long(w.next), 16)} ${pad(w.id, 4)} ${w.slug}  provisional row`);
for (const p of [...held].sort((a, b) => byRow(a) - byRow(b) || a.slug.localeCompare(b.slug))) console.log(`  held           ${pad(p.date, 16)} ${pad(rows.get(p.slug)?.id ?? "?", 4)} ${p.slug}  (dated ${HELD_FROM} or later: never re-slotted)`);
console.log(
  `\n${plan.length} posts, ${long(start)} to ${long(last)}; ${changedPosts.length} post files ${dryRun ? "would change" : "changed"}; ` +
    `${stays.length} posts public on the live site left alone; ${held.length} held.`,
);
console.log(`docs/SEO-BLOG-PLAN.md: ${planOut === planText ? "unchanged" : dryRun ? "would change" : "updated"}; content-wave-2-plan.md: ${wave2Note}.`);
if (unlisted.length) console.log(`warning: no registry row in docs/SEO-BLOG-PLAN.md for ${unlisted.join(", ")} (seo-lint fails the build without one)`);
for (const p of stays)
  if (p.date !== live.get(p.slug).date)
    console.log(`warning: ${p.slug} went public on ${live.get(p.slug).date} but is dated ${p.date} here: the next deploy changes a published post's date (CONTENT-AUTHORING §6)`);
const redeploy = plan.filter((p) => live.has(p.slug) && live.get(p.slug).date !== p.next);
if (redeploy.length) {
  const named = redeploy.slice(0, 3).map((p) => `${p.slug} (${live.get(p.slug).date})`);
  const firstOld = redeploy.map((p) => live.get(p.slug).date).sort()[0];
  console.log(
    `note: ${redeploy.length} of these posts ${redeploy.length > 1 ? "are" : "is"} already deployed with another date: ${named.join(", ")}` +
      `${redeploy.length > 3 ? ` and ${redeploy.length - 3} more` : ""}. Deploy again before ${firstOld}, or the live site publishes each on its old date.`,
  );
}
if (changedPosts.length || held.length)
  console.log(
    `By hand, the dates the script doesn't write: docs/CONSENT-REGISTER.md §7 and §8 ("Goes live"), the dates in ` +
      `docs/FOUNDER-CHECKLIST.md "Release 15: approve to publish", the status note in docs/SEO-BLOG-PLAN.md §C, the ` +
      `release note in docs/CONTENT-AUTHORING.md §9 ("Re-slot the whole schedule") and in content-wave-2-plan.md §8.2.`,
  );
