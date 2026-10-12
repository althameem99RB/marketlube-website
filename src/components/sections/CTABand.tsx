/**
 * Closing CTA: one per page, directly above the footer. A flat cream block
 * with ink type: the headline, the lead, one solid ink button plus WhatsApp
 * and email as plain lines, and the promise: every rupee you spend with us
 * has to earn its keep. Beside it (below on phones) a small wall that moves
 * calmly (docs/progress/work-slider-spec.md section 5):
 *   - a column of our recent work drifting up (real work only, newest
 *     first, each page's title salting the daily rotation);
 *   - a site we built, its phone page scrolling, then the next (640 up);
 *   - the asking tile: "hi." then one question per service, letters rising.
 * The column and the site take turns (one continuous mover at a time). One
 * quiet Pause at the end of the promise line holds all three; they wait
 * until the card's entrance has played. No video on any page view.
 *
 * Server component, and server HTML all through (same props as before, so
 * no call site changes): the only first-load JavaScript is CtaIsland (the
 * entrance, the Pause, and a lazy import of the movers, ./cta-runtime.ts,
 * when the card is about a screen away). Without JavaScript, or under
 * reduced motion, the card is complete and still: the column's first
 * pieces, the site's first screen, "hi.".
 *
 * Widths: lg a 2 x 2 wall (column, site, asking tile); 640 to 1023 three
 * tiles in a row, 3:4; phones two squares, the asking tile first (the site
 * tile is not shown or loaded there). WhatsApp and email are 44 px rows;
 * while the card is at least 20% on screen the floating WhatsApp button
 * steps aside ([data-cta-band], layout/WhatsAppPill).
 *
 * A band that hands the buyer to another site (the Xale case study, the Xale
 * platform release, 12 Oct 2026; docs/research/xale-platform-2026-10-12/plan.md
 * 4.3): `href` + `label` change the ink button (an outside address opens in a
 * new tab; a xale.in address keeps the referrer, ui/Button), `secondaryHref` +
 * `secondaryLabel` add one plain link beside it, and `handoff` drops the two
 * Marketlube asks: the promise line (the Pause stays, alone at the row's end)
 * and the asking tile. The wall is then two tiles at every width: the work
 * column and the site tile (square on phones and tablets, where the site
 * tile shows too; both full height from lg). WhatsApp and email stay, second.
 */
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { DriftColumn, SiteTile, StaticControl, type ColumnSlide } from "@/components/work-slider/static";
import { SITEWIDE_HIDDEN, clientIn, hiddenIds, siteProps, sites, slides, toClient } from "@/lib/work-slides";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { outsideLinkProps } from "@/lib/xale-links";
import { CtaIsland } from "./CtaIsland";
import { ctaAsks } from "./cta-asks";
import c from "./cta.classes";
import { whatsappHref } from "@/lib/whatsapp";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** A 2D transform at rest on every letter (./ask-motion.ts explains) */
const REST = "translate(0px, 0px)";

/**
 * The asking tile's name never changes, and it holds the words that are
 * always on the tile ("Tell us"), so speech input can name it (WCAG 2.5.3).
 */
const ASK_LABEL = "Need videos, SEO, a website or a brand? Tell us.";

/** The column's image sizes (server HTML and the pieces the runtime adds) */
const COLUMN_SIZES = "(min-width: 1024px) 300px, (min-width: 640px) 31vw, 45vw";
/** A handoff band's wall is two tiles side by side below lg (the column and the site tile): each about half the width */
const HANDOFF_SIZES = "(min-width: 1024px) 300px, 48vw";
/**
 * Pieces in the server HTML: a still column (no JS, reduced motion) shows about three, and the
 * drift needs four. The rest ride to the runtime as slim data (cta-runtime appendMore), not as
 * 11 more <img> with srcsets in every page's HTML and again in its RSC payload.
 */
const SERVER_PIECES = 5;

/** The plain second link beside the button: the email line's look, with an arrow */
const SECOND_LINK =
  "group/sl inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-[#0b0d12]/25 underline-offset-4 transition-colors hover:decoration-[#0b0d12]";

/** One link by its kind: a section of this page (a plain anchor), a page of the site, or another site (a new tab) */
function SecondLink({ href, label }: { href: string; label: string }) {
  const arrow = (
    <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-hover/sl:translate-x-0.5" strokeWidth={2} />
  );
  if (/^https?:/.test(href))
    return (
      <a href={href} {...outsideLinkProps(href)} className={SECOND_LINK}>
        {label}
        {arrow}
      </a>
    );
  if (href.startsWith("#"))
    return (
      <a href={href} className={SECOND_LINK}>
        {label}
        {arrow}
      </a>
    );
  return (
    <Link href={href} prefetch={false} className={SECOND_LINK}>
      {label}
      {arrow}
    </Link>
  );
}

