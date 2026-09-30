/**
 * One page from a brand book: a link to the full image (the Lightbox takes
 * over the click with JS; no-JS opens the picture), a small-radius frame at
 * the page's own ratio, an optional quiet caption. Hover: 1.03 zoom in
 * 220 ms. `parallax` adds the desktop-only CSS scroll parallax to the image.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { BrandPage } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import s from "./brand.module.css";

export function BookPage({
  page,
  index,
  sizes,
  className,
  frameClassName,
  captionClassName,
  caption = true,
  preload = false,
  parallax,
  enter = "rise",
  style,
}: {
  page: BrandPage;
  /** position in the study's lightbox list */
  index: number;
  sizes: string;
  className?: string;
  frameClassName?: string;
  captionClassName?: string;
  caption?: boolean;
  preload?: boolean;
  /** parallax travel in px (desktop, motion-OK only) */
  parallax?: number;
  /** entrance: rise (fade + 18 px), unveil (clip from the bottom), wipe (logo), none */
  enter?: "rise" | "unveil" | "wipe" | "none";
  style?: CSSProperties;
}) {
  const frameEnter = enter === "unveil" ? s.unveil : enter === "wipe" ? s.wipe : undefined;
  return (
    <figure className={cn(enter === "rise" && s.rise, className)} style={style}>
      <a
        href={page.src}
        data-bs-lb={index}
        className={cn(
          s.hover,
          frameEnter,
          "relative block overflow-hidden rounded-[8px] bg-bg-2 ring-1 ring-white/10 focus-visible:outline-offset-2",
          frameClassName,
        )}
        style={{ aspectRatio: `${page.width}/${page.height}` }}
      >
        <span className={cn(s.zoom, "absolute inset-0 block")}>
          <Image
            src={page.src}
            alt={page.caption}
            fill
            sizes={sizes}
            preload={preload}
            className={cn("object-cover", parallax ? s.par : undefined)}
            style={parallax ? ({ "--par": `${parallax}px` } as CSSProperties) : undefined}
          />
        </span>
      </a>
      {caption ? (
        <figcaption className={cn("mt-2.5 text-pretty text-[0.8125rem] leading-snug text-fg-3", captionClassName)}>
          {page.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
