/**
 * "Which kinds of institutions do you market?" (push 23, spec §2.2): an
 * industry page's buyer blocks, from Industry.buyerSections, after "What we
 * do about it." and before the playbook band. Rendered only for industries
 * that have them (education's six).
 *
 * Each block is an <article> with a shareable id (marketlube.in/industries/
 * education#schools lands on it, under the fixed nav): its H3, its
 * paragraphs and a short "Read next" link list (links, never prose; a post
 * that isn't public yet shows as plain text until its day). A `card` points
 * to the buyer's own page instead: a flat block in the industry's colour
 * with one button, left out while that page is below its gate
 * (src/lib/gates.ts segmentIndexable), so the hub never links a noindex
 * buyer page. No images in the blocks.
 *
 * Phones (below md): the card stays in view and each row folds into a
 * Disclosure row, its H3 as the summary (push 23 round 1: open, the five
 * rows made the section 7.5 screens at 390 x 844; MOBILE-DESIGN-PLAN §3.3,
 * §5.2, fold, never delete: every word and link stays in the HTML). From md
 * up the rows are open, laid out as before. An address that names a row
 * (#schools, a post's link, the FAQ's links to two rows) opens it: an inline
 * script on the first load, before the first paint, and <OpenOnHash> after
 * that (src/lib/open-on-hash.ts).
 *
 * SEO lint: the H2 is a content H2 (h2-family counts it); the section is
 * marked data-lint-buyer-sections, the text the overlap check holds against
 * E7 (digital-marketing-for-educational-institutions).
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import type { BuyerBlock, BuyerSections as BuyerSectionsContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Disclosure } from "@/components/ui/Disclosure";
import { isHeldHref, MultiLinkedText } from "@/components/ui/LinkedText";
import { OpenOnHash } from "@/components/ui/OpenOnHash";
import { Reveal } from "@/components/motion/Reveal";
import { SectionIntro } from "@/app/industries/_components/SectionIntro";
import { linksByParagraph } from "@/lib/linked-text";
import { openOnHashScript } from "@/lib/open-on-hash";
import { cn } from "@/lib/cn";

/** Shareable block ids land under the fixed nav */
const ANCHOR = "scroll-mt-[calc(var(--nav-h)+1rem)]";
/** The section's id: the address of the whole section, and the scope the rows open in */
const SECTION_ID = "who-we-market";
const READ_LINK =
  "group/lk inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:decoration-fg";

export function BuyerSections({ sections, colour }: { sections: BuyerSectionsContent; colour: { bg: string; fg: string } }) {
  // a card links its buyer page only while that page is indexable; below its gate the card stays out
  const blocks = sections.blocks.filter((b) => !(b.card && b.button && isHeldHref(b.button.href)));
  if (!blocks.length) return null;
  const cards = blocks.filter((b) => b.card);
  const rows = blocks.filter((b) => !b.card);

  return (
    <>
      <section id={SECTION_ID} data-lint-buyer-sections="" className={cn("container-x section-y", ANCHOR)}>
        <SectionIntro content label={sections.label} title={sections.h2} lead={sections.lead} />

        {cards.map((b) => (
          <Reveal key={b.id} y={16}>
            <Card block={b} colour={colour} />
          </Reveal>
        ))}

        {rows.length > 0 && (
          <div className={cn("border-t border-line", cards.length > 0 && "mt-10 md:mt-14")}>
            {rows.map((b) => (
              <Row key={b.id} block={b} />
            ))}
          </div>
        )}
      </section>
      {rows.length > 0 && (
        <>
          {/* first load: the row the address names opens as the HTML is parsed, before the first paint */}
          <script dangerouslySetInnerHTML={{ __html: openOnHashScript(SECTION_ID) }} />
          <OpenOnHash scope={SECTION_ID} />
        </>
      )}
    </>
  );
}

