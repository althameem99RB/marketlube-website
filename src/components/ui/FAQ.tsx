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
 */
import { JsonLd } from "@/components/seo/JsonLd";
import { LinkedText, MultiLinkedText } from "@/components/ui/LinkedText";
import { faqJsonLd } from "@/lib/seo";
import type { FAQ as FAQItem } from "@/content/types";
import { cn } from "@/lib/cn";

export function FAQ({
  items,
  className,
  schema = true,
}: {
  items: FAQItem[];
  className?: string;
  schema?: boolean;
}) {
  return (
    <div className={cn("border-t border-line", className)}>
      {schema && <JsonLd data={faqJsonLd(items)} />}
      {items.map((f) => (
        <details key={f.question} className="group/faq border-b border-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-4 outline-offset-4 md:py-6 md:gap-10 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1 text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] font-medium leading-snug tracking-[-0.015em] text-fg">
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
      ))}
    </div>
  );
}
