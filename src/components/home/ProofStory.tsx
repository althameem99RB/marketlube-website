/**
 * Home · "From the house of Marketlube" — proof, not promises.
 * Two products built by the team behind Marketlube (Xale CRM, ReelsBuddy)
 * as big pairs: the real screen beside a flat colour tile carrying the
 * big-type proof (a checked ranking or a dashboard count, with its source).
 * Then client proof in two compact rows: Clarix (built + ranked) and ZAJEL
 * (UAE, in progress). On the live site ZAJEL is left out until its written
 * permission is recorded (components/case-studies/linkable), and the next
 * live client story (TasHeel's checked follower count) takes its row so the
 * md+ grid stays even. Every entry links to its /case-studies page.
 * Last, the live stores we built (content/showcase/ecommerce realStores,
 * max 3), each linking to /services/ecommerce-development#stores. They were
 * a separate home strip (EcommerceStrip); merged in here so the home keeps
 * one proof run and fits its phone length budget (mobile plan §3.3).
 *
 * One list for every width (mobile plan §8: one DOM):
 *   md+     a 6-column grid: the house pair (3 + 3), an "And for clients"
 *           rule, the two client rows (3 + 3), a "Stores we've built" rule
 *           with its link, then three store tiles (2 + 2 + 2).
 *   phones  one swipe rail of every card (the rules fold away; each card
 *           says what it is: "Product", "A Marketlube company", "Client",
 *           "Store we built"), with the shared rail progress bar.
 *
 * Server component; the only JS is <InView> arming a one-off CSS entrance
 * and the rail's progress bar (SwipeRailControls, phones only).
 * Honesty: checked vs reported rankings are labelled (content/case-studies).
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { InView } from "@/components/case-studies/InView";
import { StoreStage } from "@/components/showcase/Frames";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { getCaseStudy, homeProof, type CaseStudySlug, type HomeProofItem } from "@/content/case-studies";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { realStores, type RealStore } from "@/content/showcase/ecommerce";
import { cn } from "@/lib/cn";
import s from "./ProofStory.module.css";
import sc from "@/components/showcase/showcase.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;
/** Fewer characters → bigger type, in container units of the tile */
const fit = (big: string) => `${Math.min(40, 120 / Math.max(big.length, 2))}cqw`;
const isRank = (p: HomeProofItem) => p.proof.big.startsWith("#");
const RAIL_ID = "proof-rail";
const STORES_HREF = "/services/ecommerce-development#stores";
/** Store stage images: [browser capture, phone capture, photo] */
const STORE_SIZES: [string, string, string] = [
  "(min-width: 1600px) 360px, (min-width: 768px) 24vw, 60vw",
  "90px",
  "(min-width: 1600px) 480px, (min-width: 768px) 31vw, 76vw",
];
/** A rail card on phones (one card + a peek of the next), a grid cell from md */
const ITEM = "flex w-[calc(100%-3.5rem)] shrink-0 snap-start sm:w-[calc(55%-1rem)] md:w-auto";
const objectPosition = (p: HomeProofItem) => p.image.position ?? (p.image.kind === "photo" ? "center" : "left top");

/** Live client stories that can fill an odd client row, in order (public, checked figures only) */
const CLIENT_FILL: CaseStudySlug[] = ["tasheel-moral-academy", "willmount", "diyes"];

/** A home row built from the case study's own card fields: its word tile, one-liner and cover */
function fromCaseStudy(slug: CaseStudySlug): HomeProofItem | undefined {
  const cs = getCaseStudy(slug);
  if (!cs || cs.kind !== "Client" || cs.status !== "Live" || cs.noindex) return undefined;
  return {
    slug: cs.slug,
    group: "client",
    label: "Client · Live",
    name: cs.name,
    line: cs.oneLiner,
    // not a ranking, so the row shows only the big figure in the tile (no source line)
    proof: { big: cs.word.big, what: cs.word.small, source: "" },
    image: cs.cover,
    color: cs.color,
    ink: cs.ink,
  };
}

