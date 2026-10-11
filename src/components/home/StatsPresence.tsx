/**
 * Numbers + where we work — a flat wall in the language of the hero:
 * Marketlube's own numbers (ownStats from content/stats.ts: site.ts's countable stats with
 * the projects number derived from the portfolio, nothing invented) set huge in
 * ink on solid signal colour, checkerboarded with two real places — the
 * Calicut HQ and Dubai — that carry their local time. Markets sit below
 * as a plain typographic index linking to each market page; a market page
 * held out of Google stays in the list as its plain name, unlinked, until it
 * passes its gate (SpiderWorks plan 24b-2, D53k; as About lists markets).
 * No map, no glow, no looping ornaments; the only motion is a quick
 * staggered reveal and the counters settling once (StatCounter: the same
 * roll as <Counter>, run on the compositor).
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { LocalTime } from "@/components/home/extra/Clocks";
import { StatCounter } from "@/components/home/extra/StatCounter";
import { site, type SiteStat } from "@/content/site";
import { ownStats } from "@/content/stats";
import { getCityPage } from "@/content/city-pages";
import { cityPageIndexable } from "@/lib/gates";
import { locationPathLinkable } from "@/lib/held-links";

const INK = "#0b0d12";

type Stat = SiteStat;

/** Rough advance widths (em) of Poppins SemiBold glyphs, tracking included */
const GLYPH: Record<string, number> = { "1": 0.45, "₹": 0.6, "+": 0.6, "%": 0.86, C: 0.7, r: 0.42 };
const emWidth = (text: string) => [...text].reduce((w, ch) => w + (GLYPH[ch] ?? 0.63) - 0.05, 0);
const figure = (stat: Stat) => `${"prefix" in stat ? stat.prefix : ""}${stat.value}${stat.suffix}`;

/**
 * One figure size for the whole wall, set by the widest figure (2022 today;
 * ₹12Cr+ with the legacy stats) so it fills ~86% of its tile. Sized per tile, "23" came out almost twice as
 * big as ₹12Cr+ (it crowded its label and sat on a different baseline);
 * with one size every number shares a cap height and a top line. All stat
 * tiles are one grid column wide at every breakpoint, so cqw agrees.
 */
const FIGURE_SIZE = `min(calc(86cqw / ${Math.max(...ownStats.map((s) => emWidth(figure(s)))).toFixed(2)}), 7rem)`;

/** One number per tile, set in ink on solid colour like the hero's word tiles */
function StatTile({ stat, bg }: { stat: Stat; bg: string }) {
  const prefix = "prefix" in stat ? stat.prefix : "";
  return (
    <dl
      className="@container flex aspect-[5/4] flex-col justify-between gap-3 rounded-[8px] p-3.5 sm:aspect-[4/3] sm:p-5 lg:aspect-auto lg:p-6"
      style={{ backgroundColor: bg, color: INK }}
    >
      <dt className="order-last text-[0.8125rem] font-medium leading-snug text-[#0b0d12]/80 sm:text-[0.9375rem]">
        {stat.label}
      </dt>
      <dd style={{ "--fs": FIGURE_SIZE } as CSSProperties}>
        {/* leading-none + a thin NumberFlow mask: at leading 0.86 the digit
            columns' neighbours bled into the tile as grey arcs mid-roll.
            StatCounter = <Counter>'s roll on the compositor (phones kept
            dropping frames while four NumberFlows restyled every frame) */}
        {stat.value >= 1000 ? (
          // a year ("since 2022") is a date, not a count: no roll
          <span className="block whitespace-nowrap font-semibold leading-none tracking-[-0.05em] [font-size:var(--fs)]">
            {prefix}
            {stat.value}
            {stat.suffix}
          </span>
        ) : (
          <StatCounter
            className="block whitespace-nowrap font-semibold leading-none tracking-[-0.05em] [--number-flow-mask-height:0.06em] [font-size:var(--fs)]"
            value={stat.value}
            prefix={prefix}
            suffix={stat.suffix}
          />
        )}
      </dd>
    </dl>
  );
}

function PlaceTile({
  href,
  label,
  city,
  zone,
  tz,
  src,
  alt,
  pos,
}: {
  href: string;
  label: string;
  city: string;
  zone: string;
  tz: string;
  src: string;
  alt: string;
  pos: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      // phones: off, so the four numbers sit as one 2 × 2 grid (mobile plan §6, home row 7: stats ≤ 1.0 screen)
      className="group relative isolate aspect-[5/4] overflow-hidden rounded-[8px] bg-surface-1 max-sm:hidden sm:aspect-[4/3] lg:col-span-2 lg:aspect-auto"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1360px) 640px, (min-width: 1024px) 48vw, 50vw"
        className="object-cover transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
        style={{ objectPosition: pos }}
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/65 to-transparent" />
      <span className="absolute inset-x-3 bottom-3 flex flex-wrap items-baseline justify-between gap-x-3 text-[0.8125rem] leading-snug text-white sm:inset-x-5 sm:bottom-4 sm:text-[0.9375rem]">
        <span className="font-medium">{city}</span>
        <span className="text-white/80">
          <LocalTime tz={tz} /> {zone}
        </span>
      </span>
    </Link>
  );
}

