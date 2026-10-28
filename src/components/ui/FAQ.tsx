/**
 * FAQ accordion on native <details> — answers stay in the DOM (SEO + AI
 * answer engines), keyboard-accessible, zero JS. Emits FAQPage JSON-LD.
 * Editorial rows: hairlines, the question in large type, a plain plus that
 * turns into a cross (lime) when open. No numbering, no circles, no glow.
 * Opening is instant; the answer fades up (opacity + transform only — no
 * height animation, so nothing re-lays out frame by frame).
 * An answer may carry one in-body link (FAQ.link, LinkedText: a post that
 * isn't public yet stays plain text until its day), or several (FAQ.links,
 * beside `link`: MultiLinkedText, push 23); the markup keeps the plain
 * answer. Server Component (LinkedText reads the post schedule).
 *
 * `phoneFoldAfter` (phones, < 640): the questions after the first n fold
 * behind one "More questions" row, the kind of row the service pages'
 * "Pairs well with" and "More proof" folds use (Disclosure openFrom="sm").
 * Fold, never delete: every question and answer stays in the HTML and in the
 * JSON-LD, find-in-page opens the fold, and from sm it is always open with
 * its row hidden, so the list reads as before. Unset, every question shows;
 * only the SaaS explainer page sets it (push 24b verify round 2).
 */
import { JsonLd } from "@/components/seo/JsonLd";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText, MultiLinkedText } from "@/components/ui/LinkedText";
import { faqJsonLd } from "@/lib/seo";
import type { FAQ as FAQItem } from "@/content/types";
import { cn } from "@/lib/cn";

function FaqRow({ f }: { f: FAQItem }) {
  return (
    <details className="group/faq border-b border-line">
      <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-4 outline-offset-4 md:py-6 md:gap-10 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 text-pretty text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] font-medium leading-snug tracking-[-0.015em] text-fg">
          {f.question}
        </span>
        <span
          aria-hidden
          className="relative mt-[0.45em] grid size-4 shrink-0 place-items-center text-fg-3 transition-[transform,color] duration-200 ease-[var(--ease-out-quint)] group-hover/faq:text-fg group-open/faq:rotate-45 group-open/faq:text-[#c6f432]"
        >
          <span className="absolute h-[1.5px] w-4 bg-current" />
          <span className="absolute h-4 w-[1.5px] bg-current" />
        </span>
      </summary>
      <p className="max-w-[66ch] pb-7 pr-10 leading-relaxed text-fg-2 group-open/faq:animate-[fade-up_0.3s_var(--ease-out-quint)_both]">
        {f.links?.length ? (
          <MultiLinkedText text={f.answer} links={f.link ? [f.link, ...f.links] : f.links} />
        ) : (
          <LinkedText text={f.answer} link={f.link} />
        )}
      </p>
    </details>
  );
}

export function FAQ({
  items,
  className,
  schema = true,
  phoneFoldAfter,
}: {
  items: FAQItem[];
  className?: string;
  schema?: boolean;
  /** phones: the questions after this many fold behind one "More questions" row (open from sm) */
  phoneFoldAfter?: number;
}) {
  // a fold only when it holds two or more questions (one question behind a row saves nothing)
  const cut = phoneFoldAfter && phoneFoldAfter > 0 && items.length - phoneFoldAfter >= 2 ? phoneFoldAfter : items.length;
  const rows = items.slice(0, cut).map((f) => <FaqRow key={f.question} f={f} />);
  // the fold joins the rows (no child of its own), so a list without one renders exactly as before
  if (cut < items.length) {
    const rest = items.slice(cut);
    rows.push(
      <Disclosure
        key="more-questions"
        summary={
          <span data-lint-template="">
            More questions <span className="tnum ml-1 font-normal text-fg-3">{rest.length}</span>
          </span>
        }
        openFrom="sm"
        // each question draws its own hairline under it; the row draws one under itself on phones
        className="border-b-0"
        summaryClassName="border-b border-line supports-[selector(::details-content)]:sm:hidden"
        contentClassName="pb-0"
      >
        {rest.map((f) => (
          <FaqRow key={f.question} f={f} />
        ))}
      </Disclosure>,
    );
  }
  return (
    <div className={cn("border-t border-line", className)}>
      {schema && <JsonLd data={faqJsonLd(items)} />}
      {rows}
    </div>
  );
}