export function CTABand({
  title = "Let's make it impossible to ignore.",
  // the site's one reply promise (/contact's next steps): a reply within one working day, the written plan within 48 hours of the call
  lead = "Tell us where you want to be in 12 months. A strategist replies within one working day, and after a short call the plan, the numbers and the team follow in writing within 48 hours.",
  eyebrow = "Start a project",
  hideClients,
  whatsappTopic = "a project",
  contactHref = "/contact",
  href,
  label = "Start a project",
  secondaryHref,
  secondaryLabel,
  handoff = false,
}: {
  title?: string;
  lead?: string;
  eyebrow?: string;
  /**
   * What the prefilled WhatsApp message is about ("… messaging from
   * marketlube.in about <topic>."): a page with a published price passes its
   * pack (the hero's and #pricing's message), so the last call to action
   * asks about the same thing
   */
  whatsappTopic?: string;
  /** The ink button's brief form: /contact, or /contact?need=<pillar> to pre-pick that need block */
  contactHref?: string;
  /** The ink button's address when it is not the brief form (it wins over contactHref); an outside address opens in a new tab */
  href?: string;
  /** The ink button's words */
  label?: string;
  /** One plain link beside the button (both are needed): a section (#id), a page of the site or another site */
  secondaryHref?: string;
  secondaryLabel?: string;
  /**
   * The band sends the buyer to another site (xale.in): no Marketlube promise line and no asking
   * tile. The work column, the site tile, WhatsApp, email and the Pause stay.
   */
  handoff?: boolean;
  /**
   * The page's own client(s), whose work its closing card never shows (a
   * case study passes its client, a /work page its project's, a brand study
   * its brand). Any name a source uses works ("Xale CRM" also hides the
   * "Xale" capture: sameClient in src/lib/work-slides.ts). ReelsBuddy is
   * never in any closing card (SITEWIDE_HIDDEN), with or without this.
   */
  hideClients?: string[];
}) {
  const salt = `cta:${title}`;
  const hidden = clientIn([...SITEWIDE_HIDDEN, ...(hideClients ?? [])]);
  // hidden clients leave the pool before ordering, so the column keeps its length
  const exclude = hiddenIds(hideClients);
  // decoration (the card's own copy is the content): no alt text, no links; the ratio sets each slide's height
  const pool = slides({ exclude }, { salt, head: 3, max: 16, perClient: 2 });
  const work = pool.map((s) => toClient(s, { alt: false, href: false })) as ColumnSlide[];
  // The site tile never shows a client the column opens on: both lead with the newest work, so a
  // new website opened both tiles side by side (Furnixr twice on /industries). The card shows range.
  const leading = clientIn(pool.slice(0, 4).flatMap((s) => (s.client ? [s.client] : [])));
  // max only truncates the ordered list, so asking for more and then trimming keeps the order
  const allSites = sites({ salt, max: 12 }).filter((cap) => !hidden(cap.brand));
  const fresh = allSites.filter((cap) => !leading(cap.brand));
  const phones = (fresh.length ? fresh : allSites).slice(0, 6).map((cap) => siteProps(cap, "mobile"));
  const columnSizes = handoff ? HANDOFF_SIZES : COLUMN_SIZES;
  const more = work.slice(SERVER_PIECES).map(({ src, ratio, label, focus }) => ({ src, ratio, label, ...(focus ? { focus } : {}) }));
  // a handoff band has no asking tile: no questions in its HTML or its island's data
  const asks = handoff ? [] : ctaAsks(services);
  const hi = asks[0];

  return (
    // template for the SEO lint's overlap and h2-family checks (the work wall's labels and the asks repeat on every page)
    <section data-lint-template="" className="container-wide section-y">
      <div
        data-cta=""
        data-cta-band=""
        data-motion-group=""
        data-gated=""
        className={cn(c.card, "grid overflow-hidden rounded-panel bg-[#f1ece2] text-[#0b0d12] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]")}
      >
        <CtaIsland phones={phones} asks={asks} more={more} sizes={columnSizes} />
        {/* Copy */}
        <div className="flex flex-col px-6 pb-8 pt-9 sm:px-10 sm:pb-10 sm:pt-12 lg:px-14 lg:pb-12 lg:pt-16 xl:px-16">
          <p className={`${c.in} flex items-center gap-2.5 text-[0.8125rem] font-medium text-[#0b0d12]/65`} style={i(0)}>
            <span aria-hidden className="size-2 bg-[#280cf2]" />
            {eyebrow}
          </p>
          <h2
            data-lint-h2="skip"
            className={`${c.in} mt-5 max-w-[14ch] text-balance text-[clamp(2.25rem,1.4rem+3.4vw,4.5rem)] font-semibold leading-[1] tracking-[-0.045em]`}
            style={i(1)}
          >
            {title}
          </h2>
          <p className={`${c.in} ${c.lead} mt-6 max-w-[46ch] text-pretty text-lead text-[#0b0d12]/72`} style={i(2)}>
            {lead}
          </p>
          <div className={`${c.in} mt-9 flex flex-wrap items-center gap-x-7 gap-y-3`} style={i(3)}>
            <Button href={href ?? contactHref} variant="ink" size="lg" arrow>
              {label}
            </Button>
            {secondaryHref && secondaryLabel && <SecondLink href={secondaryHref} label={secondaryLabel} />}
            <a
              href={whatsappHref(whatsappTopic)}
              target="_blank"
              rel="noopener noreferrer"
              className="group/wa inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium"
            >
              <span className="grid size-7 place-items-center rounded-[6px] bg-[#3cd282]">
                <SocialIcon name="whatsapp" className="size-3.5" />
              </span>
              <span className="underline decoration-[#0b0d12]/0 underline-offset-4 transition-colors group-hover/wa:decoration-[#0b0d12]/40">
                WhatsApp
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium underline decoration-[#0b0d12]/25 underline-offset-4 transition-colors hover:decoration-[#0b0d12]"
            >
              {site.email}
            </a>
          </div>
          <div aria-hidden className="min-h-10 flex-1" />
          <div
            className={cn(c.in, "flex items-center gap-4 border-t border-[#0b0d12]/12 pt-5", handoff ? "justify-end" : "justify-between")}
            style={i(4)}
          >
            {/* Marketlube's promise: not on a band that sends the buyer to another site */}
            {!handoff && <p className="text-[0.9375rem] font-medium leading-snug">Every rupee you spend with us has to earn its keep.</p>}
            <StaticControl tone="cream" label="the moving work in this card" />
          </div>
        </div>

        {/* A small wall that moves calmly: recent work, a site we built, the asking tile */}
        <div
          className={cn(
            c.in,
            "grid grid-cols-2 gap-2 p-2 pt-0 sm:gap-2.5 sm:p-2.5 sm:pt-0 lg:grid-cols-2 lg:grid-rows-2 lg:pt-2.5",
            // a handoff band: two tiles side by side at every width
            !handoff && "sm:grid-cols-3",
          )}
          style={i(2)}
        >
          <div
            className={cn(
              "relative aspect-square overflow-hidden rounded-media lg:row-span-2 lg:aspect-auto",
              !handoff && "sm:aspect-[3/4]",
              // no site to show beside it: the column takes the row
              handoff && phones.length === 0 && "max-lg:col-span-2 max-lg:aspect-[2/1] lg:col-span-2",
            )}
          >
            <DriftColumn
              items={work.slice(0, SERVER_PIECES)}
              sizes={columnSizes}
              gap={8}
              radius={8}
              tileBg="#e4ddd0"
              className="absolute inset-0"
            />
          </div>
          {phones.length > 0 && (
            <div
              aria-hidden
              className={cn(
                "relative overflow-hidden rounded-media bg-[#e4ddd0] lg:aspect-auto",
                // a handoff band: the asking tile's place is the site tile's (a still first screen on phones)
                handoff ? "aspect-square lg:row-span-2" : "hidden sm:block sm:aspect-[3/4]",
              )}
            >
              <SiteTile i={0} sites={phones} sizes={handoff ? HANDOFF_SIZES : "(min-width: 1024px) 300px, 31vw"} />
            </div>
          )}
          {!handoff && (
            <Link
              href="/contact"
              prefetch={false}
              aria-label={ASK_LABEL}
              data-ask=""
              className={cn(c.ask, "rounded-media aspect-square max-sm:order-first sm:aspect-[3/4] lg:aspect-auto")}
            >
              {/* always on the tile, and in its name */}
              <span aria-hidden className={c.askTag}>
                Tell us
                <ArrowRight strokeWidth={2} className={c.askArrow} />
              </span>
              <span aria-hidden data-stage="" className={c.askStage}>
                {hi && (
                  <span className={c.askLayer} style={{ transform: REST }}>
                    <span className={c.askPhrase} style={{ fontSize: hi.size }}>
                      {hi.lines.map((line, li) => (
                        <span key={li} className={cn("split-line-mask", c.askLine)}>
                          {[...line].map((ch, ci) => (
                            <span key={ci} data-ch="" className={c.askCh} style={{ transform: REST }}>
                              {ch === " " ? " " : ch}
                            </span>
                          ))}
                        </span>
                      ))}
                    </span>
                  </span>
                )}
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