export function ProofStory() {
  const shown = homeProof.filter((p) => isCaseStudyLinkable(p.slug));
  const house = shown.filter((p) => p.group === "house");
  const clients = shown.filter((p) => p.group === "client");
  // the client rows sit two to a line from md: an odd count would leave a hole
  if (clients.length % 2 === 1) {
    const fill = CLIENT_FILL.filter((slug) => !shown.some((p) => p.slug === slug))
      .map(fromCaseStudy)
      .find((p): p is HomeProofItem => Boolean(p));
    if (fill) clients.push(fill);
  }
  const stores = realStores.slice(0, 3);
  const count = house.length + clients.length + stores.length;

  return (
    <section aria-labelledby="proof-story-title" className="container-wide section-y">
      <InView className={cn(s.reveal, "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12")}>
        <h2
          id="proof-story-title"
          className={cn(s.rise, "max-w-[12ch] text-balance text-display-l text-fg lg:col-span-7")}
        >
          From the house of Marketlube.
        </h2>
        <div className={cn(s.rise, "lg:col-span-5")} style={i(1)}>
          <p className="max-w-[46ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2">
            Our team builds and grows products of its own, then does the same for clients. The proof is right
            here: real screens, and searches you can check.
          </p>
          <Link
            href="/case-studies"
            className={cn(s.hover, "mt-3 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg")}
          >
            <span className={s.name}>All case studies</span>
            <ArrowRight aria-hidden className={cn(s.nudge, "size-4")} />
          </Link>
        </div>
      </InView>

      <InView className={cn(s.reveal, "relative mt-8 md:mt-14")}>
        <ul
          id={RAIL_ID}
          data-rail-track=""
          aria-label="Case studies"
          tabIndex={0}
          className={cn(
            // phones: one swipe rail, edge to edge
            "no-scrollbar relative flex snap-x snap-mandatory gap-[var(--rail-gap)] overflow-x-auto overscroll-x-contain",
            "-ml-[var(--pad-l)] -mr-[var(--pad-r)] pl-[var(--pad-l)] pr-[var(--pad-r)] scroll-pl-[var(--pad-l)] scroll-pr-[var(--pad-r)]",
            "focus-visible:rounded-[4px]! focus-visible:shadow-none! focus-visible:outline-offset-[-2px]!",
            // md+: the grid
            "md:mx-0 md:grid md:grid-cols-6 md:gap-x-2.5 md:gap-y-0 md:overflow-visible md:px-0",
          )}
        >
          {house.map((p, n) => (
            <li key={p.slug} className={cn(ITEM, "md:col-span-3")}>
              <House p={p} n={n} />
            </li>
          ))}
          <li className="border-t border-line pt-7 max-md:hidden md:col-span-6 md:mt-16">
            <p className={cn(s.rise, "text-[0.875rem] font-medium text-fg-3")} style={i(1)}>
              And for clients
            </p>
          </li>
          {clients.map((p, n) => (
            // 32 px between the client rows (the grid gap is 10 px, for the house pair)
            <li key={p.slug} className={cn(ITEM, "md:col-span-3 md:mt-5", n % 2 ? "md:pl-[11px]" : "md:pr-[11px]")}>
              <Client p={p} n={n + 1} />
            </li>
          ))}
          {stores.length > 0 && (
            <li className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-t border-line pt-7 max-md:hidden md:col-span-6 md:mt-16">
              <div className={s.rise} style={i(1)}>
                <h3 className="text-[0.875rem] font-medium text-fg-3">Stores we&rsquo;ve built</h3>
                <p className="mt-1 text-[0.9375rem] text-fg-2">Shops we designed and built for D2C brands.</p>
              </div>
              <Link
                href={STORES_HREF}
                className={cn(s.hover, "inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg")}
              >
                <span className={s.name}>See the stores</span>
                <ArrowRight aria-hidden className={cn(s.nudge, "size-4")} />
              </Link>
            </li>
          )}
          {stores.map((store, n) => (
            <li key={store.slug} className={cn(ITEM, sc.root, "md:col-span-2 md:mt-5")}>
              <Store store={store} n={n + 1} />
            </li>
          ))}
        </ul>
        <SwipeRailControls
          count={count}
          listId={RAIL_ID}
          label="Case studies"
          progress
          counter={false}
          arrows={false}
          estimate={1.2 / Math.max(1, count)}
          className="md:hidden"
        />
      </InView>
    </section>
  );
}

