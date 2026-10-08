/**
 * IndexNow submitter checks (scripts/agent-tools/indexnow-submit.mjs): the URL
 * checks every candidate goes through before a submission, and the sitemap
 * reading behind --all and --since. No network: the sitemaps come from the
 * fixtures below, and nothing is ever sent.
 *   node --test scripts/indexnow.test.mjs
 */
import test from "node:test";
import assert from "node:assert/strict";
import { addEntry, checkUrl, listFromText, parseSitemap, prepareUrls, sitemapUrls } from "./agent-tools/indexnow-submit.mjs";

const S = "https://marketlube.in";

// The list sent on 7 Oct 2026 at 14:58 IST (push 18), byte for byte: its slug file had no
// line break after the last slug, so the printf that followed ran into it (line 36)
const PUSH_18 = [
  ...[
    "ai-agents-for-business", "ai-automation-cost-india", "ai-in-crm", "ai-in-erp", "ai-lead-scoring", "ai-video-ads-vs-shoot",
    "arabic-english-website-design", "brand-guidelines-examples", "corporate-video-ideas-kerala-businesses", "custom-erp-vs-odoo-zoho",
    "custom-software-development-cost-india", "digital-marketing-agencies-kerala", "digital-marketing-small-business-kerala",
    "dpdp-compliance-checklist", "edtech-marketing-strategy-india", "education-consultancy-marketing-strategy",
    "education-marketing-calendar-kerala", "fssai-labelling-requirements", "hotel-social-media-marketing",
    "how-to-choose-software-development-company", "how-to-start-a-food-brand", "how-to-target-nris-facebook-ads",
    "landing-page-checklist", "llm-integration-guide", "llms-txt-guide", "low-code-vs-custom-software", "meta-ads-updates",
    "offline-conversion-tracking", "outsource-software-development-india-uae", "pwa-vs-native-app", "real-estate-video-marketing",
    "saas-explainer-video-examples", "seo-for-educational-institutions", "track-ai-traffic-ga4", "uae-e-invoicing",
  ].map((s) => `${S}/blog/${s}`),
  `${S}/blog/whatsapp-ai-chatbot-business${S}/blog`,
  `${S}/digital-marketing-agency-kerala`,
  `${S}/digital-marketing-agency-dubai`,
  `${S}/ai-videos`,
  `${S}/services/ai-automation`,
  `${S}/services/saas-explainer-videos`,
].join("\n") + "\n";

test("the 7 Oct 2026 list: the joined line is reported and skipped, the other 40 URLs go", () => {
  const lines = listFromText(PUSH_18);
  assert.equal(lines.length, 41);
  const { urls, invalid, duplicates } = prepareUrls(lines);
  assert.equal(urls.length, 40);
  assert.equal(duplicates, 0);
  assert.deepEqual(invalid.map((i) => i.value), ["https://marketlube.in/blog/whatsapp-ai-chatbot-businesshttps://marketlube.in/blog"]);
  assert.match(invalid[0].reason, /two URLs run together/);
  assert.ok(!urls.some((u) => /https?:/.test(u.slice(8))), "no URL carries a second scheme");
});

test("a URL is one absolute https://marketlube.in URL: whitespace, a second scheme, other hosts and schemes are refused", () => {
  const refused = {
    "https://marketlube.in/blog/a https://marketlube.in/blog/b": /whitespace/,
    "https://marketlube.in/blog/a\thttps://marketlube.in/blog/b": /whitespace/,
    "https://marketlube.in/blog/a\u0000": /control character/,
    "https://marketlube.in/bloghttp://marketlube.in/work": /two URLs/,
    "/blog/xhttps://marketlube.in/blog": /two URLs/,
    "http://marketlube.in/blog": /not https/,
    "ftp://marketlube.in/blog": /not https/,
    "https://www.marketlube.in/blog": /not on https:\/\/marketlube\.in/,
    "https://marketlube.in.example.com/blog": /not on/,
    "https://marketlube-redesign.vercel.app/blog": /not on/,
    "//marketlube.in/blog": /not an absolute URL/,
    "marketlube.in/blog": /not an absolute URL/,
    "https:marketlube.in/blog": /not written as/,
    "https:\\\\marketlube.in\\blog": /not written as/,
    "https://marketlube.in:8443/blog": /port or a login/,
    "https://editor@marketlube.in/blog": /port or a login/,
    "https://marketlube.in/blog#faq": /fragment/,
    "https://marketlube.in/blog#": /fragment/,
    "": /empty/,
  };
  for (const [value, reason] of Object.entries(refused)) {
    const r = checkUrl(value);
    assert.equal(r.url, undefined, `accepted ${JSON.stringify(value)}`);
    assert.match(r.reason, reason, JSON.stringify(value));
  }
});

test("paths get the site in front, the bare origin gets its slash, and duplicates go", () => {
  assert.deepEqual(checkUrl("/blog/ai-in-crm"), { url: `${S}/blog/ai-in-crm` });
  assert.deepEqual(checkUrl(S), { url: `${S}/` });
  assert.deepEqual(checkUrl(`${S}/work?type=ui-ux`), { url: `${S}/work?type=ui-ux` });
  const r = prepareUrls(["/blog", `${S}/blog`, "/", S, `${S}/`, "/ai-videos"]);
  assert.deepEqual(r.urls, [`${S}/blog`, `${S}/`, `${S}/ai-videos`]);
  assert.equal(r.duplicates, 3);
  assert.deepEqual(r.invalid, []);
});

