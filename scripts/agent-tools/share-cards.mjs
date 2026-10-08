#!/usr/bin/env node
/**
 * Share cards (og:image) as 1200 × 630 JPEGs, for the pages whose own images
 * are WebP (Phase B N5, 30 Sep 2026). LinkedIn does not render a WebP
 * og:image and WhatsApp documents only JPEG and PNG, and the founder shares
 * these pages there (CUTOVER-RUNBOOK §5 step 9). Case studies already carry
 * one per study in public/case-studies/og/<slug>.jpg, cropped from the hero.
 *
 *   node scripts/agent-tools/share-cards.mjs            (writes every card below)
 *   node scripts/agent-tools/share-cards.mjs --check    (sizes only, writes nothing)
 *   node scripts/agent-tools/share-cards.mjs --only vona,hiline
 *        (just those groups: branding, ai-videos, vona, zealous, hiline, big-deals, stores, tejori, drillshore)
 *   node scripts/agent-tools/share-cards.mjs --crop <public path> <out path> [gravity]
 *        (one plain crop, e.g. for a new case study: --crop /case-studies/x/hero.webp
 *         /case-studies/og/x.jpg north)
 *
 * Cards made here, all from our own work (never a site or a photo that isn't ours):
 *   /case-studies/og/branding/<slug>.jpg   each brand study's cover (cropped, or whole on its own colour)
 *   /case-studies/og/branding.jpg          the hub: four brand covers, 2 × 2
 *   /ai-videos/og.jpg                      the first film's poster, cropped
 *   /case-studies/og/vona-school-of-design.jpg
 *        three of our Meta ad frames on VONA's red, with no claim on screen (never
 *        the "3 Months Guaranteed Live Internship" frame: VONA's claim, not ours).
 *        The hero is vonasod.com, VONA's own site, which we did not build, so the
 *        card doesn't show it. The same three frames at 2000 × 1250 are the study's
 *        card image everywhere (/case-studies/vona/vona-ad-frames.webp, a WebP).
 *   /case-studies/og/zealous-learning.jpg
 *        three frames from our reels for Zealous Learning on Zealous's red (8 Oct 2026),
 *        the logo frame in the middle. The hero is Zealous's own Instagram (children
 *        blurred), so the card and the cover show our reels instead; never a frame with
 *        a child, a phone number or Zealous's "60% IMPROVEMENT TARGET" line. The same
 *        three at 2000 × 1250 are the study's card image everywhere
 *        (/case-studies/zealous-learning/zealous-reel-frames.webp).
 *   /case-studies/og/hiline-developers.jpg
 *        Hiline's first website, which we designed and built, on a laptop and a
 *        phone (our portfolio mockups). The hero is Hiline's own reels, none of
 *        which is confirmed as ours, so neither the card nor the cover shows them.
 *   /case-studies/og/big-deals-realtors.jpg
 *        the Instagram feed we made for Big Deals (our portfolio mockup), for the
 *        same reason: the hero is Big Deals' own location films.
 *   /work/og/furnixr-ecommerce.jpg
 *        the store's own home page, which we built (the /work cover, a WebP still
 *        in /public), cropped from the top like the cover (4 Oct 2026). The still's
 *        `share` in src/content/media.ts points the page's og:image here. Never The
 *        Healthy Sugar Company's: its WooCommerce store is not our build (founder,
 *        7 Oct 2026), so its card was deleted and its page keeps the site's own card.
 *   /work/og/tejori-social.jpg
 *        three of the nine Instagram posts we designed for Tejori (the founder's
 *        files, 7 Oct 2026), whole, side by side on Tejori's own dark teal; never a
 *        post with Tejori's figures on it (its 92%, 90% and 85% are its claims, not
 *        ours to repeat). The cover is a WebP, so its `share` in media.ts points here.
 *   /case-studies/og/drillshore-academy.jpg
 *        three frames from reels we made for Drillshore Academy, whole, side by side
 *        on Drillshore's orange (VONA's recipe): reel 10 at 15.6 s and reel 06 at
 *        27.8 s (their posters) and reel 08 at 24.5 s (a frame saved for this card),
 *        three presenters on three sets with no words on screen but the logo. The
 *        hero is Drillshore's own Instagram profile in a phone mockup, so the card and
 *        the Article image show our reels instead.
 *
 * The portfolio mockups come from our Cloudinary (src/content/media.ts
 * hilineLaptop, hilineMobile, socialBigDeals) and are saved once into public/
 * (fetched again only when the file is missing). The Big Deals mockup is saved
 * with its bio's claim and street address and the posts' phone numbers blurred
 * (BIG_DEALS_BLUR): the unblurred original never goes into public/.
 *
 * Needs sharp (it ships with Next). Each card must stay under 300 KB.
 * Pages point at these files in their metadata; a new brand study needs its
 * card made here (the list is read from src/content/brand-studies.ts).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PUBLIC = path.join(ROOT, "public");
const W = 1200;
const H = 630;
const MAX_BYTES = 300 * 1024;
const INK = "#0b0d12"; // the site's ink (src/app/opengraph-image.tsx)
const JPEG = { quality: 82, mozjpeg: true, progressive: true };
const WEBP = { quality: 80, effort: 6 };
const CLOUD = "https://res.cloudinary.com/dihhxzfq3/image/upload"; // src/content/media.ts

const pub = (p) => path.join(PUBLIC, p.replace(/^\//, ""));
const args = process.argv.slice(2);
const CHECK = args.includes("--check");
const onlyAt = args.indexOf("--only");
const ONLY = onlyAt > -1 ? new Set((args[onlyAt + 1] ?? "").split(",").filter(Boolean)) : null;
const run = (group) => !ONLY || ONLY.has(group);

/** Brand studies in content order: slug, cover path, and whether it is a proposal */
function brandStudies() {
  const text = fs.readFileSync(path.join(ROOT, "src/content/brand-studies.ts"), "utf8");
  const out = [];
  // each study object starts at `slug: "…"`; its cover is the page with role "cover"
  const starts = [...text.matchAll(/^\s{2}slug:\s*"([a-z0-9-]+)"/gm)];
  starts.forEach((m, i) => {
    const block = text.slice(m.index, starts[i + 1]?.index ?? text.length);
    const cover = /\{\s*src:\s*`\$\{dir\("([a-z0-9-]+)"\)\}\/([^`]+)`[^}]*role:\s*"cover"/.exec(block);
    if (!cover) throw new Error(`no cover page for brand study ${m[1]}`);
    out.push({ slug: m[1], cover: `/case-studies/branding/${cover[1]}/${cover[2]}`, proposal: /proposal:\s*true/.test(block) });
  });
  return out;
}

/** A plain cover crop to w × h (a Buffer, not yet encoded) */
const crop = (src, w, h, position = "centre") =>
  sharp(pub(src)).resize(w, h, { fit: "cover", position }).flatten({ background: INK }).toBuffer();

/**
 * A cover crop that keeps a chosen band: `y` is where the window sits in the
 * height the crop has to lose (0 = keep the top, 0.5 = centre, 1 = the bottom)
 */
async function cropY(src, w, h, y) {
  const { width, height } = await sharp(pub(src)).metadata();
  const scale = Math.max(w / width, h / height);
  const rw = Math.round(width * scale);
  const rh = Math.round(height * scale);
  return sharp(pub(src))
    .resize(rw, rh)
    .extract({ left: Math.round((rw - w) / 2), top: Math.round((rh - h) * y), width: w, height: h })
    .flatten({ background: INK })
    .toBuffer();
}

/**
 * The mean colour of an image's top-left 8 × 8 corner. The corner is cut to
 * its own buffer first: sharp's stats() reads the whole input and ignores an
 * extract in the same pipeline (which gave Clarix's card lighter side bars).
 */
async function cornerColour(src) {
  const corner = await sharp(pub(src)).extract({ left: 0, top: 0, width: 8, height: 8 }).png().toBuffer();
  const { channels } = await sharp(corner).stats();
  const [r, g, b] = channels.map((c) => Math.round(c.mean));
  return { r, g, b };
}

/**
 * The whole image, letterboxed to w × h on its own corner colour: for covers
 * on one flat colour whose words sit near an edge (a crop cuts Clarix's
 * "CLARIX EDUCATION" and "BRAND IDENTITY" lines)
 */
async function fitWhole(src, w, h) {
  const background = await cornerColour(src);
  return sharp(pub(src)).resize(w, h, { fit: "contain", background }).flatten({ background: INK }).toBuffer();
}
/**
 * Per cover, checked by eye (30 Sep 2026): flat-colour covers are shown whole;
 * TBJ keeps its title block (top left) and the "JEAN" line; the rest
 * (photographic, collage, or a mark that bleeds off the edge by design) are
 * centre crops.
 */
const WHOLE = new Set(["clarix-education", "welt-international"]);
const TOP_BAND = { tbj: 0.27 };
const cover = (b, w, h) =>
  WHOLE.has(b.slug) ? fitWhole(b.cover, w, h) : b.slug in TOP_BAND ? cropY(b.cover, w, h, TOP_BAND[b.slug]) : crop(b.cover, w, h);

async function save(buf, out) {
  const file = pub(out);
  const jpg = await sharp(buf).jpeg(JPEG).toBuffer();
  if (jpg.length > MAX_BYTES) throw new Error(`${out} is ${Math.round(jpg.length / 1024)} KB (max 300)`);
  if (!CHECK) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, jpg);
  }
  console.log(`${CHECK ? "would write" : "wrote"} ${out}  ${Math.round(jpg.length / 1024)} KB`);
}

/** A card image the pages show through next/image (a WebP, not a share card) */
async function saveWebp(buf, out) {
  const file = pub(out);
  const webp = await sharp(buf).webp(WEBP).toBuffer();
  if (!CHECK) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, webp);
  }
  console.log(`${CHECK ? "would write" : "wrote"} ${out}  ${Math.round(webp.length / 1024)} KB`);
}

/**
 * One of our portfolio mockups, saved into public/ as a WebP the first time
 * (from our Cloudinary), with any `blur` boxes applied before it is written
 */
async function ensureMockup(out, cloudPath, blur = []) {
  if (fs.existsSync(pub(out))) return;
  const res = await fetch(`${CLOUD}/${cloudPath}`);
  if (!res.ok) throw new Error(`${cloudPath}: HTTP ${res.status}`);
  const original = Buffer.from(await res.arrayBuffer());
  const patches = await Promise.all(
    blur.map(async ({ left, top, width, height }) => ({
      input: await sharp(original).extract({ left, top, width, height }).blur(6).toBuffer(),
      left,
      top,
    })),
  );
  const img = patches.length ? await sharp(original).composite(patches).png().toBuffer() : original;
  if (CHECK) {
    console.log(`would fetch ${out} (from Cloudinary ${cloudPath})`);
    return img;
  }
  await saveWebp(img, out);
}

async function brandCards() {
  const studies = brandStudies();
  for (const b of studies) await save(await cover(b, W, H), `/case-studies/og/branding/${b.slug}.jpg`);
  // hub: the first four client studies (never the proposal), 2 × 2 with a 4 px ink gutter
  const four = studies.filter((b) => !b.proposal).slice(0, 4);
  const tw = (W - 4) / 2;
  const th = (H - 4) / 2;
  const tiles = await Promise.all(four.map((b) => cover(b, tw, th)));
  const hub = await sharp({ create: { width: W, height: H, channels: 3, background: INK } })
    .composite(tiles.map((input, i) => ({ input, left: (i % 2) * (tw + 4), top: Math.floor(i / 2) * (th + 4) })))
    .png()
    .toBuffer();
  await save(hub, "/case-studies/og/branding.jpg");
}

async function aiVideosCard() {
  await save(await crop("/ai-videos/every-city-has-its-rhythm.webp", W, H), "/ai-videos/og.jpg");
}

/**
 * Our Meta ads for VONA (the page's ads chapter), 540 × 960 frames, side by
 * side on the study's red. None carries a claim on screen: VONA's
 * "guaranteed", salary and "100%" lines are its ad copy, never ours to repeat.
 */
const vonaFrame = (n) => `/case-studies/vona/vona-meta-ad-${n}.webp`;
/** The share card reads left to right: GCC first */
const VONA_SHARE = ["gcc-placements", "admissions-open", "mentors-real-projects"].map(vonaFrame);
/**
 * The cards crop the middle (about 4:5 to 2.2:1), so GCC sits in the middle, whole in every
 * slot, with the other two frames beside it
 */
const VONA_COVER = ["admissions-open", "gcc-placements", "mentors-real-projects"].map(vonaFrame);
const VONA_RED = "#a62b33";

/** The 540 × 960 frames at `fh` tall with a `gap`, centred on a w × h mat (VONA's red unless `background` says) */
async function vonaFrames(frames, w, h, fh, gap, background = VONA_RED) {
  const fw = Math.round((fh * 540) / 960);
  const left0 = Math.round((w - (frames.length * fw + (frames.length - 1) * gap)) / 2);
  const top = Math.round((h - fh) / 2);
  const tiles = await Promise.all(frames.map((f) => crop(f, fw, fh)));
  return sharp({ create: { width: w, height: h, channels: 3, background } })
    .composite(tiles.map((input, i) => ({ input, left: left0 + i * (fw + gap), top })))
    .png()
    .toBuffer();
}

async function vonaCards() {
  await save(await vonaFrames(VONA_SHARE, W, H, 590, 18), "/case-studies/og/vona-school-of-design.jpg");
  // the card image on the hub, home, industry and service cards and the next-story link
  await saveWebp(await vonaFrames(VONA_COVER, 2000, 1250, 1090, 36), "/case-studies/vona/vona-ad-frames.webp");
}

/**
 * Our reels for Zealous Learning (the page's reels chapter), 540 × 960 frames: the marks line (reel of
 * 15 Aug 2026), the logo frame (22 Aug) in the middle, whole in every card crop, and the question to
 * parents (24 Aug). Adults only, no phone number, no claim on screen.
 */
const ZEALOUS_DIR = "/case-studies/zealous-learning";
const ZEALOUS_FRAMES = ["zealous-reel-marks-not-rising", "zealous-reel-cover", "zealous-reel-gcc-and-india"].map((f) => `${ZEALOUS_DIR}/${f}.webp`);
const ZEALOUS_RED = "#d32626";

async function zealousCards() {
  await save(await vonaFrames(ZEALOUS_FRAMES, W, H, 590, 18, ZEALOUS_RED), "/case-studies/og/zealous-learning.jpg");
  await saveWebp(await vonaFrames(ZEALOUS_FRAMES, 2000, 1250, 1090, 36, ZEALOUS_RED), `${ZEALOUS_DIR}/zealous-reel-frames.webp`);
}

/** Hiline's first website, our portfolio mockups (media.ts hilineLaptop / hilineMobile, 28 Jan 2025) */
const HIL_LAPTOP = "/case-studies/hiline/hiline-first-site-laptop-square.webp";
const HIL_PHONE = "/case-studies/hiline/hiline-first-site-phone-square.webp";

async function hilineCards() {
  await ensureMockup(HIL_LAPTOP, "v1738043357/hilineLap_ricxmm.jpg");
  await ensureMockup(HIL_PHONE, "v1738043358/hilineMob_ytc9dj.jpg");
  if (CHECK && !(fs.existsSync(pub(HIL_LAPTOP)) && fs.existsSync(pub(HIL_PHONE)))) return;
  // the laptop (the cover, whole) and the phone, each a centre crop of its square, 4 px ink gutter
  const tw = (W - 4) / 2;
  const [laptop, phone] = await Promise.all([crop(HIL_LAPTOP, tw, H), crop(HIL_PHONE, tw, H)]);
  const card = await sharp({ create: { width: W, height: H, channels: 3, background: INK } })
    .composite([
      { input: laptop, left: 0, top: 0 },
      { input: phone, left: tw + 4, top: 0 },
    ])
    .png()
    .toBuffer();
  await save(card, "/case-studies/og/hiline-developers.jpg");
}

/**
 * The Instagram feed we made for Big Deals (media.ts socialBigDeals, a 1080 ×
 * 1080 phone mockup from our portfolio). Blurred before it is saved: the bio's
 * "No 1" claim and branch count, its street address, and the phone numbers
 * on four listing posts (boxes read at 1080 × 1080, checked by eye).
 */
const BD_FEED = "/case-studies/big-deals/bigdeals-our-feed.webp";
const BIG_DEALS_BLUR = [
  { left: 344, top: 348, width: 376, height: 53 }, // bio: the claim, the branches and the street address
  { left: 337, top: 541, width: 134, height: 19 }, // "Home That" post: contact strip
  { left: 609, top: 541, width: 134, height: 19 }, // "Life Style" post: contact strip
  { left: 398, top: 671, width: 72, height: 19 }, // Malayalam "sell in one click" post: phone number
  { left: 609, top: 807, width: 134, height: 20 }, // "New Height" post: contact strip
];

async function bigDealsCards() {
  const fresh = await ensureMockup(BD_FEED, "v1738042820/bigDeals_gl37l3.png", BIG_DEALS_BLUR);
  const src = fresh ?? pub(BD_FEED);
  if (!fresh && !fs.existsSync(src)) return;
  // the whole phone, 630 tall, widened on the mockup's own purple: each row's edge colour is
  // copied outwards (the mat is a gradient); the last 4 px column is a light seam, left out
  const phone = await sharp(src).extract({ left: 0, top: 0, width: 1076, height: 1080 }).resize(628, H).toBuffer();
  const card = await sharp(phone).extend({ left: 286, right: 286, extendWith: "copy" }).png().toBuffer();
  await save(card, "/case-studies/og/big-deals-realtors.jpg");
}

/** The live store we built: its /work cover (a desktop home page still) as a JPEG share card */
const STORES = [["/work/ecommerce/site-furnixr-desktop.webp", "/work/og/furnixr-ecommerce.jpg"]];

async function storeCards() {
  // the cover sits at "left top" on the page, so the card keeps the top of the home page (the hero)
  for (const [src, out] of STORES) await save(await crop(src, W, H, "north"), out);
}

/**
 * Tejori's posts (media.ts tejori*, 1080 × 1350): the search-box post, the dark scalp post and the
 * shampoo post (the /work cover), 440 px tall with a 20 px gutter, centred on the teal of Tejori's logo
 */
const TEJORI_SHARE = ["04", "03", "06"].map((n) => `/work/social/tejori-instagram-${n}.webp`);
const TEJORI_TEAL = "#284445";

async function tejoriCard() {
  const fh = 440;
  const fw = Math.round((fh * 4) / 5);
  const gap = 20;
  const left0 = Math.round((W - (TEJORI_SHARE.length * fw + (TEJORI_SHARE.length - 1) * gap)) / 2);
  const top = Math.round((H - fh) / 2);
  const tiles = await Promise.all(TEJORI_SHARE.map((f) => crop(f, fw, fh)));
  const card = await sharp({ create: { width: W, height: H, channels: 3, background: TEJORI_TEAL } })
    .composite(tiles.map((input, i) => ({ input, left: left0 + i * (fw + gap), top })))
    .png()
    .toBuffer();
  await save(card, "/work/og/tejori-social.jpg");
}

/**
 * Drillshore Academy (case study, 8 Oct 2026): three 540 × 960 frames from the reels we made, 590 tall
 * with 18 px gaps, centred on Drillshore's orange (VONA's recipe). None carries a claim: Drillshore's
 * placement, salary and course lines stay out (they are its own, never ours to repeat), and so do the
 * students' faces (the card shows presenters only)
 */
const DS_FRAMES = [
  "/case-studies/drillshore/drillshore-reel-offshore-programme.webp", // reel 10 at 15.6 s: the office, under the logo
  "/case-studies/drillshore/drillshore-reel-plus-two-results-presenter.webp", // reel 08 at 24.5 s: the teal set
  "/case-studies/drillshore/drillshore-reel-classroom.webp", // reel 06 at 27.8 s: the corridor
];
const DS_ORANGE = "#f05a1e";

async function drillshoreCard() {
  const fh = 590;
  const fw = Math.round((fh * 540) / 960);
  const gap = 18;
  const left0 = Math.round((W - (DS_FRAMES.length * fw + (DS_FRAMES.length - 1) * gap)) / 2);
  const top = Math.round((H - fh) / 2);
  const tiles = await Promise.all(DS_FRAMES.map((f) => crop(f, fw, fh)));
  const card = await sharp({ create: { width: W, height: H, channels: 3, background: DS_ORANGE } })
    .composite(tiles.map((input, i) => ({ input, left: left0 + i * (fw + gap), top })))
    .png()
    .toBuffer();
  await save(card, "/case-studies/og/drillshore-academy.jpg");
}

const cropAt = args.indexOf("--crop");
if (cropAt > -1) {
  const [src, out, gravity] = args.slice(cropAt + 1);
  if (!src || !out) {
    console.error("usage: --crop <public path> <out path> [gravity]");
    process.exit(2);
  }
  await save(await crop(src, W, H, gravity ?? "centre"), out);
} else {
  if (run("branding")) await brandCards();
  if (run("ai-videos")) await aiVideosCard();
  if (run("vona")) await vonaCards();
  if (run("zealous")) await zealousCards();
  if (run("hiline")) await hilineCards();
  if (run("big-deals")) await bigDealsCards();
  if (run("stores")) await storeCards();
  if (run("tejori")) await tejoriCard();
  if (run("drillshore")) await drillshoreCard();
}
