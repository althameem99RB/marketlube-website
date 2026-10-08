/**
 * Minimal section opener for the industry pages: a small plain label, the
 * headline (masked-line reveal) and an optional lead — no blue eyebrow,
 * no right-hand button slot, so sections don't all share one formula.
 * Its heading is a template heading (data-lint-h2="skip": the SEO lint's
 * h2-family check reads content H2s only) unless `content` is set, as on
 * the buyer sections' "Which kinds of institutions do you market?".
 */
import type { ReactNode } from "react";
import Link from "@/components/ui/IntentLink";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function SectionIntro({
  label,
  title,
  lead,
  children,
  className,
  content = false,
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Extra content under the lead (a text link, a note) */
  children?: ReactNode;
  className?: string;
  /** A content H2 (the page's own question), counted by the h2-family lint; template headings leave it unset */
  content?: boolean;
}) {
  return (
    <div className={cn("mb-8 sm:mb-10 md:mb-14", className)}>
      <p className="text-[0.8125rem] font-medium text-fg-3">{label}</p>
      <SplitHeading lintSkip={!content} className="mt-4 max-w-[16ch] text-h2 text-fg">
        {title}
      </SplitHeading>
      {lead && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-[52ch] text-[1rem] leading-relaxed text-fg-2 md:text-[1.0625rem]">{lead}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}

/** Plain underlined text link with a small arrow (replaces glass buttons) */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg", className)}
    >
      <span className="border-b border-white/25 pb-0.5 transition-colors duration-150 group-hover:border-white">
        {children}
      </span>
      <svg aria-hidden viewBox="0 0 16 16" className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1">
        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
