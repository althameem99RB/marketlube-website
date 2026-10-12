/**
 * An open proposal's own sections (11 Oct 2026; the dental build manifest
 * §6.B, plan §5.3 to §5.6): a ready product on the Xale platform (reported by
 * our team; none has a customer yet), offered to any buyer of a kind
 * (Odanta, the dental clinic system), priced "from" by src/content/prices.ts
 * ids, beside a client proposal's sections (./ProposalSections.tsx), which
 * stay SafarDesk's byte for byte. Server components, no client JavaScript
 * of their own but the product bar and the market switch.
 *
 * The rule (plan §2.9, §5.3): Marketlube frames and sells; the product is
 * what the buyer gets. The product's colours (the --pp-* custom properties
 * the page sets from the content's `brand`) appear only on its surfaces: the
 * product bar, the cover card, the kicker square and the module numbers,
 * the AI block's headers, the "Add-on" chips and the tour's print block.
 * Marketlube's dark page, Poppins, the lime and ghost buttons, the cream,
 * sun and cyan blocks, the price block and the contact stay as on every
 * proposal.
 *
 * Open-proposal wording: "Made for" (never "Prepared for"), "Prices
 * reviewed" (never "Valid until"), "From" (never "Total"), the needs'
 * labels from the content's headings (never "You asked for" or "in your
 * words"). Every figure comes from prices.ts through the helpers; nothing
 * is typed. The template's own words (headings and labels every proposal
 * shares, the contact block) carry data-lint-template, as do words a card
 * copies from another proposal, so the proposal-family lint measures only
 * what is new. Each call-to-action group sits in a data-track-location
 * wrapper ("proposal-<product>-<place>": header, price, questions,
 * next-steps), the site's GA4 link_location convention.
 *
 * Print (proposal.css): the bar hidden; each AI card and the country table
 * kept whole, and a section's heading and lead kept together; the product's
 * colours printed exactly; the price block on its own page with every market
 * showing (the switch is screen-only).
 *
 * SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 * plan.md 4.1.1 and 4.2), each part printed only once the content fills its
 * field (src/content/proposals/types.ts), so a page that has not is as it was:
 * the jump row under "At a glance" (`jump`); section D, "Who <product> is the
 * right choice for" (`fit`, id "fit"), and section E, "Who builds it: on the
 * platform already, and added for you" (`builder`, id "builder"; release 1's
 * H2 was "Who builds it: built before, and new for you"), straight after "In
 * short"; a module block's H3 in the buyer's words with its own id
 * (`needs[].heading`, `.anchor`, `.partOf`) and the coverage table's link to
 * it (`coverage.rows[].anchor`); a link after an FAQ answer (`faqs[].link`);
 * the walk-through as step 2 of "Next steps" with its call to action
 * (`walkthrough`). One change needs no field: the price section's H2 is
 * "<product> price, in your currency".
 */
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CircleDashed, Download, Play } from "lucide-react";
import Link from "@/components/ui/IntentLink";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { DisplayTitle } from "@/components/sections/PageHero";
import { Logo } from "@/components/brand/Logo";
import { FilmPlayer } from "@/components/film/FilmPlayer";
import { siteFilm } from "@/components/film/film-items";
import type { Film } from "@/content/films";
import { site } from "@/content/site";
import { proposalPath } from "@/content/proposals";
import type { OpenProposal, ProposalAiBlock, ProposalLink } from "@/content/proposals/types";
import { AED_VAT_NOTE, AT_COST, AT_COST_USAGE, GULF_DINAR_NOTE, getPrice, TAX_LINE, type PriceId } from "@/content/prices";
import { fromIn, marketsFor, marketsLine } from "@/lib/price";
import { linkRuns } from "@/lib/linked-text";
import { cn } from "@/lib/cn";
import { outsideLinkProps } from "@/lib/xale-links";
import { callSetLine, coverageCountsLine, gulfCareCell, ladderLine, MARKET_NAMES, reviewedLine, tableMarkets } from "../_lib/proposal-prices";
import type { ProposalKit } from "./kit-types";
import { MarketSwitch } from "./MarketSwitch";
import { ProductBar, type ProductBarItem } from "./ProductBar";
import {
  ContactButton,
  Day,
  internal,
  keepHyphenated,
  LABEL,
  LINE,
  linkable,
  PILL,
  PILL_GHOST,
  Section,
  StartButton,
  TextLink,
  Tick,
  tplAttr,
} from "./ProposalSections";

/** The template's own words (the family lint skips them) */
const TPL = tplAttr(true);

/** The product's colours as the page's custom properties (scoped to the proposal's wrapper, never the site's theme) */
export function productStyle(p: OpenProposal): CSSProperties {
  const c = p.brand.colors;
  return {
    "--pp-accent": c.accent,
    "--pp-on-accent": c.onAccent,
    "--pp-ai": c.ai,
    "--pp-on-ai": c.onAi,
    "--pp-bar": c.bar,
    "--pp-on-bar": c.onBar,
    "--pp-bar-current": c.barCurrent,
  } as CSSProperties;
}

/** The GA4 link_location of a call-to-action group: "proposal-odanta-header" */
const trackAt = (p: OpenProposal, place: "header" | "price" | "questions" | "next-steps") => `proposal-${p.productName.toLowerCase()}-${place}`;

/** A link the page may print: inside the site, linkable (a post only while it is public); outside it, always */
const printable = (href: string) => !internal(href) || linkable(href);

/** An in-body link on the dark page: the text's own colour, a quiet underline that firms up on hover */
const INLINE_LINK = "text-fg underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";

/** One link by its kind: a section of this page (a plain anchor), a page of the site (on intent), or another site (a new tab) */
function AnyLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith("#"))
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  return internal(href) ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} {...outsideLinkProps(href)}>
      {children}
    </a>
  );
}

/**
 * A sentence with each link on the words of it that the link's label names (src/lib/linked-text.ts: the build fails
 * when a label is not in the sentence, so a copy edit never loses a link quietly). A link the site may not print yet
 * (a post that is not public) stays plain words.
 */
function InlineLinks({ text, links }: { text: string; links?: ProposalLink[] }) {
  if (!links?.length) return <>{text}</>;
  return (
    <>
      {linkRuns(
        text,
        links.map((l) => ({ text: l.label, href: l.href })),
      ).map((run, i) =>
        run.href && printable(run.href) ? (
          <AnyLink key={i} href={run.href} className={INLINE_LINK}>
            {run.text}
          </AnyLink>
        ) : (
          <Fragment key={i}>{run.text}</Fragment>
        ),
      )}
    </>
  );
}

