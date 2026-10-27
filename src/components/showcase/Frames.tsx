/**
 * Plain device frames for real store captures (no glass, no glow).
 *
 * BrowserFrame: a light window bar (three grey dots, the domain) over a
 * viewport. The tall capture inside scrolls on hover or focus (CSS only, see
 * showcase.module.css); with a `live` capture the window is a SiteScroll
 * instead: scrolling by itself, one store at a time, and at once under the
 * pointer or keyboard focus. PhoneFrame: a black bezel around a phone capture.
 * StoreStage: a store's flat colour panel with the browser window bleeding
 * off its bottom edge and the phone overlapping on the left. A store without
 * raw captures shows its real-work photo instead. `decorative` empties the
 * alt text when the stage sits inside a link that already names the store.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { Media } from "@/components/ui/Media";
import { SiteScroll } from "@/components/work-slider/SiteScroll";
import { cldSrc, isGoneItem, media } from "@/content/media";
import type { RealStore, StoreShot } from "@/content/showcase/ecommerce";
import type { ClientSite } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import s from "./showcase.module.css";

export function BrowserFrame({
  shot,
  domain,
  sizes,
  className,
  decorative = false,
}: {
  shot: StoreShot;
  domain?: string;
  sizes: string;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div className={cn(s.browser, className)}>
      <div className={s.bar} aria-hidden>
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        {domain && <span className={s.url}>{domain}</span>}
      </div>
      <div className={s.viewport}>
        <div className={s.shift}>
          <div className={s.track}>
            <Image
              src={shot.src}
              alt={decorative ? "" : shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={sizes}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhoneFrame({
  shot,
  sizes,
  className,
  decorative = false,
}: {
  shot: StoreShot;
  sizes: string;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div className={cn(s.phone, className)}>
      <div className={s.screen}>
        <Image src={shot.src} alt={decorative ? "" : shot.alt} fill sizes={sizes} />
      </div>
    </div>
  );
}

/**
 * `sizes` hints: [browser window, phone, full-panel photo].
 * `live`: the store's own capture (captureFor({ project }) in
 * src/lib/work-slides.ts, chosen on the server) scrolls by itself in the
 * browser window, in the surrounding SiteScrollGroup (one at a time), and
 * scrolls at once while the card is hovered or keyboard focused, whoever's
 * turn it is (the engine's rule for every living frame, scroll-motion.ts
 * hotStage; founder, 2 Oct 2026); the phone stays still. Without it, the
 * window keeps today's tall shot that scrolls on hover.
 */
export function StoreStage({
  store,
  compact = false,
  decorative = false,
  sizes,
  live,
}: {
  store: RealStore;
  compact?: boolean;
  decorative?: boolean;
  sizes: [browser: string, phone: string, photo: string];
  live?: ClientSite;
}) {
  const style = { "--panel": store.palette.panel } as CSSProperties;
  const item = store.media ? media[store.media] : undefined;

  return (
    <div className={cn(s.stage, compact && s.sm)} style={style}>
      {store.desktop ? (
        <>
          {live ? (
            <SiteScroll
              site={{ ...live, domain: store.domain ?? live.domain }}
              frame="browser"
              aspect="parent"
              bleed
              sizes={sizes[0]}
              alt={!decorative}
              className={s.live}
            />
          ) : (
            <BrowserFrame shot={store.desktop} domain={store.domain} sizes={sizes[0]} decorative={decorative} />
          )}
          {store.mobile && <PhoneFrame shot={store.mobile} sizes={sizes[1]} decorative={decorative} />}
        </>
      ) : store.media && item ? (
        <span className={s.photo}>
          {item.kind === "image" ? (
            <Image
              src={cldSrc(item)}
              alt={decorative || isGoneItem(item) ? "" : item.alt}
              fill
              sizes={sizes[2]}
              className="object-cover"
            />
          ) : (
            <Media id={store.media} sizes={sizes[2]} />
          )}
        </span>
      ) : null}
    </div>
  );
}
