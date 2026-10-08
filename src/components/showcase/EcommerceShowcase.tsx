/**
 * "Stores we've built": the e-commerce showcase band (mounted on
 * /services/ecommerce-development as #stores).
 *
 * Real stores come first, each on a flat panel in its own colour:
 *   xl (12 cols)  three stores [5][4][3]; two stores [6][6]
 *   md (6 cols)   three stores [6] / [3][3]; two stores [3][3]
 *   phones        a swipe row
 * Today two stores (Furnixr, Proteinuts): The Healthy Sugar Company's
 * WooCommerce store left the band on 7 Oct 2026, as it is not our build
 * (content/showcase/ecommerce.ts).
 * Live stores link out ("Visit store ↗", new tab) and the whole card is the
 * hit area; each store's home page scrolls by itself in its browser window,
 * one store at a time (work-slider SiteScroll, one group), and the store
 * under the pointer or keyboard focus scrolls at once while the others hold
 * (the scroll engine; the whole card is the window's hover and focus area,
 * data-relay-hold, since its link's hit area covers the window). A store
 * without a capture keeps the hover scroll. A live store with a
 * project page also carries a small internal "Project page" link beside it
 * (service ↔ project both ways, PRACTICES §3). A store without a live link
 * points to its project page. Then, on the review copy only, a
 * compact row of concept stores, each tagged "Concept" (none on the live
 * site: concepts never ship to production). Server component; only
 * <Reveal> runs on the client.
 *
 * Phones (< 640 px): the live stores stay a swipe row and the concept row
 * folds under a "See concept stores" row (native <details>, still in the
 * HTML, still headed "Concept stores" and tagged "Concept"). From 640 px up
 * it is always open and the row is hidden, so tablets and desktop are as
 * they were.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { conceptStores, realStores, type RealStore } from "@/content/showcase/ecommerce";
import { captureFor, siteProps, type ClientSite } from "@/lib/work-slides";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import { MotionControl, MotionGroup } from "@/components/work-slider/MotionGroup";
import { cn } from "@/lib/cn";
import { StoreStage } from "./Frames";
import { ConceptRow } from "./ConceptRow";
import s from "./showcase.module.css";

const SPANS = [s.span0, s.span1, s.span2];
/** Two stores take half the row each (no empty columns beside the second) */
const HALF = [s.half, s.half];

/** next/image `sizes` per card position: [browser window, phone, photo] */
const SIZES: [string, string, string][] = [
  ["(min-width: 1280px) 390px, (min-width: 768px) 70vw, 72vw", "(min-width: 768px) 140px, 100px", "(min-width: 768px) 90vw, 100vw"],
  ["(min-width: 1280px) 310px, (min-width: 768px) 36vw, 72vw", "(min-width: 768px) 110px, 100px", "(min-width: 768px) 45vw, 100vw"],
  ["(min-width: 1280px) 230px, (min-width: 768px) 36vw, 72vw", "(min-width: 768px) 110px, 100px", "(min-width: 1280px) 310px, (min-width: 768px) 45vw, 100vw"],
];

/** …and for two stores, half the row each: [browser window, phone, photo] */
const SIZES_HALF: [string, string, string] = [
  "(min-width: 1280px) 500px, (min-width: 768px) 36vw, 72vw",
  "(min-width: 1280px) 150px, (min-width: 768px) 120px, 100px",
  "(min-width: 1280px) 670px, (min-width: 768px) 45vw, 100vw",
];

/** The store's own living capture (captureFor applies the gates), when the manifest has one */
function capture(store: RealStore): ClientSite | undefined {
  const c = captureFor({ project: store.href?.replace(/^\/work\//, "") });
  return c ? siteProps(c, "desktop", { alt: true }) : undefined;
}

function StoreCard({ store, n, half }: { store: RealStore; n: number; half: boolean }) {
  const live = Boolean(store.url);
  const style = { "--panel": store.palette.panel } as CSSProperties;

  return (
    // the whole card is its window's hover and focus area (the link's hit area covers the frame)
    <article className={s.card} style={style} data-relay-hold="">
      <StoreStage store={store} sizes={half ? SIZES_HALF : (SIZES[n] ?? SIZES[2])} live={capture(store)} />
      <div className={s.caption}>
        <p className={s.meta}>
          <span aria-hidden className={s.swatch} />
          <span className="text-fg-2">{live ? "Live store" : "Client store"}</span>
          <span aria-hidden>·</span>
          <span>{store.scope}</span>
        </p>
        <h3 className={s.name}>{store.name}</h3>
        <p className={s.line}>{store.line}</p>
        <div className={s.foot}>
          <span>
            {store.platform} · {store.market}
          </span>
          {store.url ? (
            <span className={s.actions}>
              {store.href && (
                <Link href={store.href} className={s.pageLink}>
                  Project page
                  <span className="sr-only">: {store.name}</span>
                </Link>
              )}
              <a href={store.url} target="_blank" rel="noopener" className={s.link}>
                Visit store
                <span aria-hidden className={s.nudgeUp}>
                  ↗
                </span>
                <span className="sr-only">: {store.name} (opens in a new tab)</span>
              </a>
            </span>
          ) : store.href ? (
            <Link href={store.href} className={s.link}>
              See the project
              <span aria-hidden className={s.nudge}>
                →
              </span>
              <span className="sr-only">: {store.name}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function EcommerceShowcase({ id = "stores", className }: { id?: string; className?: string }) {
  const titleId = `${id}-title`;
  const half = realStores.length === 2;

  return (
    <section id={id} aria-labelledby={titleId} className={cn(s.root, "container-x section-y", className)}>
      <MotionGroup>
      <div className={s.head}>
        <div className={s.headTitle}>
          <p className={s.kicker}>E-commerce</p>
          <h2 id={titleId} className="mt-3 max-w-[14ch] text-balance text-display-l text-fg">
            Stores we&rsquo;ve built.
          </h2>
        </div>
        <div className={s.headLead}>
          <p>Shops we designed and built for D2C brands.</p>
          <p className={s.hint}>
            Each store&rsquo;s home page scrolls by itself, one at a time.{" "}
            <MotionControl label="the store pages" className="ml-2 align-middle" />
          </p>
        </div>
      </div>

      <SiteScrollGroup mode="relay">
        <Reveal as="ul" stagger={0.08} className={s.stores}>
          {realStores.map((store, n) => (
            <li key={store.slug} className={cn("min-w-0", (half ? HALF[n] : SPANS[n]) ?? s.span2)}>
              <StoreCard store={store} n={n} half={half} />
            </li>
          ))}
        </Reveal>
      </SiteScrollGroup>
      </MotionGroup>

      {/* Concepts are review-only: conceptStores is empty on the live site (BRIEF A1), and so is this fold */}
      {conceptStores.length > 0 && (
        <Disclosure
          summary="See concept stores"
          summaryOpen="Hide concept stores"
          openFrom="sm"
          className="border-b-0 max-sm:mt-8"
          summaryClassName="border-y border-line group-open/dis:border-b-0 supports-[selector(::details-content)]:sm:hidden"
          contentClassName="pb-0 max-sm:[&>div]:mt-0!"
        >
          <ConceptRow id={`${id}-concepts`} />
        </Disclosure>
      )}
    </section>
  );
}
