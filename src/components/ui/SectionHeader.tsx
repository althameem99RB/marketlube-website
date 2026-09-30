/**
 * Header block formula: eyebrow → headline (≤ 2 lines) → lead (≤ 32 words).
 * `size` picks the display scale; headlines animate in with masked lines.
 */
import type { ReactNode } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

const SIZES = {
  h2: "text-h2 max-w-[18ch]",
  l: "text-display-l max-w-[16ch]",
  xl: "text-display-xl max-w-[14ch]",
} as const;

export function SectionHeader({
  eyebrow,
  title,
  lead,
  size = "h2",
  align = "left",
  as = "h2",
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  size?: keyof typeof SIZES;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  /** Optional right-aligned action (e.g. "All work" link) */
  action?: ReactNode;
  className?: string;
}) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "mb-[var(--space-head)] flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        center && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-4", center && "items-center")}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <SplitHeading as={as} className={cn(SIZES[size], center && "mx-auto")}>
          {title}
        </SplitHeading>
        {lead && (
          <Reveal delay={0.15}>
            <p className={cn("text-lead max-w-[58ch] text-fg-2", center && "mx-auto")}>{lead}</p>
          </Reveal>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
