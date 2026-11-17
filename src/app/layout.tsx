import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PERF_LITE_SCRIPT } from "@/components/motion/perf";
import { IMG_GUARD_SCRIPT } from "@/lib/img-guard";
import { OffscreenPause } from "@/components/motion/OffscreenPause";
import { FilmViewerHost } from "@/components/film/FilmViewerHost";
import { Header, type NavIndustry, type NavMarket, type NavService } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppPill } from "@/components/layout/WhatsAppPill";
import { JsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/analytics/Analytics";
import { siteGraph, SITE_URL } from "@/lib/seo";
import { IS_LIVE } from "@/lib/env";
import { industryIndexable, locationIndexable, serviceIndexable } from "@/lib/gates";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";
import "./globals.css";
// Global on purpose (r3-D-1): CSS that almost every route uses, kept out of CSS modules so
// Turbopack does not merge every page's module CSS into one render-blocking file
import "@/components/work-slider/work-slider.css";
import "@/components/work-slider/site-scroll.css";
import "@/components/sections/cta.css";
import "@/components/blog/cover.css";
import "@/components/blog/rise.css";

/**
 * The work sliders rotate daily (a seed from the date in India, newest work
 * first: src/lib/work-slides.ts). Every route is statically generated, then
 * regenerated at most once a day in the background, so the rotation moves
 * and fresh work ages out with no deploy; a deploy re-renders everything at
 * once (docs/progress/work-slider-spec.md 4.1). Delete this line to rotate
 * on deploys only.
 */
export const revalidate = 86400;

// Poppins is static (not variable): each weight is its own file, and every
// weight listed here is preloaded on every page. Only what the site uses:
// 400 body · 500 UI · 600 display · 700 <strong>/<b> (bolder) + a few labels.
// adjustFontFallback sizes the Arial fallback to Poppins' metrics, so the
// swap doesn't shift layout (or ScrollTrigger positions).
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true, // system stack after it lives in globals.css (--font-sans)
  variable: "--font-poppins",
});

/** Search Console / Bing ownership tags, only when their env values are set */
const GSC = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();
const BING = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Marketing Agency in Calicut (Kozhikode) | Marketlube",
    template: "%s | Marketlube",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: "en_IN", type: "website" },
  // Live site only (src/lib/env.ts). Every other deployment is noindex,
  // nofollow here AND in the X-Robots-Tag header (next.config.ts). Pages
  // below their proof gate override this with noindex, follow (a child's
  // robots replaces this one whole). Indexable pages allow large image
  // previews and full snippets and video previews (SEO-V2 §5.1 #8a): without
  // max-image-preview:large Google may show only small thumbnails, and
  // Discover needs it.
  robots: IS_LIVE
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
    : { index: false, follow: false },
  formatDetection: { telephone: false },
  ...(GSC || BING
    ? {
        verification: {
          ...(GSC ? { google: GSC } : {}),
          ...(BING ? { other: { "msvalidate.01": BING } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#04060e",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Slim nav payloads — the client header never ships full content data.
  // Gated services (app development until 2 shipped apps, BRIEF A11) stay out of the nav.
  const navServices: NavService[] = services.filter(serviceIndexable).map(({ slug, name, pillar }) => ({ slug, name, pillar }));
  // Industries and markets held out of Google stay out of the menus and the phone sheet too, and return by
  // themselves the day they pass their gate (SpiderWorks plan 24b-2, D53k; the location city names label the
  // markets, and the header keeps no list of its own)
  const navIndustries: NavIndustry[] = industries.filter((i) => industryIndexable(i.slug)).map(({ slug, name }) => ({ slug, name }));
  const navMarkets: NavMarket[] = locations.filter(locationIndexable).map((l) => ({ href: `/${l.slug}`, label: l.city }));
  // The menus' real work is not in the page: the header fetches /nav-previews.json on the first
  // menu intent (src/app/nav-previews.json/route.ts)

  return (
    // suppressHydrationWarning: the inline script below may add data-perf to
    // <html> before hydration (one level deep only — children still checked)
    <html lang="en-IN" className={poppins.variable} suppressHydrationWarning>
      <head>
        {/* Flag low-end devices before first paint (see components/motion/perf.ts) */}
        <script dangerouslySetInnerHTML={{ __html: PERF_LITE_SCRIPT }} />
        {/* A failed picture of ours gets one fresh try, then its tile's colour, never a broken icon (lib/img-guard.ts) */}
        <script dangerouslySetInnerHTML={{ __html: IMG_GUARD_SCRIPT }} />
        <noscript>
          <style>{`[data-split],[data-reveal]{visibility:visible!important;opacity:1!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          data-skip-link=""
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        {/* Consent banner + analytics runtime (live site only). Straight after the skip link:
            the banner is fixed, so its DOM spot only sets the Tab and reading order, and it
            needs neither MotionProvider nor SmoothScroll */}
        <Analytics />
        {/* The one entity graph: organization, website, Calicut office, founders (fixed @ids) */}
        <JsonLd data={siteGraph()} />
        <MotionProvider>
          <SmoothScroll>
            <Header services={navServices} industries={navIndustries} markets={navMarkets} />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppPill />
            <OffscreenPause />
            {/* every film on the site opens here (its chunk loads on the first press of a film) */}
            <FilmViewerHost />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
