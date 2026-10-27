/**
 * Home intro, straight under the hero: the client row, then the manifesto
 * (big type with small pictures of real work set inline, picked daily from
 * the newest work) and the answer block: the paragraph search engines and
 * AI answers quote, beside one flat cream block of facts (where · since ·
 * markets · portfolio; a 2 × 2 grid on phones) that ends in "Meet the team".
 *
 * Phones (founder, 3 Oct 2026: "too much text all together"): the answer
 * shows its first three lines and "More about us" (a native <details>)
 * opens the rest and the second paragraph. The answer is one whole <p> in
 * the HTML, links included: the clamp is visual only and lifts while a
 * link inside has focus (HomeIntro.module.css). md+: everything open.
 * All server-rendered except the marquee engine and the manifesto's
 * one-time entrance.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { Manifesto } from "@/components/home/Manifesto";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { SHOW_LEGACY_STATS, site } from "@/content/site";
import { ownStats, projectsStat } from "@/content/stats";
import { cldSrc, media } from "@/content/media";
import { slides, type Craft } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import s from "./HomeIntro.module.css";

const MANIFESTO =
  "We’re the growth partner behind [brand] brands, [web] websites, [crm] CRMs and [rev] *revenue*. Every rupee you spend has to earn its keep.";

const inline =
  "text-fg underline decoration-line-3 decoration-1 underline-offset-[0.2em] transition-colors hover:text-[#c6f432] hover:decoration-[#c6f432]";

/* Inline picture: cap-height tall, sits on the baseline, small square corners */
const pill = "relative block h-[0.76em] w-[1.5em] translate-y-[0.05em] overflow-hidden rounded-[0.14em]";

function MediaPill({ src, pos = "center" }: { src: string; pos?: string }) {
  return (
    <span className={pill}>
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 768px) 120px, 64px"
        className="object-cover"
        style={{ objectPosition: pos }}
      />
      {/* a hairline edge over the picture: a dark dashboard on the dark page still reads as a picture, not a gap */}
      <span aria-hidden className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/20" />
    </span>
  );
}

/**
 * The manifesto's pictures: today's pick of our real work for each word
 * (newest first, rotating daily: src/lib/work-slides.ts). Still pills: too
 * small to carry motion.
 */
function pickPill(salt: string, crafts: Craft[], fallback: string) {
  const s = slides({ crafts }, { salt: `pill:${salt}`, head: 1, max: 1, perClient: 1 })[0];
  return <MediaPill src={s?.src ?? fallback} pos={s?.focus ?? "50% 45%"} />;
}

function pills(): Record<string, ReactNode> {
  return {
    // the fallbacks, should a craft have no slide: Tea Today's orange, Hiline's first website, the Branch Accounts CRM
    brand: pickPill("brand", ["identity"], cldSrc(media.teaLogoOrange)),
    web: pickPill("web", ["website", "store"], cldSrc(media.hilineLaptop)),
    crm: pickPill("crm", ["crm", "software"], cldSrc(media.accoundingsDash)),
    // revenue: a flat lime block with the rupee, like the hero's word tiles
    rev: (
      <span className={`${pill} bg-[#c6f432]`}>
        <span className="absolute inset-0 grid place-items-center text-[0.56em] font-semibold leading-none tracking-normal text-[#0b0d12]">
          ₹
        </span>
      </span>
    ),
  };
}

const FACTS = [
  { k: "Head office", v: "HiLITE Business Park, Calicut" },
  { k: "Since", v: String(site.founded) },
  { k: "Markets", v: "Kerala · India · GCC" },
  // the site-wide projects number (content/stats.ts): "Portfolio · 26 projects", the /work grid's real work
  // (the legacy "Delivered · 59+ projects" returns with SHOW_LEGACY_STATS)
  { k: SHOW_LEGACY_STATS ? "Delivered" : "Portfolio", v: `${projectsStat.value}${projectsStat.suffix} projects` },
];