/** A buyer with its own page: a flat block in the industry's colour, the paragraph and one button */
function Card({ block: b, colour }: { block: BuyerBlock; colour: { bg: string; fg: string } }) {
  const links = linksByParagraph(b.paragraphs, b.links);
  return (
    <article
      id={b.id}
      className={cn("grid gap-6 rounded-[6px] p-5 sm:p-7 md:p-10 lg:grid-cols-12 lg:gap-10", ANCHOR)}
      style={{ backgroundColor: colour.bg, color: colour.fg }}
    >
      <h3 className="max-w-[18ch] text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.035em] lg:col-span-5">
        {b.h3}
      </h3>
      <div className="flex flex-col items-start gap-6 lg:col-span-7">
        {b.paragraphs.map((p, i) => (
          <p key={i} className="max-w-[62ch] text-[1.0625rem] leading-relaxed opacity-90">
            <MultiLinkedText text={p} links={links[i]} className="underline decoration-current/40 underline-offset-4 hover:decoration-current" />
          </p>
        ))}
        {b.button && (
          // phones: the label wraps inside the pill ("Marketing for study abroad consultancies" is wider than a
          // 390 px card, and a pill that can't wrap widens the page, so the phone zooms out)
          <Button
            href={b.button.href}
            variant="ink"
            size="lg"
            arrow
            className="max-sm:h-auto max-sm:min-h-13 max-sm:max-w-full max-sm:whitespace-normal max-sm:py-3 max-sm:text-left"
          >
            {b.button.label}
          </Button>
        )}
      </div>
    </article>
  );
}

/**
 * A buyer without its own page: the H3 beside its paragraphs and the "Read next" list. Phones: a fold-out
 * row, the H3 as its summary (the hairline under each row, the list's top line on the wrapper). md up: open,
 * the H3 a plain heading above the body, beside it from lg (the 12-column 4 + 8 split as two tracks, so
 * the summary and the body are the two grid items, ::details-content or not).
 */
function Row({ block: b }: { block: BuyerBlock }) {
  const links = linksByParagraph(b.paragraphs, b.links);
  return (
    <article id={b.id} className={ANCHOR}>
      <Disclosure
        summary={<span className="block md:max-w-[18ch]">{b.h3}</span>}
        headingAs="h3"
        openFrom="md"
        className="md:grid md:gap-5 md:py-12 lg:grid-cols-[minmax(0,calc(33.333%-1.6667rem))_minmax(0,1fr)] lg:gap-10"
        summaryClassName="text-h4 font-semibold md:min-h-0 md:items-start md:py-0 md:text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] md:leading-[1.1] md:tracking-[-0.03em]"
        contentClassName="flex flex-col gap-5 pb-7 pt-1 md:pb-0 md:pt-0"
      >
        {b.paragraphs.map((p, i) => (
          <p key={i} className={cn("max-w-[66ch] leading-relaxed", i === 0 ? "text-[1.0625rem] text-fg" : "text-fg-2")}>
            <MultiLinkedText text={p} links={links[i]} />
          </p>
        ))}
        {b.readNext && b.readNext.length > 0 && (
          <div className="mt-1">
            <p className="text-[0.8125rem] font-medium text-fg-3">Read next</p>
            <ul className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">
              {/* keyed by label, never by href: a key rides in the RSC payload, and a held post's URL must not (seo-lint "scheduled") */}
              {b.readNext.map((r) => (
                <li key={r.label}>
                  <ReadNext href={r.href} label={r.label} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Disclosure>
    </article>
  );
}

/**
 * One "Read next" link: another site in a new tab; a post or buyer page that isn't open yet as its plain words. The
 * words and the arrow share one line box, so a label that wraps on a phone keeps its arrow after the last word.
 */
function ReadNext({ href, label }: { href: string; label: string }) {
  if (isHeldHref(href)) return <span className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg-2">{label}</span>;
  const text = (
    <span>
      {label}
      <ArrowRight
        aria-hidden
        className="ml-1.5 inline size-4 align-[-0.2em] transition-transform duration-200 group-hover/lk:translate-x-0.5"
      />
    </span>
  );
  if (/^https?:\/\//.test(href))
    return (
      <a href={href} target="_blank" rel="noopener" className={READ_LINK}>
        {text}
      </a>
    );
  return (
    <Link href={href} className={READ_LINK}>
      {text}
    </Link>
  );
}
