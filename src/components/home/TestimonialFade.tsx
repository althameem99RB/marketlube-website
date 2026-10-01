"use client";

/**
 * Client quotes, one at a time — set as type, nothing else: a hairline,
 * a small label with previous / next and a counter, the quote large, and
 * a role + business-type attribution (quotes are placeholders attributed
 * to roles only, and `note` says so on the review copy; the live site shows
 * no placeholder). No autoplay, so no pause control is needed.
 * Every quote is server-rendered into the same grid cell, so the block is
 * as tall as the longest one and never jumps; switching is a short
 * opacity + 8px fade (transform/opacity only).
 */
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SlimTestimonial {
  quote: string;
  role: string;
  company: string;
}

export function TestimonialFade({
  items,
  className,
  label = "In their words",
  note,
}: {
  items: SlimTestimonial[];
  className?: string;
  label?: string;
  /** A plain line under the label (review builds: "Sample quotes, …") */
  note?: string;
}) {
  const [i, setI] = useState(0);
  if (!items.length) return null;
  const many = items.length > 1;
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <div className={cn("flex h-full flex-col border-t border-line pt-4", className)}>
      <div className="flex min-h-11 items-center justify-between gap-4">
        <p className="text-[0.8125rem] font-medium text-fg-3">{label}</p>
        {many && (
          <div className="-mr-3 flex items-center text-fg-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous quote"
              className="grid size-11 place-items-center transition-colors duration-150 hover:text-fg"
            >
              <ArrowLeft aria-hidden className="size-[1.125rem]" strokeWidth={1.75} />
            </button>
            <span className="tnum min-w-[3.25rem] text-center text-[0.8125rem]" aria-live="polite">
              {i + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next quote"
              className="grid size-11 place-items-center transition-colors duration-150 hover:text-fg"
            >
              <ArrowRight aria-hidden className="size-[1.125rem]" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>
      {note ? (
        <p className="mt-1 max-w-[46ch] text-pretty text-[0.8125rem] leading-snug text-fg-2">{note}</p>
      ) : null}

      <div className="mt-3 grid flex-1 sm:mt-5 md:mt-6">
        {items.map((t, k) => {
          const on = k === i;
          return (
            <figure
              key={k}
              aria-hidden={!on}
              inert={!on}
              className={cn(
                "col-start-1 row-start-1 flex flex-col transition-[opacity,transform] duration-300 ease-[var(--ease-out-quint)]",
                on ? "opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              <blockquote className="max-w-[34ch] text-[clamp(1.25rem,0.95rem+0.85vw,1.75rem)] font-medium leading-[1.28] tracking-[-0.022em] text-fg max-sm:text-[1.125rem] max-sm:leading-[1.35]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto pt-4 text-[0.875rem] sm:pt-6 leading-snug text-fg-3">
                <span className="text-fg-2">{t.role}</span> · {t.company}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
