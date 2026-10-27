/**
 * What fills each service tile in the home services bento (art direction
 * v3). Since 30 Sep 2026 (docs/progress/work-slider-spec.md 4.4) a tile with
 * two or more pieces of real work is a relay cell: its newest work first,
 * one tile of the section changing at a time, a chip naming each client.
 * Web and E-commerce show the sites we built scrolling (from md; stills
 * below). What stays still: the seo, ui/ux, erp and it support colour words
 * (calm anchors), the app placeholder (the service is gated until two
 * shipped apps; a mobile website never stands in for an app), and the SaaS
 * videos and AI automation tiles: a poster each from the product films we
 * made for Xale CRM (their work lives outside the feed, in
 * content/showcase/saas-videos.ts).
 * SERVICE_LOOK below is the still fallback for a tile whose feed is empty.
 * `credit` names the real client shown; stock photos and colour blocks
 * never get one.
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * narrative.md 3.1 and links.md "Home"): the CRM tile is Xale CRM, still:
 * the dashboard as the product tour shows it (the film the Xale case study's
 * video chapter leads with; demo data), credited "Xale CRM, by Xale Private
 * Limited", and that credit links xale.in/platform (a file
 * look's `href`; ServicesBento draws the link). Branch Accounts leaves the
 * tile.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { ServiceSlug } from "@/content/types";
import type { ClientSite } from "@/lib/work-slides";
import { media, cldSrc, isGoneItem, type MediaKey } from "@/content/media";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { RelayCell } from "@/components/work-slider/RelayCell";
import { SiteScrollSequence } from "@/components/work-slider/SiteScrollSequence";
import type { LayerSlide } from "@/components/work-slider/relay";
import { cn } from "@/lib/cn";
import { XALE_PLATFORM } from "@/lib/xale-links";
import s from "@/components/home/services/editorial.module.css";

/** A tile's moving work, chosen on the server (ServicesBento) */
export type TileFeed = {
  /** relay slides (newest first) */
  slides?: LayerSlide[];
  /** living sites (md up) with their stills (below md) */
  sites?: ClientSite[];
  stills?: LayerSlide[];
};

export type ServiceLook =
  | { kind: "image"; media: MediaKey; credit?: string; position?: string }
  | { kind: "video"; media: MediaKey; credit?: string }
  | { kind: "photo"; src: string; alt: string; position?: string }
  /** A real screenshot in /public; `caption` is shown as-is under the tile, and links `href` (another site) when it has one */
  | { kind: "file"; src: string; alt: string; caption: string; position?: string; href?: string }
  | { kind: "word"; word: string; em: number; bg: string; bg2: string; fg: string };

/** Rendered width of each word in em (Poppins 600, -0.06em tracking) */
export const WORD_EM = {
  grow: 2.324,
  brand: 2.799,
  build: 2.273,
  seo: 1.62,
  "ui/ux": 2.326,
  "ai video": 3.524,
  "it support": 4.296,
  // e 0.617 + r 0.404 + p 0.678, less 3 × 0.06 tracking (push 25)
  erp: 1.519,
} as const;

export const SERVICE_LOOK: Record<ServiceSlug, ServiceLook> = {
  "performance-marketing": { kind: "image", media: "performanceDash" },
  "social-media-marketing": { kind: "image", media: "socialTailor", credit: "Tailor on Wheels" },
  seo: { kind: "word", word: "seo", em: WORD_EM.seo, bg: "#0a1873", bg2: "#280cf2", fg: "#4cc9ff" },
  branding: { kind: "image", media: "kursiiHero", credit: "Kursii" },
  "packaging-design": { kind: "image", media: "proteinJar", credit: "Proteinuts" },
  "video-production": { kind: "video", media: "bosqFilmRed", credit: "Bosq" },
  // the still fallback only: the tile relays the real AI film posters (TileFeed)
  "ai-video-production": { kind: "word", word: "ai video", em: WORD_EM["ai video"], bg: "#ffd23f", bg2: "#ffe066", fg: "#0b0d12" },
  // a poster of one of the ten product films we made for Xale CRM (content/showcase/saas-videos.ts)
  "saas-explainer-videos": {
    kind: "file",
    src: "/saas-videos/xale-call-audit-ai.webp",
    alt: "Xale AI answering who made the most calls this week, in a product film Marketlube made for Xale CRM",
    caption: "Made for Xale CRM",
    position: "50% 45%",
  },
  "web-development": { kind: "image", media: "hilineLaptop", credit: "Hiline" },
  "ecommerce-development": { kind: "image", media: "proteinTablet", credit: "Proteinuts" },
  "ui-ux-design": { kind: "word", word: "ui/ux", em: WORD_EM["ui/ux"], bg: "#f1ece2", bg2: "#f5f7ff", fg: "#0b0d12" },
  // Xale CRM's dashboard, the poster of the product tour our team made for it (content/showcase/saas-videos.ts:
  // recorded on the app with demo data). The crop keeps the browser bar ("app.xale.in"), the four counts, the
  // leads trend and the film's own caption, in a square tile and in the wider one from lg
  "crm-development": {
    kind: "file",
    src: "/saas-videos/xale-product-tour.webp",
    alt: "The Xale CRM dashboard on demo data: total leads, verified leads, conversions and a leads trend chart",
    caption: "Xale CRM, by Xale Private Limited",
    href: XALE_PLATFORM,
    position: "50% 66%",
  },
  "custom-software-development": {
    kind: "file",
    src: "/case-studies/reelsbuddy/projects-board.webp",
    alt: "ReelsBuddy projects board on the internal platform Marketlube built",
    // house rule (IT plan §17.0): ReelsBuddy is "a Marketlube company"
    caption: "ReelsBuddy, a Marketlube company",
    position: "0% 0%",
  },
  // push 25: a calm colour word, as ui/ux and it support (ReelsBuddy's ERP screens are the software tile's)
  "erp-development": { kind: "word", word: "erp", em: WORD_EM.erp, bg: "#ff6b2c", bg2: "#ff8f5e", fg: "#0b0d12" },
  // Xale AI, which our team built (the founder, 4 Oct 2026: "make that the proof"), in its own product film
  "ai-automation": {
    kind: "file",
    src: "/saas-videos/xale-numbers-you-can-open.webp",
    alt: "Xale AI answering a question asked by voice, with a Malayalam and English switch",
    caption: "Built by our team: Xale AI",
    position: "50% 30%",
  },
  "app-development": {
    kind: "photo",
    // Unsplash photo-1522125670776-3c7abb882bc2 (photographer unverified) — placeholder, replace with a real app shot
    src: "https://images.unsplash.com/photo-1522125670776-3c7abb882bc2",
    alt: "Hands holding a smartphone",
    position: "50% 40%",
  },
  "it-support": { kind: "word", word: "it support", em: WORD_EM["it support"], bg: "#3cd282", bg2: "#62dd9a", fg: "#0b0d12" },
};

