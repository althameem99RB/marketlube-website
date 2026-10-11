"use client";

/**
 * The open proposal's market switch (plan §5.5.17): below lg, its price
 * table shows one market at a time, chosen with a row of pills, India
 * first. No location detection and no "your country" wording: the reader
 * picks. The table itself is server-rendered with every market (children);
 * the switch only sets data-market on its wrapper, and proposal.css shows
 * that market's column below lg (from lg, and on paper, every market shows,
 * so the PDF prints all seven). Without JavaScript the table keeps India.
 */
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function MarketSwitch({
  markets,
  label,
  children,
}: {
  /** The markets in the table's order: the currency code (the cells' data-cur) and its name */
  markets: { code: string; name: string }[];
  /** The switch's accessible name */
  label: string;
  children: ReactNode;
}) {
  const [market, setMarket] = useState(markets[0]?.code ?? "");
  return (
    <div data-market={market}>
      <div role="group" aria-label={label} className="pp-screen-only no-scrollbar -mx-1 mb-4 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:hidden">
        {markets.map((m) => {
          const on = m.code === market;
          return (
            <button
              key={m.code}
              type="button"
              aria-pressed={on}
              onClick={() => setMarket(m.code)}
              className={cn(
                "h-11 shrink-0 whitespace-nowrap rounded-pill border px-4 text-[0.9375rem] font-medium transition-colors duration-hover ease-hover",
                on ? "border-[#0b0d12] bg-[#0b0d12] text-[#f1ece2]" : "border-[#0b0d12]/30 text-[#0b0d12] hover:border-[#0b0d12]",
              )}
            >
              {m.name}
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}
