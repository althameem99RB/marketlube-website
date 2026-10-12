/**
 * Pill buttons: the v3 system (Art direction v3: flat, solid fills, no
 * gradients, glows or frosted glass). Same pills as the header's lime
 * "Start a project" and the CTA band's ink button.
 *
 *   lime   solid lime, ink type (hover → white). The primary action.
 *   ink    solid ink, cream type (hover → brand indigo). On light surfaces.
 *   white  solid white, ink type (hover → lime). A strong second action.
 *   ghost  hairline outline, white type (hover → filled white, ink type).
 *   link   plain text link with the arrow, no pill.
 *
 * Aliases keep the old props API working: `primary` = lime,
 * `light` = white, `glass` = ghost (the frosted glass is gone).
 *
 * Hovers settle in 150 ms (colour) / 220 ms (arrow nudge) on the ease-out
 * hover curve (BUILD-GUIDE v3 rule 7); Tailwind's hover: only fires on
 * hover-capable pointers, touch gets the press scale instead.
 * Renders <Link> when `href` is internal, <a> for external/tel/mailto,
 * else <button>. Another site opens in a new tab with rel="noopener
 * noreferrer"; a link to xale.in keeps the referrer (rel="noopener" only,
 * src/lib/xale-links.ts), so xale.in sees marketlube.in as the source.
 */
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { outsideLinkProps } from "@/lib/xale-links";

type Variant = "lime" | "ink" | "white" | "ghost" | "link" | "primary" | "light" | "glass";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium tracking-[-0.005em] transition-[background-color,color,border-color,scale] duration-hover ease-hover active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const lime = "bg-[#c6f432] text-[#0b0d12] font-semibold hover:bg-white";
const white = "bg-white text-[#0b0d12] hover:bg-[#c6f432]";
const ghost = "border border-white/28 text-fg hover:border-white hover:bg-white hover:text-[#0b0d12]";

const variants: Record<Variant, string> = {
  lime,
  ink: "bg-[#0b0d12] text-[#f1ece2] hover:bg-[#280cf2] hover:text-white",
  white,
  ghost,
  link: "h-auto! min-h-11 px-0! text-fg underline decoration-white/0 underline-offset-[6px] hover:decoration-[#c6f432]",
  primary: lime,
  light: white,
  glass: ghost,
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.875rem]",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-[1rem]",
};

type Common = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: Common &
  ({ href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">) |
  (Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">)) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const offsite = href !== undefined && /^https?:/.test(href);
  const Arrow = offsite ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <Arrow
          aria-hidden
          className={cn(
            "size-4 shrink-0 transition-transform duration-hover-move ease-hover group-hover/btn:translate-x-0.5",
            offsite && "group-hover/btn:-translate-y-0.5",
          )}
          strokeWidth={2}
        />
      )}
    </>
  );

  if (href !== undefined) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          {...(offsite ? outsideLinkProps(href) : {})}
          {...(rest as ComponentProps<"a">)}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...(rest as Omit<ComponentProps<"a">, "href">)}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={cls} {...(rest as ComponentProps<"button">)}>
      {inner}
    </button>
  );
}