/** The small line under a still tile: "Client: …" for client work, a file's own caption. Moving tiles carry chips instead. */
export function serviceCredit(slug: ServiceSlug, moving = false): string | undefined {
  if (moving) return undefined;
  const look = SERVICE_LOOK[slug];
  if (look.kind === "file") return look.caption;
  return (look.kind === "image" || look.kind === "video") && look.credit ? `Client: ${look.credit}` : undefined;
}

/** Where a still tile's credit links, when it does (the CRM tile's, to xale.in/platform): another site, in a new tab */
export function serviceCreditHref(slug: ServiceSlug, moving = false): string | undefined {
  if (moving) return undefined;
  const look = SERVICE_LOOK[slug];
  return look.kind === "file" ? look.href : undefined;
}

/** A flat colour block with one big lowercase word, sized to its box */
export function WordBlock({
  word,
  em,
  bg,
  bg2,
  fg,
  as: Tag = "span",
}: {
  word: string;
  em: number;
  bg: string;
  bg2?: string;
  fg: string;
  as?: "span" | "h3";
}) {
  return (
    <span className={s.word} style={{ "--bg": bg, "--bg2": bg2, "--fg": fg, "--em": em } as CSSProperties}>
      {/* words with a descender (grow, it support, ui/ux) sit higher, or the tile edge slices the tail */}
      <Tag className={s.wordText} style={/[gjpqy,/]/.test(word) ? { bottom: "0.14em" } : undefined}>
        {word}
      </Tag>
    </span>
  );
}

export function ServiceVisual({ slug, sizes, feed }: { slug: ServiceSlug; sizes: string; feed?: TileFeed }) {
  if (feed?.sites?.length) {
    return (
      <>
        {/* md up: the sites we built, one scrolling at a time in the section (no hover zoom on a scrolling page) */}
        <span className={cn(s.fillAbs, s.fromMd)}>
          <SiteScrollSequence sites={feed.sites} sizes={sizes} aspect="fill" frame="bare" />
        </span>
        {feed.stills?.length ? (
          <span className={cn(s.zoom, s.belowMd)}>
            <RelayCell slides={feed.stills} sizes={sizes} decorative />
          </span>
        ) : null}
      </>
    );
  }
  if (feed?.slides?.length) {
    return (
      <span className={s.zoom}>
        <RelayCell slides={feed.slides} sizes={sizes} decorative />
      </span>
    );
  }
  const look = SERVICE_LOOK[slug];
  switch (look.kind) {
    case "word":
      return <WordBlock word={look.word} em={look.em} bg={look.bg} bg2={look.bg2} fg={look.fg} />;
    case "video":
      return (
        <span className={s.zoom}>
          <InViewVideo id={look.media} width={480} />
        </span>
      );
    case "photo":
    case "file":
      return (
        <span className={s.zoom}>
          <Image src={look.src} alt={look.alt} fill sizes={sizes} style={{ objectPosition: look.position }} />
        </span>
      );
    default: {
      const item = media[look.media];
      return (
        <span className={s.zoom}>
          <Image src={cldSrc(item)} alt={isGoneItem(item) ? "" : item.alt} fill sizes={sizes} style={{ objectPosition: look.position }} />
        </span>
      );
    }
  }
}
