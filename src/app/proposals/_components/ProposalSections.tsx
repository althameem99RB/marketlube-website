/**
 * The proposal template's sections (src/app/proposals/[slug]/page.tsx), in
 * the content contract's order: header (the print cover), tour, at a
 * glance, summary, needs, roles, sample screens, a day, tech, customise and
 * other software, work, timeline, price, extras, included, terms, FAQs,
 * next steps and contact, related pages. Server components, no client
 * JavaScript of their own (the sample screens bring theirs).
 *
 * Look (Art direction v3): the site's dark page, Poppins, hairline rules,
 * flat solid colour blocks with ink type (the lime cover card, the cream
 * "at a glance" and price blocks, the sun "customise" block, the cyan
 * "other software" block) and real work. No glows, glass or gradients.
 * Mobile first: every grid is one column on a phone.
 *
 * Print and the PDF (proposal.css, scripts/proposal-pdf.mjs): the header
 * becomes a cover page, the page turns light with the colour blocks kept,
 * `data-print-break` starts the tour, the sample screens and the price on
 * new pages (everything else flows, a heading always with its content),
 * `pp-keep` keeps a card whole, `pp-screen-only` and `pp-print-only` swap
 * the interactive parts for still ones (the tour prints as a block saying
 * where to watch it, the sample screens as their static copy).
 *
 * Links follow the site's rules: a case study the live site may not link
 * yet (components/case-studies/linkable.ts), a service page held out of
 * search (lib/gates.ts) or a post that isn't public yet (scheduled, or not
 * written: lib/blog.ts publicSlugs) is never linked: a work card keeps its
 * words without the link; an "other software" or related link is left out.
 *
 * These sections are a client proposal's (SafarDesk's), byte for byte as
 * they shipped; an open proposal (Odanta, 11 Oct 2026) renders its own
 * (./OpenSections.tsx), which share the pieces exported here.
 *
 * SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 * plan.md 4.1.2, PP4): SafarDesk's H1 now carries the product's name and
 * its phrase in one line, so the header sets an H1 that long in the open
 * proposals' smaller size and leaves the second line out when the content's
 * `subtitle` is empty. Nothing else on its page changed: the "At a glance"
 * block takes an optional slot under it (an open proposal's jump row) and a
 * need takes an optional id, and SafarDesk's content sets neither.
 */
import Image from "next/image";
import type { ReactNode } from "react";
import { Check, Download, Minus, Play } from "lucide-react";
import Link from "@/components/ui/IntentLink";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { DisplayTitle } from "@/components/sections/PageHero";
import { Logo } from "@/components/brand/Logo";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { proposalPath } from "@/content/proposals";
import type { ClientProposal, Proposal, ProposalLink } from "@/content/proposals/types";
import { heldPost } from "@/components/blog/scheduled-links";
import { publicSlugs } from "@/lib/blog";
import { serviceIndexable } from "@/lib/gates";
import { cn } from "@/lib/cn";
import { outsideLinkProps } from "@/lib/xale-links";
import { durationSeconds, durationWords, isoDay } from "../_lib/proposal-seo";
import { FilmPlayer } from "@/components/film/FilmPlayer";
import { siteFilm } from "@/components/film/film-items";
import type { ProposalKit } from "./kit-types";
import { TourPlayer } from "./TourPlayer";

/* ———————————————— shared pieces ———————————————— */

/**
 * An internal link the site may print: a case study the live site may link, a service page open to search, a post
 * that is public (never a scheduled or unwritten one: its URL must appear nowhere before its day), anything else
 */