const MARKETS = [
  { label: "Kerala", href: "/digital-marketing-agency-kerala" },
  { label: "Kochi", href: "/digital-marketing-agency-kochi" },
  { label: "Dubai", href: "/digital-marketing-agency-dubai" },
  { label: "Riyadh", href: "/digital-marketing-agency-riyadh" },
  { label: "Qatar", href: "/digital-marketing-agency-qatar" },
  { label: "Oman, Bahrain & Kuwait", href: "/digital-marketing-agency-gcc" },
];

export function StatsPresence() {
  // ownStats order: [0] projects (the portfolio count, derived), [1] brands, then two more (since / services,
  // or the legacy revenue / retention)
  const [projects, brands, third, fourth] = ownStats;
  // the Calicut web design page, linked from body copy only while it passes its gate (SpiderWorks plan 24a-4)
  const calicutWeb = getCityPage("web-design-company-calicut");
  const linkCalicutWeb = calicutWeb !== undefined && cityPageIndexable(calicutWeb);

  // Phones (below sm) run tighter than sm and up: heading to paragraph 16 px, paragraph to tiles 24, tiles to the
  // "Where we work" hairline 16, hairline to its label 12, label to the list 0. That is 28 px at 390, which pays for
  // the line the Calicut link adds to the paragraph, so the home page stays inside its 14.5-screen phone budget
  // (MOBILE-DESIGN-PLAN §3.3; push 24a fix r1, TASKS K20). Tablets and desktops keep the spacing they had.
  return (
    <section aria-label="Marketlube in numbers" className="bg-bg-2">
      <div className="container-x section-y">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SplitHeading className="max-w-[17ch] text-h2 text-fg lg:col-span-7">
            Built in Calicut. Trusted across the Gulf.
          </SplitHeading>
          <p className="max-w-[46ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
            Since {site.founded}, we&apos;ve been the growth partner behind brands selling in rupees, dirhams and
            riyals. One team handles the brand, the website, the CRM and the ads.
            {linkCalicutWeb && (
              <>
                {" "}
                <Link
                  href="/web-design-company-calicut"
                  className="text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg"
                >
                  See the websites we&apos;ve built for Calicut businesses
                </Link>
                .
              </>
            )}
          </p>
        </div>

        {/* 4-col wall on desktop (colour | photo×2 | colour, then colour | colour | photo×2);
            a 2-col checkerboard of colour and photo from sm; phones: the four numbers, 2 × 2 */}
        <Reveal
          stagger={0.05}
          className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:gap-3 md:mt-12 lg:grid-cols-4 lg:auto-rows-[clamp(13.5rem,27vh,16.5rem)]"
        >
          <StatTile stat={projects} bg="#c6f432" />
          <PlaceTile
            href="/contact"
            label="Calicut head office: visit or contact us"
            city="Calicut · HQ"
            zone="IST"
            tz="Asia/Kolkata"
            // Unsplash: Faras VV — placeholder, replace with a real photo of the office
            src="https://images.unsplash.com/photo-1654673285799-272434e0ef00"
            alt="Aerial view of Kozhikode beach road and the city"
            pos="50% 50%"
          />
          <StatTile stat={brands} bg="#f1ece2" />
          <StatTile stat={third} bg="#ff6b2c" />
          <StatTile stat={fourth} bg="#4cc9ff" />
          <PlaceTile
            href="/digital-marketing-agency-dubai"
            label="Dubai: digital marketing for UAE brands"
            city="Dubai · UAE"
            zone="GST"
            tz="Asia/Dubai"
            // Unsplash: Emma Harrisova — placeholder, replace with real photo
            src="https://images.unsplash.com/photo-1611577810610-642f8ac05c32"
            alt="Dubai Marina towers across the water at sunset"
            pos="50% 55%"
          />
        </Reveal>

        <div className="mt-4 flex flex-col border-t border-line pt-3 sm:mt-6 sm:gap-1 sm:pt-4 md:mt-10 md:gap-2 md:pt-5 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-[0.875rem] text-fg-3">Where we work</p>
          <ul className="flex flex-wrap items-center">
            {MARKETS.map((m, i) => (
              <li key={m.label} className="flex items-center">
                {locationPathLinkable(m.href) ? (
                  <Link
                    href={m.href}
                    className="inline-flex min-h-11 items-center text-[clamp(1.0625rem,0.95rem+0.55vw,1.5rem)] font-medium tracking-[-0.02em] text-fg transition-colors duration-150 hover:text-[#c6f432] focus-visible:text-[#c6f432]"
                  >
                    {m.label}
                  </Link>
                ) : (
                  <span className="inline-flex min-h-11 items-center text-[clamp(1.0625rem,0.95rem+0.55vw,1.5rem)] font-medium tracking-[-0.02em] text-fg-2">
                    {m.label}
                  </span>
                )}
                {i < MARKETS.length - 1 && (
                  <span aria-hidden className="px-2.5 text-[1.25rem] text-fg-4 md:px-3.5">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