function House({ p, n }: { p: HomeProofItem; n: number }) {
  return (
    <Link href={`/case-studies/${p.slug}`} className={cn(s.rise, s.hover, "group block w-full")} style={i(n)}>
      <span className="grid h-[clamp(14rem,21vw,20rem)] grid-cols-[minmax(0,1fr)_38%] gap-2">
        <span className="relative overflow-hidden rounded-[10px] bg-bg-2">
          <Image
            src={p.image.src}
            alt={p.image.alt}
            fill
            sizes="(min-width: 1600px) 500px, (min-width: 768px) 31vw, (min-width: 640px) 32vw, 48vw"
            className={cn(s.zoom, "object-cover")}
            style={{ objectPosition: objectPosition(p) }}
          />
        </span>
        <span
          className="@container flex flex-col justify-between overflow-hidden rounded-[10px] p-3.5 sm:p-5"
          style={{ background: p.color, color: p.ink }}
        >
          <span className="text-[0.75rem] font-medium leading-snug opacity-70">{p.proof.source}</span>
          <span>
            <span
              className={cn(s.tnum, "block whitespace-nowrap font-semibold leading-[0.88] tracking-[-0.05em]")}
              style={{ fontSize: fit(p.proof.big) }}
            >
              {p.proof.big}
            </span>
            <span className="mt-2.5 block text-[0.8125rem] font-medium leading-snug sm:text-[0.875rem]">
              {isRank(p) ? <>&ldquo;{p.proof.what}&rdquo;</> : p.proof.what}
            </span>
          </span>
        </span>
      </span>
      <span className="mt-5 block text-[0.8125rem] text-fg-3">{p.label}</span>
      <h3 className="mt-1.5 flex items-center gap-2 text-h3 text-fg">
        <span className={s.name}>{p.name}</span>
        <ArrowRight aria-hidden className={cn(s.nudge, "size-5 shrink-0")} />
      </h3>
      <span className="mt-2 block max-w-[50ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{p.line}</span>
      {p.reported ? (
        <span className="mt-2 block max-w-[58ch] text-pretty text-[0.8125rem] leading-snug text-fg-3">{p.reported}</span>
      ) : null}
    </Link>
  );
}

function Client({ p, n }: { p: HomeProofItem; n: number }) {
  return (
    <Link
      href={`/case-studies/${p.slug}`}
      className={cn(
        s.rise,
        s.hover,
        "group grid w-full content-start gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:content-stretch",
      )}
      style={i(n)}
    >
      <span className="grid h-[clamp(14rem,21vw,20rem)] grid-cols-[minmax(0,1fr)_38%] gap-2 md:h-[clamp(9.5rem,13vw,12rem)] md:grid-cols-[minmax(0,1fr)_40%] md:gap-1.5">
        <span className="relative overflow-hidden rounded-[8px] bg-bg-2">
          <Image
            src={p.image.src}
            alt=""
            fill
            sizes="(min-width: 1600px) 300px, (min-width: 768px) 22vw, (min-width: 640px) 32vw, 48vw"
            className={cn(s.zoom, "object-cover")}
            style={{ objectPosition: objectPosition(p) }}
          />
        </span>
        <span
          className="@container flex items-end overflow-hidden rounded-[8px] p-3"
          style={{ background: p.color, color: p.ink }}
        >
          <span
            aria-hidden
            className={cn(s.tnum, "block whitespace-nowrap font-semibold leading-[0.88] tracking-[-0.05em]")}
            style={{ fontSize: fit(p.proof.big) }}
          >
            {p.proof.big}
          </span>
        </span>
      </span>
      <span className="block">
        <span className="block text-[0.8125rem] text-fg-3">{p.label}</span>
        <h3 className="mt-1.5 flex items-center gap-2 text-[1.375rem] font-semibold leading-tight tracking-[-0.03em] text-fg">
          <span className={s.name}>{p.name}</span>
          <ArrowRight aria-hidden className={cn(s.nudge, "size-4 shrink-0")} />
        </h3>
        <span className="mt-1.5 block text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{p.line}</span>
        {isRank(p) ? (
          <span className="mt-2 block text-pretty text-[0.8125rem] leading-snug text-fg-2">
            {p.proof.big} for &ldquo;{p.proof.what}&rdquo;
            <span className="text-fg-3"> · {p.proof.source}</span>
          </span>
        ) : null}
        {p.reported ? (
          <span className="mt-1.5 block text-pretty text-[0.8125rem] leading-snug text-fg-3">{p.reported}</span>
        ) : null}
      </span>
    </Link>
  );
}

function Store({ store, n }: { store: RealStore; n: number }) {
  return (
    <Link
      href={STORES_HREF}
      className={cn(sc.card, s.rise, "w-full")}
      style={{ ...i(n), "--panel": store.palette.panel } as CSSProperties}
    >
      <StoreStage store={store} compact decorative sizes={STORE_SIZES} />
      <span className={cn(sc.tileCaption, "block")}>
        {/* phones: the rail has no group rules, so the card says what it is */}
        <span className="mb-1 block text-[0.8125rem] text-fg-3 md:hidden">Store we built</span>
        <span className={cn(sc.tileName, "block")}>{store.name}</span>
        <span className={cn(sc.tileMeta, "block")}>
          {store.category} · {store.platform}
        </span>
      </span>
    </Link>
  );
}
