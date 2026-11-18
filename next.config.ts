import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
// Relative import on purpose (no path aliases while the config loads)
import { CANONICAL_HOST, computeIsLive } from "./src/lib/env";

// Review / preview deployments must never be indexed. ONE switch for the
// whole site (src/lib/env.ts): live = VERCEL_ENV "production" and no
// NOINDEX=1. The public review copy (marketlube-redesign.vercel.app) runs
// production with NOINDEX=1, so it stays noindex; previews and local builds
// are never live. NB: a production deploy anywhere other than Vercel must
// set VERCEL_ENV=production.
const IS_LIVE = computeIsLive(process.env);
const NOINDEX = !IS_LIVE;
const PROD = process.env.NODE_ENV === "production";
const NOINDEX_HEADER = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

// The software pillar's rename (BRIEF A10) redirects the old slug only once
// the new slug exists in services.ts, so the pillar can never be redirected
// into a 404 while the rename is in flight.
const SOFTWARE_RENAMED = (() => {
  try {
    return fs.readFileSync(path.resolve("src/content/services.ts"), "utf8").includes('slug: "custom-software-development"');
  } catch {
    return false;
  }
})();

/*
 * Browser caching for /public media (Vercel's default is max-age=0,
 * must-revalidate: every repeat view re-checked every screenshot, logo and
 * MP4). These paths carry no content hash, so no `immutable`: a day fresh,
 * then up to a month served stale while it revalidates in the background
 * (the stale copy shows at once; the check is a cheap 304). A file replaced
 * under the same name reaches returning visitors within a day.
 * A day, not a week (18 Nov 2026): the rule matches by path, so a 404 for a
 * media path carries it too, and a browser that once got a 404 for a picture
 * kept the broken picture for a week. lib/img-guard.ts retries such a
 * picture once under a fresh URL as well.
 * Hashed assets (/_next/static: JS, CSS, next/font files) are already
 * `max-age=31536000, immutable` from Next and can't be overridden.
 */
const MEDIA_CACHE = "public, max-age=86400, stale-while-revalidate=2592000";
const SMALL_CACHE = "public, max-age=86400, stale-while-revalidate=604800";
// film: the brand film (+ its .vtt captions); team: the Onam 2026 reel and photos;
// saas-videos: the ten Xale product films, their previews, posters and captions (release 16);
// samples: the labelled sample screens of the IT pages (push 25); demos and concept-builds: the concept builds' static sites and their write-up screenshots (27 Oct 2026)
const MEDIA_DIRS = "case-studies|work|clients|ai-videos|film|team|saas-videos|samples|demos|concept-builds|_img";
const MEDIA_EXT = "webp|png|jpg|jpeg|avif|gif|svg|mp4|webm|woff2|vtt";

/*
 * The video editor service (18 Oct 2026): marketlube.in/videoeditor is its own Vercel project,
 * marketlube-videoeditor (~/marketlube-video/videoeditor/web, basePath "/videoeditor"), proxied here.
 * It is password gated and sends its own noindex header; the header rule below repeats it so the
 * path can never be indexed even if that app's header changes. No page on this site links to it.
 */
const VIDEOEDITOR_ORIGIN = "https://marketlube-videoeditor.vercel.app";

/*
 * React Compiler: deliberately NOT enabled yet. ContactForm calls
 * react-hook-form's watch(), which the compiler memoises into stale values
 * (documented incompatibility). Once that form uses useWatch() or opts out
 * with "use no memo", install babel-plugin-react-compiler and add
 * `reactCompiler: PROD` (production-only keeps Babel out of the shared dev server).
 */
