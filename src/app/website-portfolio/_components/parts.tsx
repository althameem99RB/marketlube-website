/**
 * Pieces both views of the website portfolio draw: a project's details, the site in a browser and on a phone, the
 * price card. Presentational only (no hooks), so the landing page (server) and the slides (client) share them.
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ElementType } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteScroll } from "@/components/work-slider/SiteScroll";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import { MotionControl, MotionGroup } from "@/components/work-slider/MotionGroup";
import { cn } from "@/lib/cn";
import { PF_PRICE, type PfProject } from "@/content/website-portfolio";
import type { PfFrames } from "./types";

export const toneClass = (tone: string) => `pf-t-${tone}`;

/** Every element that rises or wipes in on the landing page carries data-pf-in (LandingMotion); the slides ignore it */
export function Checks({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("pf-checks", className)}>
      {items.map((h) => (
        <li key={h} data-pf-in="rise">
          <span className="pf-check" aria-hidden>
            <Check strokeWidth={3} />
          </span>
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectInfo({ p, heading = "h3" }: { p: PfProject; heading?: ElementType }) {
  const H = heading;
  return (
    <>
      <div className="pf-info-top">
        <p className="pf-kind" data-pf-in="rise">
          {p.kind}
        </p>
        <H className="pf-name" data-pf-in="rise">
          {p.name}
        </H>
        <p className="pf-line" data-pf-in="rise">
          {p.line}
        </p>
        <div className="pf-built" data-pf-in="rise">
          <p className="pf-built-h">What we built</p>
          <ul>
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pf-info-foot">
        {p.result ? (
          <div className="pf-result" data-pf-in="rise">
            <p className="pf-rv">{p.result.value}</p>
            <p className="pf-rl">{p.result.label}</p>
            <p className="pf-rn">{p.result.note}</p>
          </div>
        ) : p.highlights ? (
          <Checks items={p.highlights} />
        ) : null}
        <p className="pf-links" data-pf-in="rise">
          <a href={p.href} target="_blank" rel="noopener" className="pf-domain">
            <span>{p.domain}</span>
            <ArrowUpRight aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={p.more.href} className="pf-more">
            <span>{p.more.label}</span>
            <ArrowRight aria-hidden />
          </Link>
        </p>
      </div>
    </>
  );
}

/**
 * The site in a browser window with the phone in front of it, both scrolling the page in step (a sync pair), and a
 * Pause. `live` false (a slide you are not on): the same frames hold the first screen, a small still, so a deck
 * never runs or loads more than the slide in front of you.
 */
export function ScreensPair({
  frames,
  name,
  domain,
  live,
  sizes,
}: {
  frames: PfFrames;
  name: string;
  domain?: string;
  live: boolean;
  sizes: { d: string; m: string };
}) {
  const { desktop, mobile } = frames;
  if (live && desktop && mobile) {
    return (
      <MotionGroup>
        <SiteScrollGroup mode="sync">
          {/* the small first-screen stills sit under the live pages until their tall images arrive */}
          <div className="pf-pair">
            <div className="pf-pair-d" style={{ "--pf-still": `url(${frames.poster.d})` } as CSSProperties}>
              <SiteScroll site={desktop} frame="browser" sizes={sizes.d} maxScreens={6} />
            </div>
            <div className="pf-pair-m" style={{ "--pf-still": `url(${frames.poster.m})` } as CSSProperties}>
              <SiteScroll site={mobile} frame="phone" sizes={sizes.m} maxScreens={6} />
            </div>
          </div>
        </SiteScrollGroup>
        <MotionControl label={`the ${name} preview`} className="pf-pair-ctrl" />
      </MotionGroup>
    );
  }
  return (
    <div className="pf-pair">
      <div className="pf-pair-d">
        <div className="ss-frame ss-browser">
          <div className="ss-bar" aria-hidden>
            <span className="ss-dots">
              <i />
              <i />
              <i />
            </span>
            {domain && <span className="ss-url">{domain}</span>}
          </div>
          <div className="ss-screen" style={{ background: frames.bg, aspectRatio: "1440 / 900" }}>
            <Image src={frames.poster.d} alt="" width={800} height={500} sizes={sizes.d} className="pf-poster" />
          </div>
        </div>
      </div>
      <div className="pf-pair-m">
        <div className="ss-frame ss-phone">
          <div className="ss-screen" style={{ background: frames.bg, aspectRatio: "390 / 844" }}>
            <Image src={frames.poster.m} alt="" width={390} height={844} sizes={sizes.m} className="pf-poster" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PriceCard() {
  return (
    <div className="pf-price" data-pf-in="rise">
      <p className="pf-price-k">Websites starting at</p>
      <p className="pf-price-v">
        {PF_PRICE.value} <span>{PF_PRICE.tax}</span>
      </p>
      <p className="pf-price-n">{PF_PRICE.includes}</p>
    </div>
  );
}

/** "Brands we've built websites for": the logo on the brand's own colour */
export function LogoMark({ p, sizes }: { p: PfProject; sizes: string }) {
  if (p.logo.wordmark) {
    return (
      <span className="pf-logo-wm">
        <Image src={p.logo.src} alt="" width={p.logo.width} height={p.logo.height} sizes="64px" />
        <span>{p.logo.wordmark}</span>
      </span>
    );
  }
  return (
    <Image
      src={p.logo.src}
      alt={p.name}
      width={p.logo.width}
      height={p.logo.height}
      sizes={sizes}
      className="pf-logo-img"
      style={{ width: `${p.logo.size}%` }}
    />
  );
}
