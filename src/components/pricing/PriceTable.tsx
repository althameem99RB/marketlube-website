/**
 * One section's prices on /pricing (push 25, IT plan §17.4.10): a
 * server-rendered table straight from src/content/prices.ts, so what it
 * prints is what the JSON-LD offers and the lint checks. Columns: what the
 * starting price buys · India · UAE (AED) · Qatar (QAR) · Saudi Arabia (SAR)
 * · timeline. Rupees in the copy's lakh form ("₹2 lakh"), the Gulf figure
 * under its currency's heading, monthly plans "a month". Under each row's
 * name its short detail (prices.ts `detail`, never the name again) and any
 * add-on. A row in `saudiNote` marks its SAR figure with a note reference,
 * and the note (SAR_EINVOICE_NOTE) sits under the table. A row an open
 * proposal sells (prices.ts `page`: Odanta's two rows, 11 Oct 2026) links
 * its name to that proposal; every other row prints as before.
 *
 * Phones (below sm; push 25 round 1, MOBILE-DESIGN-PLAN §3.3): the same
 * cells laid out as a short block per row, never a second copy (§8, one
 * DOM): the name and the India price on one line, the detail under the
 * name, then the Gulf figure ("AED, QAR or SAR 8,000", one figure in the
 * three currencies, so the QAR and SAR cells step aside) and the timeline
 * on one muted line, the timeline wrapping under it when both don't fit.
 * The column headings stay for screen readers, and the explicit table
 * roles keep the table a table once its display changes. From sm the
 * six-column table, which scrolls sideways inside its own box
 * (keyboard-focusable region) below lg, with the first column held in
 * place, as the blog's tables do, and a hint under it. No client
 * JavaScript and no currency switch (IT plan §8.12).
 */
import Link from "@/components/ui/IntentLink";
import { getPrice, SAR_EINVOICE_NOTE, type Price, type PriceId } from "@/content/prices";
import { gulfFigure, inr, lakh } from "@/lib/price";
import { cn } from "@/lib/cn";

/**
 * From sm to lg the table scrolls: its first column sticks on the page colour with a hairline on its right, 12 rem
 * wide, so the nowrap figures beside it can't squeeze the names to a word a line (at 768 px they did: rows of 317 px)
 */
const STICKY_FIRST = [
  "sm:max-lg:[&_:is(td,th):first-child]:sticky sm:max-lg:[&_:is(td,th):first-child]:left-0 sm:max-lg:[&_:is(td,th):first-child]:z-[1] sm:max-lg:[&_:is(td,th):first-child]:bg-bg",
  "sm:max-lg:[&_:is(td,th):first-child]:shadow-[inset_-1px_0_0_var(--color-line)]",
  "sm:max-lg:[&_:is(td,th):first-child]:w-[12rem] sm:max-lg:[&_:is(td,th):first-child]:min-w-[12rem]",
].join(" ");

/** A table cell from sm up; on phones a flex item with no padding of its own */
const CELL = "sm:px-4 sm:py-4 sm:align-top sm:whitespace-nowrap max-sm:p-0";

/** The phones' second line: the Gulf figure and the timeline, small and muted */
const PHONE_META = "max-sm:order-2 max-sm:mt-1 max-sm:text-[0.8125rem] max-sm:leading-snug max-sm:text-fg-3";

const month = (p: Price) => (p.unit === "month" ? " a month" : "");

/** "Each extra page: ₹5,000, or 500 in AED, QAR or SAR" */
function addOn(p: Price): string | undefined {
  if (!p.extra) return undefined;
  return `Each extra ${p.extra.per}: ${inr(p.extra.inr)}${month(p)}, or ${gulfFigure(p.extra.gulf)} in AED, QAR or SAR`;
}

/** The note reference on a SAR figure (the Saudi e-invoicing and Arabic-invoice note under the table) */
function NoteMark({ noteId, className }: { noteId: string; className?: string }) {
  return (
    <sup className={cn("ml-0.5", className)}>
      <a href={`#${noteId}`} className="text-fg-3 underline decoration-line-3 underline-offset-2 hover:text-fg">
        <span aria-hidden>*</span>
        <span className="sr-only">Saudi e-invoicing note</span>
      </a>
    </sup>
  );
}