const nextConfig: NextConfig = {
  // A stray lockfile in the home directory made Turbopack treat ~ as the
  // workspace root (slow compiles, memory-threshold restarts). Pin it.
  turbopack: {
    root: path.resolve("."),
    // motion/react's entry does `import * as fm from "framer-motion"` and reads
    // fm.motion at module level, which drags the full-feature <motion>
    // component (drag + layout projection ≈ 25 KB gz) into every page even
    // though we only use m + async LazyMotion. framer-motion's own barrel is
    // side-effect free and tree-shakes; same exports, same version (12.x).
    resolveAlias: { "motion/react": "framer-motion" },
  },
  // Keep the review surface clean (no floating "N" / "Compiling…" badge)
  devIndicators: false,
  // Dev on an 8 GB machine: cap Turbopack's in-memory cache (it evicts to the
  // filesystem cache instead of growing past ~4 GB and pushing the Mac into swap)
  experimental: { turbopackMemoryLimit: 1536 * 1024 * 1024 },
  poweredByHeader: false,
  // A client deck's downloads are read from private/ (served only through its download route, with noindex),
  // so that route's function must carry the folder
  outputFileTracingIncludes: {
    "/proposal/zajel/files/[file]": ["./private/proposals/zajel/**"],
    "/proposal/jaibharath/files/[file]": ["./private/proposals/jaibharath/**"],
  },
  // Strip console.log/info/debug from production bundles (keep error + warn)
  compiler: {
    removeConsole: PROD ? { exclude: ["error", "warn"] } : false,
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Largest srcset candidate 2048w (drops 3840w): full-bleed images on a
    // 2×/4K desktop no longer pull 4K-wide files nobody can see the difference in
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Next's defaults plus 480: a 200 to 240 px tile on a 2x screen asks for 480, not 640
    // (with the 480 variant in scripts/gen-image-variants.mjs, at most about 2x its CSS width)
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480],
  },
  async headers() {
    return [
      // Not live: every response says noindex, on custom domains too
      ...(NOINDEX ? [{ source: "/:path*", headers: NOINDEX_HEADER }] : []),
      // Live: only the canonical host may be indexed. If the live deployment
      // is also reachable on a *.vercel.app alias (the review project
      // promoted to production), those hosts still say noindex (A6).
      ...(IS_LIVE
        ? [{ source: "/:path*", missing: [{ type: "host" as const, value: CANONICAL_HOST }], headers: NOINDEX_HEADER }]
        : []),
      // The video editor service (proxied below): never indexed, on any host
      // Search Console (18 Nov 2026): 153 build files (/_next/static: JS, CSS and fonts, many with ?dpl=) and 30
      // share images (opengraph-image) were listed under "Crawled - currently not indexed". They are not pages:
      // the header files them as excluded. robots.txt must NOT block /_next/: Googlebot needs those files to render
      // every page, and noindex never stops a crawler (or a WhatsApp or LinkedIn preview) from fetching a file
      { source: "/_next/static/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/:path*/:file(opengraph-image|twitter-image)", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/videoeditor", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/videoeditor/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      // The private Xale investor deck (/xale/pitchdeck, password gated): never indexed, on every host
      { source: "/xale/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      // Client proposals (src/app/proposal): open to anyone with the link, never indexed on any host, linked from no page
      { source: "/proposal", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      { source: "/proposal/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
      // The concept builds' live demos (27 Oct 2026): static sites for fictional brands, labelled on every page and
      // never indexed on any host; only their write-ups at /projects/<slug> are (docs/research/gcc-web-2026-10-27)
      { source: "/demos/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // the website portfolio's PDF: a download for the page's visitors, not a search result of its own
      { source: "/website-portfolio/marketlube-website-portfolio.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/projects/:slug([a-z0-9-]+)/live", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Media folders: files only (the extension), never the /work or
      // /case-studies pages that share the folder names
      {
        source: `/:dir(${MEDIA_DIRS})/:path*\\.(${MEDIA_EXT})`,
        headers: [{ key: "Cache-Control", value: MEDIA_CACHE }],
      },
      // Root files: brand icons, JSON-LD logo, grain texture
      {
        source: "/:file(logo|noise|icon-192|icon-512|icon-maskable-512)\\.png",
        headers: [{ key: "Cache-Control", value: SMALL_CACHE }],
      },
      // A proposal's PDF is a copy of its page's text (public/proposals/<slug>.pdf, linked from the page): the Link
      // header names the page as its canonical, so a search engine files the PDF under the page, not beside it
      // (review round 1, 11 Oct 2026). The files themselves are unchanged
      {
        source: "/proposals/:slug([a-z0-9-]+)\\.pdf",
        headers: [{ key: "Link", value: `<https://${CANONICAL_HOST}/proposals/:slug>; rel="canonical"` }],
      },
    ];
  },
  async rewrites() {
    return [
      // Width variants (scripts/gen-image-variants.mjs + src/lib/image-loader.ts):
      // a width with no generated file falls back to the original. afterFiles,
      // so real variants in public/_img are served first.
      { source: "/_img/:w(\\d+)/:path+", destination: "/:path+" },
      // A concept build's live demo: public/demos/<slug>/index.html, shown at /projects/<slug>/live (27 Oct 2026)
      { source: "/projects/:slug([a-z0-9-]+)/live", destination: "/demos/:slug/index.html" },
      // The video editor service, its own Vercel project (see VIDEOEDITOR_ORIGIN)
      { source: "/videoeditor", destination: `${VIDEOEDITOR_ORIGIN}/videoeditor` },
      { source: "/videoeditor/:path*", destination: `${VIDEOEDITOR_ORIGIN}/videoeditor/:path*` },
      // Client navigations to its root arrive here renamed to /videoeditor.rsc (or .prefetch.rsc), which neither
      // rule above matches (measured 18 Oct: 404 through marketlube.in, 200 on the app itself with the RSC header)
      { source: "/videoeditor.rsc", destination: `${VIDEOEDITOR_ORIGIN}/videoeditor` },
      { source: "/videoeditor.prefetch.rsc", destination: `${VIDEOEDITOR_ORIGIN}/videoeditor` },
    ];
  },
  async redirects() {
    return [
      // Canonical host is the apex (SEO-PRACTICES §5.3). Vercel's domain
      // redirect should catch www first; this 308 is the safety net so a
      // missed setting can never serve duplicates on www (BRIEF A14).
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${CANONICAL_HOST}` }],
        destination: `https://${CANONICAL_HOST}/:path*`,
        permanent: true,
      },
      // marketlube.in/proposal opens the current client deck (ZAJEL, 6 Nov 2026). Temporary: the next client's
      // deck will sit beside it at /proposal/<client>
      { source: "/proposal", destination: "/proposal/zajel", permanent: false },
      // Page 1 of the blog is the /blog index itself (A14)
      { source: "/blog/page/1", destination: "/blog", permanent: true },
      // Software pillar renamed before launch (BRIEF A10). Never indexed, but
      // the review link was shared, so the old slug still lands somewhere.
      ...(SOFTWARE_RENAMED
        ? [
            {
              source: "/services/portal-development",
              destination: "/services/custom-software-development",
              permanent: true,
            },
          ]
        : []),
      // The words clients use for the portfolio (docs/SEO-STRATEGY.md)
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/portfolio/:path*", destination: "/work", permanent: true },
      { source: "/works", destination: "/work", permanent: true },
      // "/projects" no longer redirects to /work: it is the concept builds' hub since 27 Oct 2026
      { source: "/results", destination: "/work", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      // Phase-1 URLs retired in the redesign
      { source: "/digital-marketing-agency-calicut", destination: "/", permanent: true },
      {
        source: "/services/lead-management-software",
        destination: "/services/crm-development",
        permanent: true,
      },
      // Retired 30 Sep 2026: every chair film on the Kursii "product films" page is Bosq's
      // (each ends on the BOSQ logo card), so its nearest equivalent is the Bosq case study
      { source: "/work/kursii-product-films", destination: "/case-studies/bosq", permanent: true },
      // Renamed 30 Sep 2026 (Phase B N13b): Evergreen's engagement is videos, ads, print and a
      // Google Workspace setup with no brand identity work, so the slug no longer says "brand"
      { source: "/work/evergreen-brand-print", destination: "/work/evergreen-video-ads-print", permanent: true },
    ];
  },
};

export default nextConfig;
