"use client";

/**
 * A palette swatch: a flat block in the book's colour that copies its hex on
 * click, with a tiny "Copied" state (1.4 s) announced politely. Hover lifts
 * it 6 px in 200 ms (brand.module.css .swatch). `compact` = a tint chip
 * (name + hex only).
 */
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";
import s from "./brand.module.css";

export function Swatch({
  name,
  hex,
  role,
  specs,
  ink,
  compact = false,
  className,
}: {
  name: string;
  hex: string;
  role?: string;
  specs?: string;
  ink: string;
  compact?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const code = hex.toUpperCase();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      return; // no clipboard (insecure context / denied): the hex stays visible to copy by hand
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1400);
  };

  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        s.swatch,
        "relative flex w-full flex-col justify-between rounded-[8px] text-left shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]",
        compact ? "min-h-[4.75rem] gap-2 p-2.5 sm:p-3" : "min-h-[8.75rem] gap-5 p-3.5 sm:p-5 md:min-h-[15rem]",
        className,
      )}
      style={{ background: hex, color: ink }}
    >
      {compact ? (
        <>
          <span className="flex items-start justify-between gap-1.5">
            <span className="block text-[0.75rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[0.8125rem]">{name}</span>
            <Icon aria-hidden className="size-3.5 shrink-0 opacity-80" />
          </span>
          {/* 12 px at every width; on the narrowest chips (phones under 390 px, the 8-across row at
              768) the "#" is read out but not drawn (brand.module.css), so a wide hex like #CCDDDB
              stays inside its chip */}
          <span className="tnum block text-[0.75rem] font-medium">
            {copied ? (
              "Copied"
            ) : (
              <>
                <span className={s.hash}>#</span>
                {code.slice(1)}
              </>
            )}
          </span>
          <span className="sr-only">Copy the hex code</span>
        </>
      ) : (
        <>
          <span className="block">
            <span className="block text-[1.0625rem] font-semibold tracking-[-0.02em] md:text-h4">{name}</span>
            {role ? (
              <span className="mt-1.5 block max-w-[34ch] text-pretty text-[0.8125rem] leading-snug opacity-80">{role}</span>
            ) : null}
          </span>
          {/* a narrow swatch (container query in brand.module.css) keeps the icon without the word, and
              the narrowest stack it under a smaller hex, so a hex like #AEB4C2 never spills its block */}
          <span className={cn(s.foot, "flex items-end justify-between gap-3")}>
            <span className="block min-w-0">
              <span className={cn(s.hex, "tnum block text-[0.9375rem] font-medium")}>{code}</span>
              {specs ? <span className="mt-0.5 block text-[0.75rem] leading-snug opacity-80">{specs}</span> : null}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[0.75rem] font-medium">
              <Icon aria-hidden className="size-3.5" />
              <span className={s.copyWord}>{copied ? "Copied" : "Copy"}</span>
            </span>
          </span>
        </>
      )}
      <span aria-live="polite" className="sr-only">
        {copied ? `Copied ${code}` : ""}
      </span>
    </button>
  );
}
