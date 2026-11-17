/**
 * /services: under each service row, a strip of that service's newest work (founder, 18 Nov 2026:
 * "update the all services page to show all works, based on all categories, updated").
 *
 * The pieces come from the feed the service pages already use (src/lib/work-slides.ts serviceSlides:
 * projects, case studies, brand studies and AI films, newest first, its fresh head rotating daily),
 * plus the two video sets that live outside that feed: the client edits (video-edits.ts, newest
 * first) on video production, and the Xale product films (saas-videos.ts) on SaaS explainer videos.
 * New work therefore shows here with no change to this file.
 *
 * Seven tiles and a "See all" tile from lg, five from md, three on phones: the rest are display:none,
 * so their pictures never load. Each tile links to the work's own page; "See all" opens the service's
 * category on /work, or the video pages for the three video services. A service with no real work
 * (no feed, no films) shows no strip. Pictures that went with the dead Cloudinary cloud (flat colour
 * blocks in the feed) are left out: the strip only shows real pictures.
 */
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/IntentLink";
import type { Service } from "@/content/types";
import { videoEdits } from "@/content/video-edits";
import { SAAS_VIDEO_CLIENT, saasVideos } from "@/content/showcase/saas-videos";
import { serviceSlides } from "@/lib/work-slides";
import { SERVICE_CHIP } from "@/lib/portfolio";
import { isGone } from "@/lib/gone-media";
import { cn } from "@/lib/cn";

type StripItem = { key: string; src: string; label: string; href: string; focus?: string };

/** Tiles before "See all": phones 3, md 5, lg 7 */
const SHOWN = 7;
const SIZES = "(min-width: 1360px) 150px, (min-width: 1024px) 11vw, (min-width: 768px) 15vw, 24vw";

/** Where "See all" goes, and what it says */
function seeAll(service: Service): { href: string; label: string } {
  if (service.slug === "video-production") return { href: "/videos", label: "See all videos" };
  if (service.slug === "ai-video-production") return { href: "/ai-videos", label: "See all AI films" };
  if (service.slug === "saas-explainer-videos") return { href: `/services/${service.slug}#videos`, label: "See all films" };
  const chip = SERVICE_CHIP[service.slug];
  return chip ? { href: `/work?type=${chip}`, label: "See all work" } : { href: `/services/${service.slug}`, label: "See all work" };
}

function itemsFor(service: Service, exclude: (string | undefined)[]): StripItem[] {
  const skip = new Set(exclude.filter(Boolean));
  const out: StripItem[] = [];
  if (service.slug === "video-production") {
    for (const v of videoEdits) out.push({ key: `e:${v.id}`, src: v.poster ?? "", label: `${v.client ?? "Client"} · video edit`, href: "/video-edits" });
  }
  if (service.slug === "saas-explainer-videos") {
    for (const v of saasVideos) out.push({ key: `s:${v.id}`, src: v.poster ?? "", label: `${SAAS_VIDEO_CLIENT} · ${v.title}`, href: `/services/${service.slug}#videos` });
  }
  const feed = serviceSlides(service.slug, { salt: `strip:${service.slug}`, head: 3, max: 24, perClient: 3 });
  for (const s of feed) if (s.href) out.push({ key: s.id, src: s.src, label: s.label, href: s.href, focus: s.focus });
  const seen = new Set<string>();
  return out
    .filter((it) => {
      // the row's own picture: its src (a feed piece), or its film id when the row shows a curated film (s:<id>, f:<id>)
      if (!it.src || isGone(it.src) || skip.has(it.src) || skip.has(it.key.slice(2)) || seen.has(it.src)) return false;
      seen.add(it.src);
      return true;
    })
    .slice(0, SHOWN);
}

/**
 * `exclude`: the row's own picture, so the strip never repeats it: the feed piece's src, or the id of
 * the curated film the row shows instead (the SaaS row's Xale film).
 * `tone`: the service's colour, for the "See all" tile.
 */
export function WorkStrip({ service, exclude = [], tone }: { service: Service; exclude?: (string | undefined)[]; tone: { c: string; ink: string } }) {
  const items = itemsFor(service, exclude);
  if (!items.length) return null;
  const all = seeAll(service);
  return (
    <ul
      aria-label={`${service.name}: our newest work`}
      className="grid grid-cols-4 gap-2 pb-5 sm:gap-2.5 md:grid-cols-6 md:gap-3 md:pb-8 lg:grid-cols-8"
    >
      {items.map((it, i) => (
        <li key={it.key} className={cn("min-w-0", i >= 3 && "max-md:hidden", i >= 5 && "max-lg:hidden")}>
          <Link
            href={it.href}
            className="group/strip relative block aspect-square overflow-hidden rounded-[8px] bg-surface-1 outline-offset-2 sm:rounded-[10px]"
          >
            <Image
              src={it.src}
              alt=""
              fill
              sizes={SIZES}
              className="object-cover transition-transform duration-500 ease-out group-hover/strip:scale-[1.04] motion-reduce:transition-none"
              style={it.focus ? { objectPosition: it.focus } : undefined}
            />
            <span className="sr-only">{it.label}</span>
            {/* the client's name on hover or focus, from md (a phone tile is too small for a chip) */}
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-1.5 left-1.5 hidden max-w-[calc(100%-0.75rem)] truncate rounded-pill bg-[#0b0d12]/85 px-2 py-0.5 text-[0.6875rem] font-medium text-white opacity-0 transition-opacity duration-200 group-hover/strip:opacity-100 group-focus-visible/strip:opacity-100 md:block"
            >
              {it.label.split(" · ")[0]}
            </span>
          </Link>
        </li>
      ))}
      <li className="min-w-0">
        <Link
          href={all.href}
          aria-label={`${all.label}: ${service.name}`}
          className="group/all flex aspect-square flex-col justify-between rounded-[8px] p-2.5 text-[0.8125rem] font-semibold leading-tight sm:rounded-[10px] sm:p-3 sm:text-[0.9375rem]"
          style={{ background: tone.c, color: tone.ink }}
        >
          <ArrowRight aria-hidden className="size-4 self-end transition-transform duration-200 group-hover/all:translate-x-0.5 sm:size-5" />
          <span>{all.label}</span>
        </Link>
      </li>
    </ul>
  );
}