test("--host moves every check to that host", () => {
  assert.deepEqual(checkUrl("/x", "example.org"), { url: "https://example.org/x" });
  assert.match(checkUrl(`${S}/x`, "example.org").reason, /not on https:\/\/example\.org/);
});

test("list files: CRLF, a byte-order mark, blank lines and # comments", () => {
  assert.deepEqual(listFromText("﻿/blog/a\r\n\r\n# release 21\r\n  /blog/b  \r\n/blog/c"), ["/blog/a", "/blog/b", "/blog/c"]);
});

/* ———————————————— sitemaps ———————————————— */

const index = (...children) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${children
    .map(([name, lastmod]) => `  <sitemap>\n    <loc>${S}/sitemap-${name}.xml</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n  </sitemap>`)
    .join("\n")}\n</sitemapindex>\n`;
const urlset = (...urls) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(([loc, lastmod]) => `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}\n  </url>`)
    .join("\n")}\n</urlset>\n`;
const videos = (...locs) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${locs
    .map(
      (loc) =>
        `  <url>\n    <loc>${loc}</loc>\n    <video:video>\n      <video:thumbnail_loc>${S}/ai-videos/poster.webp</video:thumbnail_loc>\n      <video:title>A film</video:title>\n      <video:content_loc>${S}/ai-videos/film.mp4</video:content_loc>\n      <video:publication_date>2026-10-05T00:00:00+05:30</video:publication_date>\n    </video:video>\n  </url>`,
    )
    .join("\n")}\n</urlset>\n`;

test("parseSitemap: index children, entities decoded, a video's content_loc is not a <loc>", () => {
  const ix = parseSitemap(index(["pages", "2026-10-08"], ["videos"]));
  assert.equal(ix.isIndex, true);
  assert.deepEqual(ix.entries, [
    { loc: `${S}/sitemap-pages.xml`, lastmod: "2026-10-08" },
    { loc: `${S}/sitemap-videos.xml`, lastmod: "" },
  ]);
  const us = parseSitemap(urlset([`${S}/work?type=ui-ux&amp;n=2`, "2026-10-07"]));
  assert.equal(us.isIndex, false);
  assert.deepEqual(us.entries, [{ loc: `${S}/work?type=ui-ux&n=2`, lastmod: "2026-10-07" }]);
  assert.deepEqual(parseSitemap(videos(`${S}/ai-videos`)).entries, [{ loc: `${S}/ai-videos`, lastmod: "" }]);
  // a broken <loc> is kept whole, so the URL checks report it
  assert.deepEqual(parseSitemap(urlset([`${S}/a ${S}/b`])).entries, [{ loc: `${S}/a ${S}/b`, lastmod: "" }]);
  // numeric entities decode; one past Unicode stays as written instead of throwing
  assert.deepEqual(parseSitemap(urlset([`${S}/caf&#233;&#x2d;&#99999999;`])).entries, [{ loc: `${S}/café-&#99999999;`, lastmod: "" }]);
});

test("K15: a page the video sitemap repeats keeps the date its own sitemap gives, so --since still finds it", async () => {
  for (const order of [["pages", "services", "case-studies", "videos"], ["videos", "pages", "services", "case-studies"]]) {
    const docs = {
      [`${S}/sitemap.xml`]: index(...order.map((n) => [n])),
      [`${S}/sitemap-pages.xml`]: urlset([`${S}/`], [`${S}/ai-videos`, "2026-10-07"], [`${S}/about`]),
      [`${S}/sitemap-services.xml`]: urlset([`${S}/services/saas-explainer-videos`, "2026-10-05"]),
      [`${S}/sitemap-case-studies.xml`]: urlset([`${S}/case-studies/bosq`, "2026-10-04"]),
      [`${S}/sitemap-videos.xml`]: videos(`${S}/ai-videos`, `${S}/services/saas-explainer-videos`, `${S}/case-studies/bosq`),
    };
    const read = [];
    const map = await sitemapUrls(S, async (u) => {
      read.push(u);
      if (!(u in docs)) throw new Error(`unexpected fetch ${u}`);
      return docs[u];
    });
    assert.equal(read.length, 5, order.join(","));
    assert.equal(map.get(`${S}/ai-videos`), "2026-10-07", order.join(","));
    assert.equal(map.get(`${S}/services/saas-explainer-videos`), "2026-10-05", order.join(","));
    assert.equal(map.get(`${S}/case-studies/bosq`), "2026-10-04", order.join(","));
    assert.equal(map.get(`${S}/about`), "");
    assert.equal(map.size, 5);
    // what `--since 2026-10-05` selects
    const since = [...map].filter(([, d]) => d && d.slice(0, 10) >= "2026-10-05").map(([u]) => u).sort();
    assert.deepEqual(since, [`${S}/ai-videos`, `${S}/services/saas-explainer-videos`]);
  }
});

test("addEntry keeps the first real lastmod, and an empty one never erases it", () => {
  const m = new Map();
  addEntry(m, "a", "");
  addEntry(m, "a", "2026-10-07");
  addEntry(m, "a", "");
  addEntry(m, "a", "2026-10-08");
  assert.equal(m.get("a"), "2026-10-07");
});

test("--from reads every child sitemap from the other origin", async () => {
  const from = "http://localhost:3999";
  const read = [];
  await sitemapUrls(from, async (u) => {
    read.push(u);
    return u.endsWith("/sitemap.xml") ? index(["pages"]) : urlset([`${S}/`]);
  });
  assert.deepEqual(read, [`${from}/sitemap.xml`, `${from}/sitemap-pages.xml`]);
});