export function PriceTable({
  ids,
  caption,
  saudiNote = [],
  noteId,
  className,
}: {
  ids: readonly PriceId[];
  /** What the table lists, for screen readers ("Starting prices for websites, before tax") */
  caption: string;
  /** Rows whose SAR figure carries the Saudi e-invoicing and Arabic-invoice note */
  saudiNote?: readonly PriceId[];
  /** The note's id (unique on the page) when any row carries it */
  noteId?: string;
  className?: string;
}) {
  const rows = ids.map(getPrice);
  const noted = saudiNote.length > 0 && noteId;
  return (
    <div className={cn("not-prose", className)}>
      <div
        role="region"
        aria-label={caption}
        tabIndex={0}
        className="relative overflow-x-auto overflow-y-hidden overscroll-x-contain border-y border-line-2 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
      >
        {/* explicit roles: below sm the rows are flex boxes, and some browsers drop a table's semantics with its display */}
        <table
          role="table"
          className={`${STICKY_FIRST} w-full border-collapse text-left text-[0.9375rem] leading-[1.5] text-fg-2 max-sm:block sm:min-w-[46rem] [&_tbody_tr+tr]:border-t [&_tbody_tr+tr]:border-line`}
        >
          <caption className="sr-only">{caption}</caption>
          <thead role="rowgroup" className="max-sm:sr-only sm:border-b sm:border-line-2">
            <tr
              role="row"
              className="[&_th]:pb-3 [&_th]:pt-4 [&_th]:align-bottom [&_th]:text-[0.75rem] [&_th]:font-medium [&_th]:uppercase [&_th]:leading-snug [&_th]:tracking-[0.1em] [&_th]:text-fg-3"
            >
              <th role="columnheader" scope="col" className="pr-4">
                What the starting price buys
              </th>
              <th role="columnheader" scope="col" className="px-4">
                India
              </th>
              <th role="columnheader" scope="col" className="px-4">
                <span className="sm:hidden">Gulf (AED, QAR or SAR)</span>
                <span className="max-sm:hidden">UAE (AED)</span>
              </th>
              <th role="columnheader" scope="col" className="px-4 max-sm:hidden">
                Qatar (QAR)
              </th>
              <th role="columnheader" scope="col" className="px-4 max-sm:hidden">
                Saudi Arabia (SAR)
              </th>
              <th role="columnheader" scope="col" className="pl-4">
                Timeline
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-sm:block">
            {rows.map((p) => {
              const extra = addOn(p);
              const mark = noted && saudiNote.includes(p.id);
              return (
                <tr
                  key={p.id}
                  id={`price-${p.id}`}
                  role="row"
                  className="max-sm:flex max-sm:flex-wrap max-sm:items-baseline max-sm:gap-x-4 max-sm:py-2.5 max-sm:after:order-1 max-sm:after:basis-full max-sm:after:content-['']"
                >
                  <th role="rowheader" scope="row" className="py-4 pr-4 align-top font-normal max-sm:min-w-0 max-sm:flex-1 max-sm:basis-0 max-sm:p-0">
                    <span className="block font-semibold text-fg">
                      {p.page ? (
                        <Link
                          href={p.page}
                          className="underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
                        >
                          {p.name}
                        </Link>
                      ) : (
                        p.name
                      )}
                    </span>
                    {p.detail && <span className="mt-1 block max-w-[34ch] text-[0.875rem] leading-snug text-fg-3 max-sm:text-[0.8125rem]">{p.detail}</span>}
                    {extra && <span className="mt-1 block max-w-[34ch] text-[0.875rem] leading-snug text-fg-3 max-sm:text-[0.8125rem]">{extra}</span>}
                  </th>
                  <td role="cell" className={cn(CELL, "font-semibold whitespace-nowrap text-fg max-sm:text-right")}>
                    {lakh(p.from.inr)}
                    {month(p)}
                  </td>
                  <td role="cell" className={cn(CELL, PHONE_META, "max-sm:whitespace-nowrap")}>
                    <span className="sm:hidden">AED, QAR or SAR </span>
                    {gulfFigure(p.from.aed)}
                    {month(p)}
                    {mark && <NoteMark noteId={noteId} className="sm:hidden" />}
                  </td>
                  <td role="cell" className={cn(CELL, "max-sm:hidden")}>
                    {gulfFigure(p.from.qar)}
                    {month(p)}
                  </td>
                  <td role="cell" className={cn(CELL, "max-sm:hidden")}>
                    {gulfFigure(p.from.sar)}
                    {month(p)}
                    {mark && <NoteMark noteId={noteId} />}
                  </td>
                  <td role="cell" className={cn(CELL, PHONE_META, "text-fg-3 sm:pr-0 max-sm:ml-auto max-sm:text-right")}>
                    {p.timeline}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p aria-hidden className="mt-2.5 hidden text-[0.75rem] text-fg-3 sm:block lg:hidden">
        Swipe sideways to see every column →
      </p>
      {noted && (
        <p id={noteId} className="mt-4 max-w-[78ch] text-[0.875rem] leading-relaxed text-fg-3 max-sm:text-[0.8125rem] max-sm:leading-snug">
          <span aria-hidden>* </span>
          {SAR_EINVOICE_NOTE}
        </p>
      )}
    </div>
  );
}