/** A link on its own line, with the site's arrow: a section of this page, or TextLink's two kinds */
function LineLink({ link, className }: { link: ProposalLink; className?: string }) {
  const cls = cn("text-[1rem] text-fg decoration-line-3 hover:text-blue-300 hover:decoration-blue-300", className);
  if (!link.href.startsWith("#"))
    return (
      <TextLink href={link.href} className={cls}>
        {link.label}
      </TextLink>
    );
  return (
    <a href={link.href} className={cn("group/lk inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-[5px] transition-colors duration-hover ease-hover", cls)}>
      {link.label}
      <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/lk:translate-y-0.5">
        ↓
      </span>
    </a>
  );
}

/** The "Add-on" chip: the product's accent with its ink (never accent text on white, which fails on paper) */
function AddOn({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pp-addon inline-flex items-center rounded-pill bg-[var(--pp-accent)] px-2 py-0.5 align-middle text-[0.75rem] font-semibold leading-snug text-[var(--pp-on-accent)]",
        className,
      )}
    >
      Add-on
    </span>
  );
}

/** A line with each run of Malayalam script marked lang="ml" (a screen reader and a browser's font pick both read it) */
function withMalayalam(text: string): ReactNode[] {
  // a run starts on a Malayalam letter and may hold joiners (U+200C, U+200D), which some conjuncts need
  return text.split(/([\u0D00-\u0D7F][\u0D00-\u0D7F\u200C\u200D]*)/).map((part, i) =>
    /^[\u0D00-\u0D7F]/.test(part) ? (
      <span key={i} lang="ml">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** The walk-through's call to action (plan 4.1.1 L): a ghost pill, with WhatsApp's mark when it opens a chat */
function WalkthroughButton({ link }: { link: ProposalLink }) {
  const chat = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//.test(link.href);
  return (
    <Button href={link.href} variant="ghost" size="lg" className="h-auto min-h-13 max-w-full whitespace-normal py-3 text-center">
      {chat ? (
        <span className="flex items-center gap-2">
          <SocialIcon name="whatsapp" className="size-4 shrink-0" />
          {link.label}
        </span>
      ) : (
        link.label
      )}
    </Button>
  );
}

/**
 * "Start this project" and "Contact us" (and, where asked, the PDF): one tracked group. `walkthrough` (the next
 * steps): the walk-through's call to action as the second one, beside "Start this project", once the content has it
 */
function Ctas({
  p,
  place,
  onLight = false,
  pdf = false,
  walkthrough = false,
  className,
}: {
  p: OpenProposal;
  place: Parameters<typeof trackAt>[1];
  onLight?: boolean;
  pdf?: boolean;
  walkthrough?: boolean;
  className?: string;
}) {
  return (
    <div data-track-location={trackAt(p, place)} className={cn("pp-actions flex flex-wrap items-center gap-3", className)}>
      <StartButton link={p.cta.start} variant={onLight ? "ink" : "lime"} />
      {walkthrough && p.walkthrough && <WalkthroughButton link={p.walkthrough.cta} />}
      <ContactButton link={p.cta.contact} onLight={onLight} />
      {pdf && (
        <a
          href={p.pdf.href}
          download
          className={cn(
            "group/lk inline-flex min-h-11 items-center gap-2 text-[1rem] font-medium underline underline-offset-[5px] transition-colors duration-hover ease-hover",
            onLight ? "text-[#0b0d12] decoration-[#0b0d12]/35 hover:decoration-[#0b0d12]" : "text-fg decoration-line-3 hover:text-blue-300 hover:decoration-blue-300",
          )}
        >
          <Download aria-hidden className="size-4 shrink-0" strokeWidth={2} />
          {p.pdf.label}
        </a>
      )}
    </div>
  );
}

/* ———————————————— 0. the header (the print cover) and the product bar ———————————————— */

function OpenCoverCard({ p, kit }: { p: OpenProposal; kit: ProposalKit }) {
  const row = "border-t border-current/20 pt-3";
  const dt = "text-[0.8125rem] leading-snug";
  const Mark = kit.Logo;
  return (
    <aside
      aria-label="About this proposal"
      className="pp-cover-card pp-product hero-fade rounded-[28px] bg-[var(--pp-accent)] p-6 text-[var(--pp-on-accent)] [--d:0.45s] sm:p-8 lg:ml-auto lg:w-full lg:max-w-[30rem]"
    >
      {/* the lockup with its mark at 48 px, all in the ground's ink (the colour crown vanishes on the accent) */}
      <div className="flex">
        {Mark ? (
          <Mark tone="light" mono="charcoal" height={48} />
        ) : (
          <span className="text-[3rem] font-semibold leading-none tracking-[-0.04em]">{p.brand.wordmark}</span>
        )}
      </div>
      <p className="mt-5 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] sm:text-[1.375rem]">{p.brand.tagline}</p>
      <dl className="mt-6 grid gap-x-6 gap-y-3 text-[0.9375rem] leading-snug sm:grid-cols-2">
        <div className={cn(row, "sm:col-span-2")}>
          <dt className={dt} {...TPL}>
            Made for
          </dt>
          <dd className="mt-0.5 font-medium">{p.preparedFor}</dd>
        </div>
        <div className={cn(row, "sm:col-span-2")}>
          <dt className={dt} {...TPL}>
            Prepared by
          </dt>
          <dd className="mt-0.5 font-medium">{keepHyphenated(p.preparedBy)}</dd>
        </div>
        <div className={row}>
          <dt className={dt} {...TPL}>
            Date
          </dt>
          <dd className="mt-0.5 font-medium">
            <Day text={p.date} />
          </dd>
        </div>
        <div className={row}>
          <dt className={dt} {...TPL}>
            {/* a proposal may word the review day as the day to come (Tailora: "Next price review") */}
            {p.reviewLabel ?? "Prices reviewed"}
          </dt>
          <dd className="mt-0.5 font-medium">
            <Day text={p.validUntil} />
          </dd>
        </div>
      </dl>
      {p.brand.nameStory && <p className="mt-5 border-t border-current/20 pt-4 text-[0.875rem] leading-relaxed">{withMalayalam(p.brand.nameStory)}</p>}
    </aside>
  );
}

export function OpenHeader({ p, path, kit }: { p: OpenProposal; path: string; kit: ProposalKit }) {
  // top padding: the site's header, then the product bar that overlays this hero's top (ProductBar, zero in-flow
  // height), then the hero's own air; print sets its own padding (proposal.css)
  return (
    <header className="pp-cover relative pt-[calc(var(--nav-h)+var(--localnav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+var(--localnav-h)+4.5rem)]">
      <div className="pp-cover-inner container-x">
        <div className="pp-screen-only">
          <Breadcrumbs
            items={[
              { name: "Proposals", path: "/proposals" },
              { name: p.productName, path },
            ]}
            className="hero-fade mb-5 md:mb-10"
          />
        </div>
        <div className="pp-print-only pp-cover-logo">
          <Logo className="text-[1.75rem]" />
        </div>
        <div className="pp-cover-grid grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <p className="hero-fade mb-4 flex items-center gap-2.5 text-[0.8125rem] font-medium leading-snug text-fg-2 [--d:0.05s] md:mb-6">
              <span aria-hidden className="size-2 shrink-0 bg-[var(--pp-accent)]" />
              {p.kicker}
            </p>
            <h1 className="text-fg">
              <DisplayTitle
                lines={[p.h1]}
                className="pp-open-h1 mb-[calc(0.12em_+_1rem)] text-[clamp(2.25rem,1.35rem+3.2vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
              />{" "}
              <span className="hero-lift block max-w-[34ch] text-balance text-h3 font-normal tracking-[-0.02em] text-fg-2 [--d:0.3s]">
                {p.subtitle}
              </span>
            </h1>
            {/* the honesty line, server-rendered directly under the H1 (plan C4): no one runs the product yet */}
            <p className="pp-honesty hero-fade mt-6 max-w-[52ch] border-l-2 border-[var(--pp-accent)] pl-4 text-pretty text-[1.0625rem] font-medium leading-snug text-fg [--d:0.35s] md:mt-8 md:text-[1.1875rem]">
              {p.honesty}
            </p>
            <div data-track-location={trackAt(p, "header")} className="pp-screen-only hero-fade mt-8 flex flex-wrap items-center gap-3 [--d:0.4s] md:mt-9">
              <StartButton link={p.cta.start} />
              {/* below 360 px the label wraps inside the pill, as SafarDesk's */}
              <a
                href={p.pdf.href}
                download
                className={cn(PILL, PILL_GHOST, "max-w-full max-[359px]:h-auto max-[359px]:min-h-13 max-[359px]:whitespace-normal max-[359px]:px-5 max-[359px]:py-3 max-[359px]:text-center")}
              >
                <Download aria-hidden className="size-4 shrink-0" strokeWidth={2} />
                <span>{p.pdf.label}</span>
              </a>
              <ContactButton link={p.cta.contact} />
            </div>
            {/* print and the PDF: the two calls to action on the cover too */}
            <div className="pp-print-only pp-cover-actions">
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <StartButton link={p.cta.start} />
                <ContactButton link={p.cta.contact} />
              </div>
            </div>
          </div>
          <OpenCoverCard p={p} kit={kit} />
        </div>
        {/* an open proposal's hero picture, when its kit has one (Tailora's laptop and phone); screen only */}
        {kit.Hero && (
          <div className="pp-screen-only hero-fade [--d:0.45s]">
            <kit.Hero productName={p.productName} />
          </div>
        )}
      </div>
    </header>
  );
}

/**
 * The product bar's links: the content's brand.nav, each only while its section is on the page (`rendered`:
 * the tour once its film exists, the screens once the kit has them)
 */
export function barItems(p: OpenProposal, rendered: ReadonlySet<string>): ProductBarItem[] {
  return p.brand.nav.filter((n) => rendered.has(n.id)).map((n) => ({ id: n.id, label: n.label }));
}

export function OpenProductBar({ p, kit, items }: { p: OpenProposal; kit: ProposalKit; items: ProductBarItem[] }) {
  const Mark = kit.Logo;
  return (
    <ProductBar
      productName={p.productName}
      items={items}
      logo={Mark ? <Mark tone="dark" height={24} /> : undefined}
      markSrc={p.brand.logo.mark}
      wordmark={p.brand.wordmark}
    />
  );
}

/* ———————————————— 1. the tour (only once its film exists) ———————————————— */

export function OpenTourSection({ p, film }: { p: OpenProposal; film: Film | undefined }) {
  if (!film) return null;
  const sec = film.seconds;
  const pageHref = `${site.url}${proposalPath(p.slug)}`;
  // the film viewer's copy ("Watch full screen"): how it was made, the AI voice-over labelled (the site labels AI-made media)
  const viewer = siteFilm(film, { title: film.title, line: "Sample screens with made-up data · motion designed in code", ai: "AI voice-over" });
  const badge = "rounded-[4px] bg-[#2A2A2A] px-2 py-0.5 text-[0.75rem] font-semibold leading-snug text-white";
  return (
    <Section id="tour" title={`Take the ${sec}-second tour`} wide breakBefore tpl>
      <figure className="pp-keep">
        {/* on screen: the film, as the home page's brand film plays (muted once mostly in view, sound one press away, CC,
            "Watch full screen"), with its two labels on the frame */}
        <div className="pp-screen-only relative">
          <FilmPlayer
            film={film}
            name={`the ${p.productName} tour`}
            viewer={viewer}
            sizes={{ wide: "(min-width: 1680px) 1520px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)" }}
            className="aspect-video rounded-panel border border-line"
            tapToggle
          />
          <span className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5 sm:left-4 sm:top-4">
            <span className={badge}>Sample data</span>
            <span className={badge}>AI voice-over</span>
          </span>
        </div>
        {/* print and the PDF: a page can't play the film, so a solid block says where to watch it (a link in the PDF) */}
        <a href={pageHref} className="pp-print-only pp-tour-print rounded-panel bg-[var(--pp-accent)] px-6 py-5 text-[var(--pp-on-accent)] no-underline sm:px-7 sm:py-6">
          <span className="flex items-center gap-4">
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--pp-on-accent)] text-[var(--pp-accent)]">
              <Play className="ml-0.5 size-5" fill="currentColor" strokeWidth={0} />
            </span>
            <span className="min-w-0 text-[1.125rem] font-medium leading-snug">
              Watch the {sec < 90 ? `${sec}-second ` : ""}tour at{" "}
              <span className="block text-[1rem] font-semibold [overflow-wrap:anywhere]">{pageHref.replace(/^https?:\/\//, "")}</span>
            </span>
          </span>
        </a>
        <figcaption id="tour-caption" className="mt-3 max-w-[70ch] text-[0.875rem] leading-relaxed text-fg-2 sm:mt-4">
          {p.tour.caption}
        </figcaption>
      </figure>
    </Section>
  );
}

/* ———————————————— 3b. the jump row, 4a. who it is right for, 4b. who builds it (SEO release 1) ———————————————— */

/**
 * The jump row under "At a glance" (plan 4.1.1 F): the content's `jump`, each link only while its section is on the
 * page (`rendered`). Plain anchors, so they work before hydration; screen only (a PDF has its own pages). The same
 * words on every open proposal, so the family lint skips them.
 */
export function JumpRow({ p, rendered }: { p: OpenProposal; rendered: ReadonlySet<string> }) {
  const items = (p.jump ?? []).filter((j) => rendered.has(j.id));
  if (!items.length) return null;
  return (
    <nav aria-label="Jump to a part of this page" className="pp-jump pp-screen-only mt-3 sm:mt-4" {...TPL}>
      <ul className="flex flex-wrap gap-x-5 gap-y-0 sm:gap-x-6">
        {items.map((j) => (
          <li key={j.id}>
            <a
              href={`#${j.id}`}
              className="group/lk inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
            >
              {j.label}
              <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/lk:translate-y-0.5">
                ↓
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Section D (plan 4.1.1 D, 4.2.1): who the product is right for, then when the other option is the better buy. The H2
 * is the template's ("Who <product> is the right choice for": no "best", no ranking of anyone); the situations, the
 * dated counts and the second part are the content's. Nothing renders until the content has `fit`.
 */
export function FitSection({ p, hasScreens }: { p: OpenProposal; hasScreens: boolean }) {
  const fit = p.fit;
  if (!fit) return null;
  const other = fit.other;
  const more = other.link && printable(other.link.href) ? other.link : undefined;
  const screenTitle = (id: string) => p.screens.find((s) => s.id === id)?.title;
  return (
    <Section id="fit" title={`Who ${p.productName} is the right choice for`} lead={fit.lead} tpl>
      <ul className="border-t border-line">
        {fit.points.map((pt) => {
          // the sample screens that show it, by their titles; a wrong id prints nothing (the tests catch it)
          const shown = (pt.screens ?? []).map(screenTitle).filter((t): t is string => Boolean(t));
          return (
            <li key={pt.title} className="pp-keep flex gap-3 border-b border-line py-4 sm:py-5">
              <Tick className="mt-[0.3em]" />
              <div className="min-w-0">
                <p className="text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">{pt.title}</p>
                <p className={cn("mt-1.5 max-w-[62ch]", LINE)}>{pt.body}</p>
                {shown.length > 0 && (
                  <p className="mt-1.5 text-[0.875rem] leading-snug text-fg-3">
                    <span {...TPL}>{shown.length > 1 ? "Sample screens: " : "Sample screen: "}</span>
                    {hasScreens ? (
                      <a href="#screens" className={INLINE_LINK}>
                        {shown.join(", ")}
                      </a>
                    ) : (
                      shown.join(", ")
                    )}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {fit.counts && <p className="mt-5 max-w-[62ch] border-l-2 border-line-3 pl-4 text-[1rem] leading-relaxed text-fg-2">{fit.counts}</p>}
      <div className="pp-keep mt-6 rounded-media border border-line bg-surface-1 p-5 sm:mt-7 sm:p-6">
        <h3 className="text-h4 font-semibold text-fg">{other.title}</h3>
        {other.body.map((line) => (
          <p key={line} className="mt-2 max-w-[62ch] text-[1rem] leading-relaxed text-fg-2">
            {line}
          </p>
        ))}
        {more && <LineLink link={more} className="mt-1" />}
      </div>
    </Section>
  );
}

/**
 * Section E (plan 4.1.1 E, 4.2.2): the argument for "why us", said as two columns. Since the Xale platform release
 * (12 Oct 2026; docs/research/xale-platform-2026-10-12/plan.md 4.8) they read "On the platform already": what the Xale
 * platform brings to each part of this product, with where a buyer can check it; and "Set up and added for you": the
 * product's own modules and what a build adds on top of the platform (nothing there is said to run today). Then the
 * checks a buyer can make. The headings and labels are the template's; every line is the content's (`builtBefore` and
 * `newForYou`, release 1's field names). Nothing renders until the content has `builder`.
 *
 * The review of 12 Oct 2026: the H2 names the two columns as they read now ("on the platform already, and added for
 * you"; it still said "built before, and new for you"), and the section keeps its id, "builder", so no link to it
 * breaks. From lg the two cards sit side by side and each is as tall as its own text (`lg:items-start`): stretched to
 * one height, the shorter right card was half empty at 1440.
 */
export function BuilderSection({ p }: { p: OpenProposal }) {
  const b = p.builder;
  if (!b) return null;
  const card = "pp-keep rounded-media border border-line bg-surface-1 p-5 sm:p-6";
  return (
    <Section id="builder" title="Who builds it: on the platform already, and added for you" lead={b.lead} wide tpl>
      <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
        <div className={cn(card, "lg:col-span-7")}>
          <h3 className="text-h4 font-semibold text-fg" {...TPL}>
            On the platform already
          </h3>
          <p className={cn("mt-1", LABEL)} {...TPL}>
            What the Xale platform brings, and where you can check it
          </p>
          <ul className="mt-4 border-t border-line">
            {b.builtBefore.map((row) => {
              const checks = (row.check ?? []).filter((l) => printable(l.href));
              return (
                <li key={row.part} className="grid gap-1.5 border-b border-line py-4 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-6">
                  <p className="flex gap-2.5 text-[1rem] font-medium leading-snug text-fg">
                    <Tick />
                    <span>{row.part}</span>
                  </p>
                  <div className="min-w-0 max-sm:pl-[1.625rem]">
                    {/* words copied from another proposal carry data-lint-template (the family check skips them) */}
                    <p className={LINE} {...tplAttr(row.reused)}>
                      {row.built}
                    </p>
                    {checks.length > 0 && (
                      <p className="mt-1.5 text-[0.875rem] leading-snug text-fg-3" {...TPL}>
                        Check it:{" "}
                        {checks.map((l, i) => (
                          <Fragment key={l.href}>
                            {i > 0 && " · "}
                            <AnyLink href={l.href} className={INLINE_LINK}>
                              {l.label}
                            </AnyLink>
                          </Fragment>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={cn(card, "lg:col-span-5")}>
          <h3 className="text-h4 font-semibold text-fg" {...TPL}>
            Set up and added for you
          </h3>
          <p className={cn("mt-1", LABEL)} {...TPL}>
            The product&apos;s own modules, and what your build adds on top
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
            {b.newForYou.map((line) => (
              <li key={line} className={cn("flex gap-2.5", LINE)}>
                <CircleDashed aria-hidden strokeWidth={2.25} className="pp-tick mt-[0.2em] size-4 shrink-0 text-fg-3" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {b.checks.length > 0 && (
        <div className="mt-7 sm:mt-8">
          <h3 className="text-h4 font-semibold text-fg" {...TPL}>
            Checks you can make
          </h3>
          <ol className="mt-3 flex max-w-[78ch] list-decimal flex-col gap-2.5 pl-5 marker:font-semibold marker:text-fg-3">
            {b.checks.map((c) => (
              <li key={c.text} className={cn("pl-1", LINE)}>
                <InlineLinks text={c.text} links={c.links} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </Section>
  );
}

/* ———————————————— 4. the needs, 6. roles ———————————————— */

export function OpenNeedsSection({ p }: { p: OpenProposal }) {
  return (
    <Section id="needs" title={p.headings.needs} lead={p.headings.needsLead} wide>
      <ol className="border-t border-line">
        {p.needs.map((n, i) => (
          <li
            key={n.need}
            // a renamed block's own id (plan 4.1.3): the coverage table links it, and so may a post or the tracker
            id={n.anchor}
            className="pp-keep pp-need grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-4 border-b border-line py-5 md:grid-cols-[2.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-8 md:py-7"
          >
            {/* the module numbers in the product's accent squares */}
            <span aria-hidden className="grid size-9 place-items-center rounded-[6px] bg-[var(--pp-accent)] text-[0.9375rem] font-semibold text-[var(--pp-on-accent)] tnum">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className={LABEL}>{p.headings.needLabel}</p>
              <p className="mt-1 text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">
                {n.need}
                {n.addOn && (
                  <>
                    {" "}
                    <AddOn className="ml-1" />
                  </>
                )}
              </p>
            </div>
            <div className="pp-need-get col-start-2 min-w-0 md:col-start-3">
              <p className={LABEL} {...TPL}>
                You get
              </p>
              {/* the buyer's words where the content gives them, else the short module label, as before */}
              <h3 className="mt-1 text-h4 font-semibold text-fg">{n.heading ?? n.module}</h3>
              {n.partOf && <p className={cn("mt-1.5", LINE)}>{n.partOf}</p>}
              <ul className="pp-need-list mt-2.5 flex flex-col gap-1.5">
                {n.youGet.map((g) => (
                  <li key={g} className={cn("flex gap-2.5", LINE)}>
                    <Tick />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function OpenRolesSection({ p }: { p: OpenProposal }) {
  return (
    <Section id="roles" title="Who logs in, and what they see" wide tpl>
      <ul className="border-t border-line">
        {p.roles.map((r) => (
          <li
            key={r.role}
            className="pp-keep pp-role grid gap-3 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-x-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)] md:py-6"
          >
            <h3 className="text-h4 font-semibold text-fg">
              {r.role}
              {r.addOn && (
                <>
                  {" "}
                  <AddOn className="ml-1" />
                </>
              )}
            </h3>
            <div>
              <p className={LABEL} {...TPL}>
                Logs in with
              </p>
              <p className={cn("mt-1", LINE)}>{r.login}</p>
            </div>
            <div className="pp-role-sees sm:col-start-2 md:col-start-auto">
              <p className={LABEL} {...TPL}>
                Sees
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {r.sees.map((s) => (
                  <li key={s} className="rounded-[4px] bg-surface-2 px-2.5 py-1 text-[0.875rem] leading-snug text-fg-2">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ———————————————— 5. the AI front desk ———————————————— */

/** Each AI block's header, by tone: the accent (Ask Odanta), the AI colour (Odanta Voice), or a white card */
const TONE: Record<ProposalAiBlock["tone"], string> = {
  accent: "bg-[var(--pp-accent)] text-[var(--pp-on-accent)]",
  ai: "bg-[var(--pp-ai)] text-[var(--pp-on-ai)]",
  plain: "bg-white text-[#2A2A2A]",
};

function AiBlock({ b }: { b: ProposalAiBlock }) {
  return (
    <li className="pp-keep flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface-1">
      <div className={cn("pp-product px-5 py-5 sm:px-6", TONE[b.tone])} data-tone={b.tone}>
        <h3 className="text-h4 font-semibold">{b.name}</h3>
        {(b.sub || b.route) && (
          <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9375rem] leading-snug">
            {b.sub && <span>{b.sub}</span>}
            {b.route && <span className="rounded-[4px] border border-current/35 px-1.5 py-px text-[0.8125rem] font-medium">{b.route}</span>}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        <div>
          <p className={LABEL} {...TPL}>
            Does
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {b.does.map((d) => (
              <li key={d} className={cn("flex gap-2.5", LINE)}>
                <Tick />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={LABEL} {...TPL}>
            Never
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {b.never.map((d) => (
              <li key={d} className={cn("flex gap-2.5", LINE)}>
                <Tick minus />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-auto border-t border-line pt-4 text-[0.9375rem] font-semibold leading-snug text-fg">{b.price}</p>
      </div>
    </li>
  );
}

export function AiSection({ p }: { p: OpenProposal }) {
  const ai = p.ai;
  const rules = ai.rulesNote.link && printable(ai.rulesNote.link.href) ? ai.rulesNote.link : undefined;
  const proofLink = ai.proofLink && printable(ai.proofLink.href) ? ai.proofLink : undefined;
  const linkCls = "text-[1rem] text-fg decoration-line-3 hover:text-blue-300 hover:decoration-blue-300";
  return (
    <Section id="ai" title={ai.title} lead={ai.lead} wide className="pp-ai">
      {/* not kept whole in print: the four cards and the notes are taller than an A4 page together, and a kept box that
          cannot fit made Chrome cut the lead mid-sentence and leave half a page blank (PDF pages 4 to 6, review
          round 1). Each card keeps itself whole (AiBlock's pp-keep); the notes may follow on the next page */}
      <div>
        <ul className="grid gap-4 md:grid-cols-2">
          {ai.blocks.map((b) => (
            <AiBlock key={b.name} b={b} />
          ))}
        </ul>
        <div className="mt-8 grid gap-6 border-t border-line pt-6 md:mt-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-3">
            {/* the rules note links its post only while that post is public; until then the words alone */}
            <p className="max-w-[62ch] text-[1rem] leading-relaxed text-fg-2">{ai.rulesNote.text}</p>
            {rules && (
              <TextLink href={rules.href} className={linkCls}>
                {rules.label}
              </TextLink>
            )}
          </div>
          <div className="flex flex-col gap-3">
            {ai.proof.map((line) => (
              <p key={line} className="max-w-[62ch] text-[1rem] leading-relaxed text-fg-2">
                {line}
              </p>
            ))}
            {proofLink && (
              <TextLink href={proofLink.href} className={linkCls}>
                {proofLink.label}
              </TextLink>
            )}
          </div>
        </div>
        <p className="mt-6 max-w-[78ch] border-l-2 border-line-3 pl-4 text-[0.9375rem] leading-relaxed text-fg-2">{ai.gap}</p>
      </div>
    </Section>
  );
}

/* ———————————————— 7. sample screens, 8. a day ———————————————— */

export function OpenScreensSection({ p, kit }: { p: OpenProposal; kit: ProposalKit }) {
  const Screens = kit.Screens;
  const ScreensPrint = kit.ScreensPrint;
  if (!Screens) return null;
  return (
    <Section id="screens" title="Sample screens" lead={p.screensNote} wide breakBefore tpl>
      <div className={ScreensPrint ? "pp-screen-only" : undefined}>
        <Screens screens={p.screens} productName={p.productName} />
      </div>
      {ScreensPrint && (
        <div className="pp-print-only pp-screens-print">
          <ScreensPrint screens={p.screens} productName={p.productName} />
        </div>
      )}
    </Section>
  );
}

export function OpenDaySection({ p }: { p: OpenProposal }) {
  return (
    <Section id="a-day" title={`A day with ${p.productName}`} lead={p.dayNote} tpl>
      <ol className="pp-day border-t border-line">
        {p.day.map((d) => (
          <li key={`${d.time} ${d.what}`} className="pp-keep grid grid-cols-[6.25rem_minmax(0,1fr)] gap-4 border-b border-line py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
            <span className="text-[0.9375rem] font-semibold leading-snug text-fg tnum">{d.time}</span>
            <span className="text-[1rem] leading-snug text-fg-2">{d.what}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ———————————————— 9. coverage, 10. countries ———————————————— */

/** A stacked table's cell label, shown only where the table stacks (its column heading carries it from the breakpoint up) */
function CellLabel({ children, from }: { children: ReactNode; from: "md" | "lg" }) {
  return (
    <span aria-hidden className={cn("mb-1 block text-[0.75rem] font-medium uppercase leading-snug tracking-[0.08em] text-fg-3", from === "md" ? "md:hidden" : "lg:hidden")} {...TPL}>
      {children}
    </span>
  );
}

const TH = "pb-3 pt-4 align-bottom text-[0.75rem] font-medium uppercase leading-snug tracking-[0.1em] text-fg-3";

export function CoverageSection({ p }: { p: OpenProposal }) {
  const c = p.coverage;
  const cell = "align-top text-[0.9375rem] leading-relaxed text-fg-2 md:py-4 md:pr-5";
  return (
    <Section id="coverage" title={c.title} lead={c.lead} wide>
      <p className="mb-6 max-w-[70ch] text-[1.0625rem] font-medium leading-snug text-fg">{coverageCountsLine(c.counts)}</p>
      {/* explicit roles: below md the rows are blocks, and some browsers drop a table's semantics with its display */}
      <table role="table" className="pp-coverage w-full border-collapse text-left max-md:block">
        <caption className="sr-only">{c.title}</caption>
        <colgroup className="max-md:hidden">
          <col className="w-[17%]" />
          <col className="w-[41%]" />
          <col className="w-[23%]" />
          <col className="w-[19%]" />
        </colgroup>
        {/* below md the heading row is for screen readers only; display:block lets its 1 px box clip the row (a table
            group ignores overflow, and its full-width row widened the page on phones) */}
        <thead role="rowgroup" className="max-md:sr-only max-md:block md:border-b md:border-line-2" {...TPL}>
          <tr role="row">
            <th role="columnheader" scope="col" className={cn(TH, "pr-5")}>
              Area
            </th>
            <th role="columnheader" scope="col" className={cn(TH, "pr-5")}>
              In the core build
            </th>
            <th role="columnheader" scope="col" className={cn(TH, "pr-5")}>
              Add-on
            </th>
            <th role="columnheader" scope="col" className={TH}>
              Later, or never
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:block">
          {c.rows.map((r) => (
            <tr key={r.area} role="row" className="pp-keep border-t border-line max-md:flex max-md:flex-col max-md:gap-3 max-md:py-5">
              <th role="rowheader" scope="row" className="align-top text-[1rem] font-semibold leading-snug text-fg md:py-4 md:pr-5">
                {/* a row whose module block has its own id links to it (plan 4.1.1 C) */}
                {r.anchor ? (
                  <a href={`#${r.anchor}`} className={INLINE_LINK}>
                    {r.area}
                  </a>
                ) : (
                  r.area
                )}
              </th>
              <td role="cell" className={cell}>
                <CellLabel from="md">In the core build</CellLabel>
                {r.core}
              </td>
              <td role="cell" className={cn(cell, !r.addOn && "max-md:hidden")}>
                {r.addOn && (
                  <>
                    <CellLabel from="md">Add-on</CellLabel>
                    {r.addOn}
                  </>
                )}
              </td>
              <td role="cell" className={cn(cell, "md:pr-0", !r.later && "max-md:hidden")}>
                {r.later && (
                  <>
                    <CellLabel from="md">Later, or never</CellLabel>
                    {r.later}
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

export function MarketsSection({ p }: { p: OpenProposal }) {
  const m = p.markets;
  const cell = "align-top text-[0.9375rem] leading-relaxed text-fg-2 lg:py-4 lg:pr-5";
  const heads = ["On a bill", "Records and connections", "Where the data lives", "AI at launch"] as const;
  // the "More" column, only while at least one row's guide is public: with every guide still held, its heading sat
  // over seven empty cells (Lintora's table, on the page and in the PDF; review, 11 Oct 2026). A table whose guides
  // are public prints the column as before, a row without one keeping its cell empty
  const more = m.rows.some((r) => r.post && printable(r.post.href));
  return (
    <Section id="countries" title={m.title} lead={m.lead} wide className="pp-markets">
      {/* one table, seven rows, no per-country headings; kept together in print */}
      <div className="pp-keep">
        <table role="table" className="w-full border-collapse text-left max-lg:block">
          <caption className="sr-only">{m.title}</caption>
          <thead role="rowgroup" className="max-lg:sr-only max-lg:block lg:border-b lg:border-line-2" {...TPL}>
            <tr role="row">
              <th role="columnheader" scope="col" className={cn(TH, "pr-5")}>
                Country (currency)
              </th>
              {heads.map((h) => (
                <th key={h} role="columnheader" scope="col" className={cn(TH, "pr-5")}>
                  {h}
                </th>
              ))}
              {more && (
                <th role="columnheader" scope="col" className={TH}>
                  More
                </th>
              )}
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-lg:block">
            {m.rows.map((r) => {
              // its guide, linked only while the post is public; else the cell stays empty
              const post = r.post && printable(r.post.href) ? r.post : undefined;
              const values = [r.bill, r.records, r.data, r.ai];
              return (
                <tr key={r.country} role="row" className="pp-keep border-t border-line max-lg:flex max-lg:flex-col max-lg:gap-3 max-lg:py-5">
                  <th role="rowheader" scope="row" className="align-top text-[1rem] font-semibold leading-snug text-fg lg:py-4 lg:pr-5">
                    {r.country} <span className="font-normal text-fg-2">({r.currency})</span>
                  </th>
                  {values.map((v, i) => (
                    <td key={heads[i]} role="cell" className={cell}>
                      <CellLabel from="lg">{heads[i]}</CellLabel>
                      {v}
                    </td>
                  ))}
                  {more && (
                    <td role="cell" className={cn(cell, "lg:pr-0", !post && "max-lg:hidden")}>
                      {post && (
                        <TextLink href={post.href} className="text-[0.9375rem] text-fg decoration-line-3 hover:text-blue-300 hover:decoration-blue-300">
                          {post.label}
                        </TextLink>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-6 max-w-[78ch] text-[1rem] leading-relaxed text-fg-2">{m.note}</p>
    </Section>
  );
}

/* ———————————————— 15. price, 16. extras ———————————————— */

/** A sentence with the words of its link linked where they appear in it (else the link after the sentence) */
function Linked({ text, link }: { text: string; link: ProposalLink }) {
  const at = text.indexOf(link.label);
  const a = (
    <a href={link.href} className="font-medium underline decoration-[#0b0d12]/35 underline-offset-[4px] hover:decoration-[#0b0d12]">
      {link.label}
    </a>
  );
  if (at < 0)
    return (
      <>
        {text} {a}
      </>
    );
  return (
    <>
      {text.slice(0, at)}
      {a}
      {text.slice(at + link.label.length)}
    </>
  );
}

export function OpenPriceSection({ p }: { p: OpenProposal }) {
  const pr = p.prices;
  const ids: PriceId[] = [pr.core, ...pr.rows];
  const markets = tableMarkets(ids);
  const careNote = ids.some((id) => markets.some((c) => gulfCareCell(id, c)));
  const hosting = ids.some((id) => getPrice(id).includesHosting);
  const line = "text-[1rem] leading-relaxed sm:text-[1.0625rem]";
  const small = "text-[0.875rem] leading-relaxed text-[#0b0d12]/80";
  return (
    // the H2 names the product and says the price is in the reader's own currency (plan 4.1.1 K)
    <Section id="price" title={`${p.productName} price, in your currency`} wide breakBefore tpl>
      <div className="pp-keep pp-price rounded-panel bg-[#f1ece2] p-6 text-[#0b0d12] sm:p-9 lg:p-10">
        <p className="text-[0.8125rem] font-semibold leading-snug" {...TPL}>
          From
        </p>
        <p className="mt-1 text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] font-semibold leading-none tracking-[-0.045em] tnum">{fromIn(pr.core, markets[0])}</p>
        {markets.length > 1 && (
          <p className={cn("mt-3 max-w-[60ch]", line)}>
            {getPrice(pr.core).name}: {marketsLine(pr.core, { only: markets.slice(1) })}
          </p>
        )}
        {/* the seven-market table: every market from lg and on paper; one market at a time below lg, India first */}
        <div className="mt-7">
          <MarketSwitch markets={markets.map((c) => ({ code: c, name: MARKET_NAMES[c] }))} label="Show the prices for">
            <table role="table" className="pp-market-table w-full border-collapse text-left text-[0.9375rem] leading-snug">
              <caption className="sr-only">Starting prices in each market, before tax</caption>
              <thead role="rowgroup" className="border-b border-[#0b0d12]/25" {...TPL}>
                <tr role="row" className="[&_th]:pb-3 [&_th]:align-bottom [&_th]:text-[0.75rem] [&_th]:font-medium [&_th]:uppercase [&_th]:leading-snug [&_th]:tracking-[0.08em] [&_th]:text-[#0b0d12]/75">
                  <th role="columnheader" scope="col" className="pr-4">
                    What it buys
                  </th>
                  {markets.map((c) => (
                    <th key={c} role="columnheader" scope="col" data-cur={c} className="px-3 text-right lg:px-2">
                      {MARKET_NAMES[c]}{" "}({c})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {ids.map((id) => {
                  const row = getPrice(id);
                  // a monthly row says "a month" once, under its name, so seven cells don't each repeat it
                  const monthly = row.unit === "month";
                  return (
                    <tr key={id} role="row" className="border-b border-[#0b0d12]/15">
                      <th role="rowheader" scope="row" className="py-4 pr-4 align-top font-normal lg:min-w-[13rem]">
                        <span className="block font-semibold">{row.name}</span>
                        <span className="mt-1 block text-[0.875rem] text-[#0b0d12]/80">
                          {row.detail ? `${row.detail} · ` : ""}
                          {monthly ? `a month, ${row.timeline}` : row.timeline}
                        </span>
                      </th>
                      {markets.map((c) => (
                        <td key={c} role="cell" data-cur={c} className="whitespace-nowrap px-3 py-4 text-right align-top font-semibold tnum lg:px-2">
                          {/* a market the row doesn't print in: on request */}
                          {marketsFor(id).includes(c) ? fromIn(id, c, { unit: false }) : "On request"}
                          {gulfCareCell(id, c) && (
                            <sup className="ml-0.5 font-normal">
                              <a href="#price-gulf-care" className="no-underline">
                                <span aria-hidden>*</span>
                                <span className="sr-only">Gulf care note</span>
                              </a>
                            </sup>
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </MarketSwitch>
          {careNote && (
            <p id="price-gulf-care" className={cn("mt-3", small)}>
              <span aria-hidden>* </span>Care in the Gulf: {pr.gulfCare}.
            </p>
          )}
        </div>
        {/* the add-on ladder, computed from the rows */}
        <p className={cn("mt-6 max-w-[90ch]", line)}>
          <span className="font-semibold" {...TPL}>
            With the add-ons:
          </span>{" "}
          {ladderLine(pr)}.
        </p>
        <div className="mt-6 flex max-w-[78ch] flex-col gap-3">
          <p className={line}>{pr.why}</p>
          <p className={line}>
            <Linked text={pr.includes.text} link={pr.includes.link} />
          </p>
          <p className={small}>
            {GULF_DINAR_NOTE} {pr.gulfPack}
          </p>
          <p className={small}>
            Every price is {TAX_LINE}. AED prices are {AED_VAT_NOTE}.
          </p>
          <p className={small}>{hosting ? AT_COST_USAGE : AT_COST}</p>
          <p className={cn(line, "font-semibold")}>{pr.payment}</p>
          <p className={small} {...TPL}>
            {p.reviewLine ?? reviewedLine()}
          </p>
        </div>
        <Ctas p={p} place="price" onLight pdf className="mt-7" />
      </div>
    </Section>
  );
}

export function OpenExtrasSection({ p }: { p: OpenProposal }) {
  const call = callSetLine(p.prices);
  return (
    <Section id="extras" title="Optional extras, priced" wide tpl>
      <ul className="pp-extras border-t border-line">
        {p.extras.map((x) => {
          const row = x.price && !x.quoted ? getPrice(x.price) : undefined;
          return (
            <li key={x.name} className="pp-keep grid gap-2 border-b border-line py-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-8">
              <div className="min-w-0">
                <h3 className="text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">{x.name}</h3>
                {x.detail && <p className={cn("mt-1.5", LINE)}>{x.detail}</p>}
              </div>
              <div className="min-w-0">
                {row && x.price ? (
                  <p className="text-[1rem] font-semibold leading-snug text-fg">
                    From {marketsLine(x.price)}
                    {/* the timeline sits on its own line on screen; without CSS the two ran together ("BHD 8004 to 6
                        weeks"), so the words between them are in the HTML for readers that ignore the layout */}
                    <span className="sr-only" {...TPL}>
                      . Takes{" "}
                    </span>
                    <span className="mt-0.5 block text-[0.875rem] font-normal text-fg-3">{row.timeline}</span>
                  </p>
                ) : (
                  <p className="text-[1rem] font-semibold leading-snug text-fg">Quoted</p>
                )}
                <p className={cn("mt-2", LINE)}>{x.note}</p>
              </div>
            </li>
          );
        })}
      </ul>
      {call && <p className="mt-6 max-w-[78ch] text-[1rem] font-medium leading-relaxed text-fg">{call}.</p>}
    </Section>
  );
}

/* ———————————————— 19. questions, 20. next steps ———————————————— */

export function OpenFaqSection({ p }: { p: OpenProposal }) {
  return (
    <Section id="questions" title={p.headings.faqs}>
      <div className="pp-faqs border-t border-line">
        {p.faqs.map((f) => (
          <div key={f.q} className="pp-keep border-b border-line py-5">
            <h3 className="text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">{f.q}</h3>
            <p className="mt-2 max-w-[62ch] leading-relaxed text-fg-2">{f.a}</p>
            {/* a short answer may point at the section that says it in full ("#builder") */}
            {f.link && printable(f.link.href) && <LineLink link={f.link} className="mt-1" />}
          </div>
        ))}
      </div>
      <Ctas p={p} place="questions" className="pp-screen-only mt-7" />
    </Section>
  );
}

export function OpenNextStepsSection({ p }: { p: OpenProposal }) {
  const host = site.url.replace(/^https?:\/\//, "");
  const contactLink =
    "inline-flex min-h-11 items-center text-[1rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";
  // the walk-through is step 2, before the step that asks for the advance (plan 4.1.1 L); without it the steps are the content's own
  const walk = p.walkthrough?.step;
  const steps = walk ? [...p.nextSteps.slice(0, 1), walk, ...p.nextSteps.slice(1)] : p.nextSteps;
  return (
    <Section id="next-steps" title="Next steps" wide tpl>
      <div className="pp-next grid gap-8 lg:grid-cols-12 lg:gap-16">
        <ol className="border-t border-line lg:col-span-7">
          {steps.map((s, i) => (
            <li key={s} className="pp-keep flex items-start gap-4 border-b border-line py-4">
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-[6px] bg-[#c6f432] text-[0.9375rem] font-semibold text-[#0b0d12] tnum">
                {i + 1}
              </span>
              {/* the walk-through's words are the same on every open proposal, so the family lint skips them */}
              <span className="pt-1.5 text-[1.0625rem] leading-snug text-fg" {...tplAttr(Boolean(walk) && i === 1)}>
                {s}
              </span>
            </li>
          ))}
        </ol>
        <div className="pp-keep rounded-panel border border-line bg-surface-1 p-6 sm:p-8 lg:col-span-5">
          {/* the contact block is the template's, the same on every proposal */}
          <div {...TPL}>
            <h3 className="text-h4 font-semibold text-fg">Contact</h3>
            <address className="mt-3 text-[0.9375rem] not-italic leading-relaxed text-fg-2">{site.nap}</address>
            <ul className="mt-3 flex flex-col">
              <li>
                <a href={site.phoneHref} className={contactLink}>
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={contactLink}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`${site.url}/`} className={contactLink}>
                  {host}
                </a>
              </li>
            </ul>
            <p className="mt-3 text-[0.875rem] leading-snug text-fg-3">Prepared by {keepHyphenated(p.preparedBy)}</p>
          </div>
          <Ctas p={p} place="next-steps" walkthrough className="mt-6" />
        </div>
      </div>
    </Section>
  );
}