export function linkable(href: string): boolean {
  const cs = /^\/case-studies\/([^/?#]+)$/.exec(href);
  if (cs) return Boolean(getCaseStudy(cs[1])) && isCaseStudyLinkable(cs[1]);
  const sv = /^\/services\/([^/?#]+)$/.exec(href);
  if (sv) {
    const s = getService(sv[1]);
    return Boolean(s && serviceIndexable(s));
  }
  if (heldPost(href, publicSlugs())) return false;
  return true;
}

export const internal = (href: string) => href.startsWith("/") && !href.startsWith("//");

/** A text link with the site's underline and arrow: next/link (on intent) inside the site, a new tab outside it */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const cls = cn(
    "group/lk inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-[5px] transition-colors duration-hover ease-hover",
    className,
  );
  const arrow = (
    <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/lk:translate-x-1">
      →
    </span>
  );
  return internal(href) ? (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  ) : (
    <a href={href} className={cls} {...outsideLinkProps(href)}>
      {children}
      {arrow}
    </a>
  );
}

/** The site's pill (components/ui/Button: base, ghost, lg) as a plain <a>, for the PDF: `download`, never next/link (which would prefetch the file) */
export const PILL =
  "group/btn relative inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-pill px-7 text-[1rem] font-medium tracking-[-0.005em] transition-[background-color,color,border-color,scale] duration-hover ease-hover active:scale-[0.97]";
export const PILL_GHOST = "border border-white/28 text-fg hover:border-white hover:bg-white hover:text-[#0b0d12]";
/** On a light block: an ink outline that fills on hover */
export const PILL_OUTLINE_INK = "border border-[#0b0d12]/35 text-[#0b0d12] hover:border-[#0b0d12] hover:bg-[#0b0d12] hover:text-[#f1ece2]";

/** "Start this project": WhatsApp's mark when it opens a chat, else the site's arrow */
export function StartButton({ link, variant = "lime" }: { link: ProposalLink; variant?: "lime" | "ink" }) {
  const chat = /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//.test(link.href);
  return (
    <Button href={link.href} variant={variant} size="lg" arrow={!chat}>
      {chat ? (
        <span className="flex items-center gap-2">
          <SocialIcon name="whatsapp" className="size-4" />
          {link.label}
        </span>
      ) : (
        link.label
      )}
    </Button>
  );
}

/** "Contact us": a pill in the tone of the surface it sits on */
export function ContactButton({ link, onLight = false }: { link: ProposalLink; onLight?: boolean }) {
  if (!onLight)
    return (
      <Button href={link.href} variant="ghost" size="lg">
        {link.label}
      </Button>
    );
  return internal(link.href) ? (
    <Link href={link.href} className={cn(PILL, PILL_OUTLINE_INK)}>
      {link.label}
    </Link>
  ) : (
    <a href={link.href} className={cn(PILL, PILL_OUTLINE_INK)}>
      {link.label}
    </a>
  );
}

/** A check or a dash before a list line (the lime tick prints in ink: proposal.css) */
export function Tick({ minus = false, className }: { minus?: boolean; className?: string }) {
  const Glyph = minus ? Minus : Check;
  return (
    <Glyph
      aria-hidden
      strokeWidth={2.5}
      className={cn("pp-tick mt-[0.2em] size-4 shrink-0", minus ? "pp-tick-minus text-fg-3" : "text-[#c6f432]", className)}
    />
  );
}

/** A day the content wrote for people, in a <time> with its ISO date when it can be read */
export function Day({ text }: { text: string }) {
  const iso = isoDay(text);
  return iso ? <time dateTime={iso}>{text}</time> : <>{text}</>;
}

/**
 * The attribute that marks the template's own words (headings and labels every proposal shares, the contact block)
 * on an open proposal, so the proposal-family lint measures only what is new; nothing on a client proposal
 */
export const tplAttr = (on?: boolean): { "data-lint-template"?: "" } => (on ? { "data-lint-template": "" } : {});

/** Small label over a value or a list (12 to 13 px, the site's meta grey) */
export const LABEL = "text-[0.8125rem] leading-snug text-fg-3";
/** A line of body copy in a list */
export const LINE = "text-[0.9375rem] leading-snug text-fg-2 sm:text-[1rem]";

/** A title or a name that never breaks inside a hyphenated word: on a phone, "Take the 36-second tour" wrapped as "Take the 36-" over "second tour", and "co-founder" as "co-" over "founder" */
export function keepHyphenated(title: string): ReactNode {
  const parts = title.split(/(\S+-\S+)/);
  return parts.length === 1
    ? title
    : parts.map((s, i) =>
        i % 2 ? (
          <span key={i} className="whitespace-nowrap">
            {s}
          </span>
        ) : (
          s
        ),
      );
}

/**
 * A section: the hairline rule, its H2 (and an optional lead) beside the content from lg (`wide`: above it, the
 * content full width). `breakBefore` starts it on a new page in print.
 */
export function Section({
  id,
  title,
  lead,
  children,
  wide = false,
  breakBefore = false,
  className,
  tpl = false,
}: {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  wide?: boolean;
  breakBefore?: boolean;
  className?: string;
  /** The heading is the template's own words, shared by every proposal (data-lint-template: the family check skips it) */
  tpl?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-print-break={breakBefore ? "" : undefined}
      className={cn("pp-section container-x section-y-tight scroll-mt-[calc(var(--nav-h)+1rem)] max-sm:py-7", className)}
    >
      <div className="pp-rule border-t border-line pt-6 sm:pt-8 md:pt-10">
        <div className={cn("pp-section-grid grid gap-5 sm:gap-7", !wide && "lg:grid-cols-12 lg:gap-16")}>
          <div className={cn("pp-section-head min-w-0", !wide && "lg:col-span-5")}>
            <h2 id={`${id}-title`} className="text-h2 text-balance text-fg" {...(tpl ? { "data-lint-template": "" } : {})}>
              {keepHyphenated(title)}
            </h2>
            {lead && <p className="mt-3 max-w-[56ch] text-pretty text-lead text-fg-2 sm:mt-4">{lead}</p>}
          </div>
          <div className={cn("min-w-0", !wide && "lg:col-span-7 lg:pt-2")}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/* ———————————————— 1. header: the cover ———————————————— */

/** An H1 longer than this is a whole line, not a name: it takes the smaller size ("Student and Driver Management Platform" was 38) */
const LONG_H1 = 48;

function CoverCard({ p }: { p: Proposal }) {
  const row = "border-t border-[#0b0d12]/20 pt-3";
  const dt = "text-[0.8125rem] leading-snug text-[#0b0d12]/70";
  return (
    <aside
      aria-label="About this proposal"
      className="pp-cover-card hero-fade rounded-panel bg-[#c6f432] p-6 text-[#0b0d12] [--d:0.45s] sm:p-8 lg:ml-auto lg:w-full lg:max-w-[30rem]"
    >
      <p className="text-[0.8125rem] font-semibold leading-snug">The product</p>
      <p className="mt-1 break-words text-[clamp(2.75rem,2.1rem+2.8vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">{p.productName}</p>
      <dl className="mt-6 grid gap-x-6 gap-y-3 text-[0.9375rem] leading-snug sm:grid-cols-2">
        <div className={cn(row, "sm:col-span-2")}>
          <dt className={dt}>Prepared for</dt>
          <dd className="mt-0.5 font-medium">{p.preparedFor}</dd>
        </div>
        <div className={cn(row, "sm:col-span-2")}>
          <dt className={dt}>Prepared by</dt>
          <dd className="mt-0.5 font-medium">{keepHyphenated(p.preparedBy)}</dd>
        </div>
        <div className={row}>
          <dt className={dt}>Date</dt>
          <dd className="mt-0.5 font-medium">
            <Day text={p.date} />
          </dd>
        </div>
        <div className={row}>
          <dt className={dt}>Valid until</dt>
          <dd className="mt-0.5 font-medium">
            <Day text={p.validUntil} />
          </dd>
        </div>
      </dl>
    </aside>
  );
}

export function ProposalHeader({ p, path }: { p: Proposal; path: string }) {
  return (
    <header className="pp-cover relative pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4.5rem)]">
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
              <span aria-hidden className="size-2 shrink-0 bg-[#c6f432]" />
              {p.kicker}
            </p>
            <h1 className="text-fg">
              {/* a short name keeps the display size; an H1 that is a whole line (the product's name with its phrase)
                  takes the open proposals' size, on the page and on the PDF's cover (proposal.css .pp-open-h1) */}
              <DisplayTitle
                lines={[p.h1]}
                className={
                  p.h1.length > LONG_H1
                    ? "pp-open-h1 text-[clamp(2.25rem,1.35rem+3.2vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
                    : "text-display-l mb-[calc(0.12em_+_1rem)]"
                }
              />
              {p.subtitle && (
                <>
                  {" "}
                  <span className="hero-lift block max-w-[34ch] text-balance text-h3 font-normal tracking-[-0.02em] text-fg-2 [--d:0.3s]">
                    {p.subtitle}
                  </span>
                </>
              )}
            </h1>
            <div className="pp-screen-only hero-fade mt-8 flex flex-wrap items-center gap-3 [--d:0.4s] md:mt-9">
              <StartButton link={p.cta.start} />
              {/* below 360 px the label wraps inside the pill (it reached 333 px on a 320 px phone and pushed the page sideways) */}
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
            {/* print and the PDF: the two calls to action on the cover too (the row above, with the download, is screen-only) */}
            <div className="pp-print-only pp-cover-actions">
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <StartButton link={p.cta.start} />
                <ContactButton link={p.cta.contact} />
              </div>
            </div>
          </div>
          <CoverCard p={p} />
        </div>
      </div>
    </header>
  );
}

/* ———————————————— 2. the product tour ———————————————— */

/** "36-second" for the print line ("Watch the 36-second tour at ..."), from the content's tour.duration; a film of a minute or more is named without its length */
const tourLength = (sec: number | undefined) => (sec && sec < 60 ? `${sec}-second ` : "");

export function TourSection({ p, kit }: { p: ClientProposal; kit: ProposalKit }) {
  const sec = durationSeconds(p.tour.duration);
  const pageHref = `${site.url}${proposalPath(p.slug)}`;
  const film = kit.film;
  // the film viewer's copy ("Watch full screen"): how it was made, the AI voice-over labelled (the site labels AI-made media)
  const viewer = film && siteFilm(film, { title: film.title, line: "Sample screens with made-up data · motion designed in code", ai: "AI voice-over" });
  return (
    <Section id="tour" title={p.tour.title} wide breakBefore>
      <figure className="pp-keep">
        {/* on screen: the film. With a film object (kits.tsx) it plays as the home page's brand film does (FilmPlayer:
            muted once mostly in view, the sound one press away, CC, "Watch full screen"); else the plain player, which
            says the tour is coming until its file is published (TourPlayer) */}
        {film && viewer ? (
          <FilmPlayer
            film={film}
            name={`the ${p.productName} tour`}
            viewer={viewer}
            sizes={{ wide: "(min-width: 1680px) 1520px, (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)" }}
            className="pp-screen-only aspect-video rounded-panel border border-line"
            tapToggle
          />
        ) : (
          <div className="pp-screen-only relative aspect-video overflow-hidden rounded-panel border border-line bg-surface-1">
            <TourPlayer
              src={p.tour.src}
              poster={p.tour.poster}
              label={`${p.productName} tour, with sample data`}
              describedBy="tour-caption"
              screensHref={kit.Screens ? "#screens" : undefined}
            />
          </div>
        )}
        {/* print and the PDF: a page can't play the film, so a solid block says where to watch it (a link in the PDF) */}
        <a
          href={pageHref}
          className="pp-print-only pp-tour-print rounded-panel bg-[#c6f432] px-6 py-5 text-[#0b0d12] no-underline sm:px-7 sm:py-6"
        >
          <span className="flex items-center gap-4">
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[#0b0d12] text-[#c6f432]">
              <Play className="ml-0.5 size-5" fill="currentColor" strokeWidth={0} />
            </span>
            <span className="min-w-0 text-[1.125rem] font-medium leading-snug">
              Watch the {tourLength(sec)}tour at{" "}
              <span className="block text-[1rem] font-semibold [overflow-wrap:anywhere]">{pageHref.replace(/^https?:\/\//, "")}</span>
            </span>
          </span>
        </a>
        <figcaption id="tour-caption" className="mt-3 flex flex-col gap-2 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <span className="max-w-[70ch] text-[0.875rem] leading-relaxed text-fg-2">{p.tour.caption}</span>
          <span className="pp-screen-only flex shrink-0 flex-wrap items-center gap-2 text-[0.8125rem] text-fg-3">
            <span className="rounded-[4px] bg-surface-2 px-2 py-0.5 font-medium text-fg-2">Sample data</span>
            {sec && <span>{durationWords(sec)}</span>}
          </span>
        </figcaption>
      </figure>
    </Section>
  );
}

/* ———————————————— 3. at a glance, 4. summary ———————————————— */

/** `after`: a row under the block (an open proposal's jump row, SEO release 1); absent, the section is as it shipped */
export function GlanceSection({ p, tpl, after }: { p: Proposal; tpl?: boolean; after?: ReactNode }) {
  return (
    <Section id="at-a-glance" title="At a glance" tpl={tpl}>
      <div className="pp-keep rounded-panel bg-[#f1ece2] px-5 py-3 text-[#0b0d12] sm:px-7 sm:py-4">
        <dl className="grid grid-cols-2 gap-x-5 sm:grid-cols-3 sm:gap-x-7">
          {p.atAGlance.map((it) => (
            <div key={it.label} className="border-t border-[#0b0d12]/15 py-3 first:border-t-0 sm:py-4 [&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+3)]:border-t-0">
              <dt className="text-[0.8125rem] leading-snug text-[#0b0d12]/70">{it.label}</dt>
              <dd
                className={cn(
                  "mt-1 font-semibold tracking-[-0.02em]",
                  it.value.length <= 8 ? "tnum text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)] leading-none" : "text-[1rem] leading-snug sm:text-[1.0625rem]",
                )}
              >
                {it.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {after}
    </Section>
  );
}

export function SummarySection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  return (
    <Section id="summary" title="In short" tpl={tpl}>
      <div className="flex max-w-[62ch] flex-col gap-4">
        {p.summary.map((s, i) => (
          <p key={s} className={cn("pp-keep text-pretty text-lead", i === 0 ? "text-fg" : "text-fg-2")}>
            {s}
          </p>
        ))}
      </div>
    </Section>
  );
}

/* ———————————————— 5. the needs, 6. roles ———————————————— */

export function NeedsSection({ p }: { p: Proposal }) {
  return (
    <Section id="needs" title="What you asked for, and what you get" lead={`Each of your ${p.needs.length} needs, in your words, and the part of ${p.productName} that does it.`} wide>
      <ol className="border-t border-line">
        {p.needs.map((n, i) => (
          <li
            key={n.need}
            id={n.anchor}
            className="pp-keep pp-need grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-4 border-b border-line py-5 md:grid-cols-[2.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-8 md:py-7"
          >
            <span aria-hidden className="grid size-9 place-items-center rounded-[6px] bg-[#c6f432] text-[0.9375rem] font-semibold text-[#0b0d12] tnum">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className={LABEL}>You asked for</p>
              <p className="mt-1 text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">{n.need}</p>
            </div>
            <div className="pp-need-get col-start-2 min-w-0 md:col-start-3">
              <p className={LABEL}>You get</p>
              <h3 className="mt-1 text-h4 font-semibold text-fg">{n.module}</h3>
              <ul className="mt-2.5 flex flex-col gap-1.5">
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

export function RolesSection({ p }: { p: Proposal }) {
  return (
    <Section id="roles" title="Who logs in, and what they see" wide>
      <ul className="border-t border-line">
        {p.roles.map((r) => (
          <li
            key={r.role}
            className="pp-keep pp-role grid gap-3 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-x-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)] md:py-6"
          >
            <h3 className="text-h4 font-semibold text-fg">{r.role}</h3>
            <div>
              <p className={LABEL}>Logs in with</p>
              <p className={cn("mt-1", LINE)}>{r.login}</p>
            </div>
            <div className="pp-role-sees sm:col-start-2 md:col-start-auto">
              <p className={LABEL}>Sees</p>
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

/* ———————————————— 7. sample screens (the proposal's own kit) ———————————————— */

export function ScreensSection({ p, kit }: { p: Proposal; kit: ProposalKit }) {
  const Screens = kit.Screens;
  const ScreensPrint = kit.ScreensPrint;
  if (!Screens) return null;
  return (
    <Section
      id="screens"
      title="Sample screens"
      lead={
        <>
          <span className="pp-screen-only">Tap through what each person sees.</span>
          <span className="pp-print-only pp-print-inline">What each person sees, screen by screen.</span> Every screen uses made-up data.
        </>
      }
      wide
      breakBefore
    >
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

/* ———————————————— 8. a day, 9. tech ———————————————— */

export function DaySection({ p }: { p: Proposal }) {
  return (
    <Section id="a-day" title={`A day with ${p.productName}`}>
      <ol className="border-t border-line">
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

export function TechSection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  return (
    <Section id="tech" title="How it is built" wide tpl={tpl}>
      <ul className="pp-grid-3 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {p.tech.map((t) => (
          <li key={t.title} className="pp-keep rounded-media border border-line bg-surface-1 p-5 sm:p-6">
            <h3 className="text-h4 font-semibold text-fg">{t.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{t.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ———————————————— 10. customise, 11. other software: two solid blocks ———————————————— */

/** `wrap` (an open proposal): a link label longer than a phone's width wraps inside its pill instead of widening the page */
export function CustomiseAndOtherSoftware({ p, wrap }: { p: Proposal; wrap?: boolean }) {
  const c = p.customise;
  const o = p.otherSoftware;
  const links = o.links.filter((l) => !internal(l.href) || linkable(l.href));
  return (
    <div className="pp-section container-x section-y-tight grid gap-4 max-sm:py-7 lg:grid-cols-12">
      <section
        id="customise"
        aria-labelledby="customise-title"
        className="pp-keep scroll-mt-[calc(var(--nav-h)+1rem)] rounded-panel bg-[#ffd23f] px-6 py-8 text-[#0b0d12] sm:px-10 sm:py-12 lg:col-span-7 lg:px-12 lg:py-14"
      >
        <h2 id="customise-title" className="max-w-[16ch] text-h2 text-balance">
          {c.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-pretty text-lead">{c.body}</p>
        <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2 sm:mt-9">
          {c.points.map((pt) => (
            <li key={pt} className="flex items-start gap-3 border-t border-[#0b0d12]/25 pt-3 text-[1rem] font-medium leading-snug">
              <Check aria-hidden strokeWidth={2.5} className="mt-[0.15em] size-[1.125rem] shrink-0" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </section>
      <section
        id="other-software"
        aria-labelledby="other-software-title"
        className="pp-keep flex scroll-mt-[calc(var(--nav-h)+1rem)] flex-col rounded-panel bg-[#4cc9ff] px-6 py-8 text-[#0b0d12] sm:px-10 sm:py-12 lg:col-span-5 lg:px-10 lg:py-14"
      >
        <h2 id="other-software-title" className="text-h2 text-balance">
          {o.title}
        </h2>
        <p className="mt-4 max-w-[48ch] text-pretty text-lead">{o.body}</p>
        {links.length > 0 && (
          <ul className="mt-7 flex flex-wrap gap-2.5 sm:mt-9 lg:mt-auto lg:pt-9">
            {links.map((l) => (
              <li key={l.href}>
                <Button href={l.href} variant="ink" size="md" arrow {...(wrap ? { className: "h-auto min-h-11 max-w-full whitespace-normal py-2.5 text-left" } : {})}>
                  {l.label}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/* ———————————————— 12. our work ———————————————— */

const workLinkLabel = (href: string) =>
  href.startsWith("/case-studies/") ? "Read the case study" : href.startsWith("/work/") ? "See the project" : "See more";

export function WorkSection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  // three across from lg, but two across when three would leave one card alone on the last row and two would not
  // (4 cards: 2 + 2, not 3 + 1); paper keeps three across (proposal.css .pp-grid-3), so the PDF is unchanged
  const n = p.work.length;
  const two = n % 3 === 1 && n % 2 === 0;
  return (
    <Section id="work" title="Work we have done" wide tpl={tpl}>
      <ul className={cn("pp-grid-3 grid gap-4 sm:grid-cols-2", !two && "lg:grid-cols-3")}>
        {p.work.map((w) => {
          const href = !internal(w.href) || linkable(w.href) ? w.href : undefined;
          return (
            <li key={w.name} className="pp-keep flex flex-col overflow-hidden rounded-media border border-line bg-surface-1">
              {w.image ? (
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                  {/* a screenshot wider than the 16:10 frame shows whole (a hairline of mat above and below); a taller one keeps its top */}
                  <Image
                    src={w.image.src}
                    alt={w.image.alt}
                    width={w.image.width}
                    height={w.image.height}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className={cn("size-full", w.image.width / w.image.height > 1.62 ? "object-contain" : "object-cover object-top")}
                  />
                </div>
              ) : (
                // described, never shown (no picture is ours to show): a flat word tile in the brand's indigo
                <div aria-hidden className="flex aspect-[16/10] items-end bg-[#280cf2] p-5 sm:p-6">
                  <span className="text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] font-semibold leading-none tracking-[-0.04em] text-white">{w.name}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className={LABEL}>{w.label}</p>
                <h3 className="mt-1 text-h4 font-semibold text-fg">{w.name}</h3>
                {/* words copied from another proposal's card carry data-lint-template (the family check skips them); new words follow, unmarked */}
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2" {...tplAttr(w.reused)}>
                  {w.what}
                </p>
                {w.more && <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{w.more}</p>}
                {href && (
                  <div className="mt-auto pt-3" {...tplAttr(tpl)}>
                    <TextLink href={href} className="text-[0.9375rem] text-fg decoration-line-3 hover:text-blue-300 hover:decoration-blue-300">
                      {workLinkLabel(href)}
                    </TextLink>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/* ———————————————— 13. timeline, 14. price ———————————————— */

export function TimelineSection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  return (
    <Section id="timeline" title="Timeline" wide tpl={tpl}>
      <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
        {p.timeline.map((t, i) => (
          <li key={`${t.when} ${t.what}`} className="pp-keep flex flex-col overflow-hidden rounded-media border border-line bg-surface-1">
            {/* the bar fills step by step: how far into the project this step reaches */}
            <span aria-hidden className="block h-1.5 bg-surface-2">
              <span className="block h-full bg-[#c6f432]" style={{ width: `${Math.round(((i + 1) / p.timeline.length) * 100)}%` }} />
            </span>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <span className={cn(LABEL, "tnum")} {...tplAttr(tpl)}>
                Step {i + 1}
              </span>
              <p className="mt-2 text-[1.25rem] font-semibold leading-tight tracking-[-0.015em] text-fg">{t.when}</p>
              <p className={cn("mt-2", LINE)}>{t.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function PriceSection({ p }: { p: ClientProposal }) {
  const pr = p.price;
  const line = "text-[1rem] leading-relaxed sm:text-[1.0625rem]";
  return (
    <Section id="price" title="Price" lead={<>This price is valid until <Day text={p.validUntil} />.</>} breakBefore>
      <div className="pp-keep rounded-panel bg-[#f1ece2] p-6 text-[#0b0d12] sm:p-9 lg:p-10">
        <p className="text-[0.8125rem] font-semibold leading-snug">Total</p>
        <p className="mt-1 text-[clamp(2.5rem,1.7rem+3.6vw,4.5rem)] font-semibold leading-none tracking-[-0.045em] tnum">{pr.total}</p>
        <p className={cn("mt-3 max-w-[48ch]", line)}>{pr.includes}</p>
        <dl className="mt-7 border-t border-[#0b0d12]/20">
          {pr.payments.map((pay) => (
            <div key={pay.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[#0b0d12]/20 py-4">
              <dt className={cn("min-w-0 flex-1", line)}>{pay.label}</dt>
              <dd className="whitespace-nowrap text-[1.25rem] font-semibold tracking-[-0.015em] tnum">{pay.amount}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-col gap-3">
          <p className={cn(line, "font-semibold")}>{pr.after}</p>
          <p className={line}>{pr.maintenance}</p>
          <p className={line}>{pr.domain}</p>
        </div>
        <p className="mt-6 border-t border-[#0b0d12]/20 pt-4 text-[0.875rem] leading-relaxed text-[#0b0d12]/75">{pr.currencyNote}</p>
        <div className="pp-actions mt-7 flex flex-wrap gap-3">
          <StartButton link={p.cta.start} variant="ink" />
          <ContactButton link={p.cta.contact} onLight />
        </div>
      </div>
    </Section>
  );
}

/* ———————————————— 15. extras, 16. included, 17. terms ———————————————— */

export function ExtrasSection({ p }: { p: Proposal }) {
  return (
    <Section id="extras" title="Optional extras">
      <ul className="border-t border-line">
        {p.extras.map((x) => (
          <li key={x.name} className="pp-keep grid gap-1 border-b border-line py-4 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6">
            <h3 className="text-[1.0625rem] font-medium leading-snug text-fg">{x.name}</h3>
            <p className={LINE}>{x.note}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function IncludedSection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  const list = (items: string[], minus: boolean) => (
    <ul className="mt-3 flex flex-col gap-2">
      {items.map((x) => (
        <li key={x} className={cn("flex gap-2.5", LINE)}>
          <Tick minus={minus} />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <Section id="included" title="What is included" tpl={tpl}>
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        <div className="pp-keep">
          <h3 className="text-h4 font-semibold text-fg" {...tplAttr(tpl)}>
            Included
          </h3>
          {list(p.included, false)}
        </div>
        <div className="pp-keep">
          <h3 className="text-h4 font-semibold text-fg" {...tplAttr(tpl)}>
            Not included
          </h3>
          {list(p.notIncluded, true)}
        </div>
      </div>
    </Section>
  );
}

export function TermsSection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  return (
    <Section id="terms" title="Terms" tpl={tpl}>
      <ol className="flex list-decimal flex-col gap-2.5 pl-5 marker:font-semibold marker:text-fg-3">
        {p.terms.map((t) => (
          <li key={t} className={cn("pl-1", LINE)}>
            {t}
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ———————————————— 18. FAQs (no FAQ markup: answers about our own price and offer) ———————————————— */

export function FaqSection({ p }: { p: Proposal }) {
  return (
    <Section id="questions" title="Questions you may have">
      <div className="border-t border-line">
        {p.faqs.map((f) => (
          <div key={f.q} className="pp-keep border-b border-line py-5">
            <h3 className="text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">{f.q}</h3>
            <p className="mt-2 max-w-[62ch] leading-relaxed text-fg-2">{f.a}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ———————————————— 19. next steps and contact, 20. related ———————————————— */

export function NextStepsSection({ p }: { p: Proposal }) {
  const host = site.url.replace(/^https?:\/\//, "");
  const contactLink = "inline-flex min-h-11 items-center text-[1rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";
  return (
    <Section id="next-steps" title="Next steps" wide>
      <div className="pp-next grid gap-8 lg:grid-cols-12 lg:gap-16">
        <ol className="border-t border-line lg:col-span-7">
          {p.nextSteps.map((s, i) => (
            <li key={s} className="pp-keep flex items-start gap-4 border-b border-line py-4">
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-[6px] bg-[#c6f432] text-[0.9375rem] font-semibold text-[#0b0d12] tnum">
                {i + 1}
              </span>
              <span className="pt-1.5 text-[1.0625rem] leading-snug text-fg">{s}</span>
            </li>
          ))}
        </ol>
        <div className="pp-keep rounded-panel border border-line bg-surface-1 p-6 sm:p-8 lg:col-span-5">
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
          <div className="pp-actions mt-6 flex flex-wrap gap-3">
            <StartButton link={p.cta.start} />
            <ContactButton link={p.cta.contact} />
          </div>
        </div>
      </div>
    </Section>
  );
}

export function RelatedSection({ p, tpl }: { p: Proposal; tpl?: boolean }) {
  const links = p.related.filter((l) => !internal(l.href) || linkable(l.href));
  if (!links.length) return null;
  return (
    // links only: left out of print and the PDF (the contact block carries the address, phone, email and site)
    <Section id="related" title="Related pages" className="pp-screen-only" tpl={tpl}>
      <ul className="flex flex-wrap gap-x-6 gap-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <TextLink href={l.href} className="text-[1rem] text-fg decoration-line-3 hover:text-blue-300 hover:decoration-blue-300">
              {l.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
