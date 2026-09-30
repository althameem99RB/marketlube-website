/**
 * What fills each service tile in the home services bento (art direction
 * v3): real Marketlube work first, one reel (the section's only video), a
 * flat colour block with one big word where a picture wouldn't be honest,
 * a natural Unsplash placeholder where we have no real asset yet, and real
 * screenshots of software we built (`file`).
 * `credit` names the real client shown; a `file` carries its own caption
 * (e.g. our own product); stock photos and colour blocks never get one.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { ServiceSlug } from "@/content/types";
import { media, cldSrc, type MediaKey } from "@/content/media";
import { InViewVideo } from "@/components/ui/InViewVideo";
import s from "@/components/home/services/editorial.module.css";

export type ServiceLook =
  | { kind: "image"; media: MediaKey; credit?: string; position?: string }
  | { kind: "video"; media: MediaKey; credit?: string }
  | { kind: "photo"; src: string; alt: string; position?: string }
  /** A real screenshot in /public; `caption` is shown as-is under the tile */
  | { kind: "file"; src: string; alt: string; caption: string; position?: string }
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
} as const;

export const SERVICE_LOOK: Record<ServiceSlug, ServiceLook> = {
  "performance-marketing": { kind: "image", media: "performanceDash" },
  "social-media-marketing": { kind: "image", media: "socialTailor", credit: "Tailor on Wheels" },
  seo: { kind: "word", word: "seo", em: WORD_EM.seo, bg: "#0a1873", bg2: "#280cf2", fg: "#4cc9ff" },
  branding: { kind: "image", media: "kursiiHero", credit: "Kursii" },
  "packaging-design": { kind: "image", media: "proteinJar", credit: "Proteinuts" },
  "video-production": { kind: "video", media: "kursiiReelRed", credit: "Kursii" },
  // No real AI films on file yet: a colour block, never a stand-in shot
  "ai-video-production": { kind: "word", word: "ai video", em: WORD_EM["ai video"], bg: "#ffd23f", bg2: "#ffe066", fg: "#0b0d12" },
  "web-development": { kind: "image", media: "hilineLaptop", credit: "Hiline" },
  "ecommerce-development": { kind: "image", media: "proteinTablet", credit: "Proteinuts" },
  "ui-ux-design": { kind: "word", word: "ui/ux", em: WORD_EM["ui/ux"], bg: "#f1ece2", bg2: "#f5f7ff", fg: "#0b0d12" },
  "crm-development": { kind: "image", media: "accoundingsDash", credit: "Branch Accounts CRM" },
  "custom-software-development": {
    kind: "file",
    src: "/case-studies/reelsbuddy/projects-board.webp",
    alt: "ReelsBuddy projects board on the internal platform Marketlube built",
    caption: "Our own product: ReelsBuddy",
    position: "0% 0%",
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

/** The small line under a tile: "Client: …" for client work, a file's own caption */
export function serviceCredit(slug: ServiceSlug): string | undefined {
  const look = SERVICE_LOOK[slug];
  if (look.kind === "file") return look.caption;
  return (look.kind === "image" || look.kind === "video") && look.credit ? `Client: ${look.credit}` : undefined;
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
      <Tag className={s.wordText}>{word}</Tag>
    </span>
  );
}

export function ServiceVisual({ slug, sizes }: { slug: ServiceSlug; sizes: string }) {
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
          <Image src={cldSrc(item)} alt={item.alt} fill sizes={sizes} style={{ objectPosition: look.position }} />
        </span>
      );
    }
  }
}