export function HomeIntro() {
  const brands = ownStats[1];
  return (
    <section aria-labelledby="intro-title" className="relative">
      {/* Below md, the same token over the strip as under it (the next block's top padding), and the
          strip hands back the row's room under its lowest caption (marquee.module.css), so its ink
          sits midway between the hero and the rule (founder, 5 Oct 2026). md+ keeps its wider gap under */}
      <div className="pt-[var(--space-section-tight)]">
        <ClientMarquee
          caption={
            <>
              Trusted by{" "}
              <strong>
                {brands.value}
                {brands.suffix} brands
              </strong>
              <span className="max-sm:hidden"> across Kerala, India &amp; the Gulf</span>
            </>
          }
        />
      </div>

      <div className="container-x pb-[var(--space-section-tight)] pt-[var(--space-section-tight)] md:pb-[var(--space-section)] md:pt-[calc(var(--space-section)*0.8)]">
        <div className="mb-6 border-t border-line pt-4 md:mb-12 md:pt-5">
          <h2 id="intro-title" className="text-[0.8125rem] font-medium leading-snug text-fg-2">
            Digital marketing agency · Calicut, Kerala
          </h2>
        </div>

        <Manifesto
          text={MANIFESTO}
          pills={pills()}
          className="max-w-[24ch] text-balance text-[clamp(2rem,1.1rem+3.7vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] max-sm:text-[1.75rem] max-sm:leading-[1.1]"
        />

        <Reveal className="mt-7 grid gap-5 md:mt-20 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20 xl:gap-24">
          <div className={cn(s.about, "lg:order-2")}>
            {/* Answer capsule (SEO-PRACTICES §3, D2): who, what, where, since when, naming web, video,
                branding, software and performance. Always one whole passage in the HTML (phones clamp
                it to three lines on screen until "More about us" opens) */}
            <p className={cn(s.answer, "max-w-[58ch] text-[1rem] leading-[1.6] text-fg-2 md:text-lead")}>
              Marketlube is a digital marketing agency and growth partner in Calicut (Kozhikode), Kerala, working
              since {site.founded}. From our office at HiLITE Business Park, one team of strategists, designers,
              filmmakers and engineers builds{" "}
              <Link href="/services/web-development" className={inline}>
                websites
              </Link>
              , e-commerce stores,{" "}
              <Link href="/services/video-production" className={inline}>
                video
              </Link>
              ,{" "}
              <Link href="/services/branding" className={inline}>
                branding
              </Link>
              , packaging,{" "}
              <Link href="/services/crm-development" className={inline}>
                CRMs
              </Link>{" "}
              and{" "}
              <Link href="/services/custom-software-development" className={inline}>
                custom software
              </Link>
              , and runs{" "}
              <Link href="/services/performance-marketing" className={inline}>
                performance marketing
              </Link>
              , social media and SEO for businesses across Kerala, India and the GCC.
            </p>
            {/* phones: folded (the answer's other lines open with it); md+: always open, no row */}
            <Disclosure
              variant="more"
              summary="More about us"
              summaryOpen="Show less"
              openFrom="md"
              className="md:mt-5"
              contentClassName="md:pt-0"
            >
              <p className="max-w-[58ch] text-fg-3">
                Whether you sell in rupees or dirhams, every engagement starts with measurement and ends with a
                number you can take to your board: cost per lead, revenue, retention. Our co-founders,{" "}
                {/* the consultant release (critique §5.1): the homepage's links to both person pages */}
                <Link href="/people/althameem-ali" className={inline}>
                  Althameem Ali
                </Link>
                , an AI consultant and SEO expert, and{" "}
                <Link href="/people/fidal-p" className={inline}>
                  Fidal P
                </Link>
                , a digital marketing consultant, also advise owners in{" "}
                <Link href="/business-consultation" className={inline}>
                  one-hour consultations
                </Link>
                .
              </p>
            </Disclosure>
          </div>

          {/* The facts: one flat cream block (ink type), a 2 × 2 grid on phones and a spec list from sm,
              closing on the way to the team */}
          <div className="max-w-xl rounded-[10px] bg-[#f1ece2] px-4 pt-1 text-[#0b0d12] sm:px-5 lg:order-1 lg:max-w-none lg:self-start">
            <dl className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] sm:block">
              {FACTS.map((f, i) => (
                <div
                  key={f.k}
                  className={cn(
                    "flex flex-col gap-0.5 border-[#0b0d12]/15 py-3 sm:grid sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-4 sm:border-b sm:border-l-0 sm:pl-0 sm:pr-0 sm:py-3.5 md:grid-cols-[7.5rem_minmax(0,1fr)]",
                    i < 2 && "border-b",
                    i % 2 ? "border-l pl-3.5" : "pr-3",
                  )}
                >
                  <dt className="text-[0.75rem] text-[#0b0d12]/65 sm:text-[0.8125rem]">{f.k}</dt>
                  <dd className="text-[0.875rem] font-semibold leading-snug sm:text-[0.9375rem]">{f.v}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/about#team"
              className="group -mx-4 flex min-h-12 items-center justify-between gap-2 border-t border-[#0b0d12]/15 px-4 text-[0.9375rem] font-semibold sm:-mx-5 sm:border-t-0 sm:px-5"
            >
              <span className="underline decoration-transparent decoration-1 underline-offset-[0.2em] transition-colors duration-150 group-hover:decoration-current">
                Meet the team
              </span>
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
