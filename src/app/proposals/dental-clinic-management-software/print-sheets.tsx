"use client";

/**
 * Odanta's print sheets on the page (lane N, 11 Oct 2026): lane J's DentalScreensPrint (the ten sample
 * screens two to an A4 sheet, then the extra sheets), drawn only when the page is printed.
 *
 * Why not server-rendered with the page: the sheets are about 470 KB of markup, and a server component's
 * markup goes into the page twice (the HTML and the React payload beside it). Server-rendered, the page
 * came to 1,868 KB of HTML on the LIVE build, past seo-lint's html-size limit (1,500 KB: Googlebot reads only
 * the first 2 MB), and every phone would build some 10,000 hidden nodes it never shows. Drawn on demand, the
 * page carries none of them on screen, and print gets the same sheets:
 *
 * - a browser print (Ctrl+P, the share sheet, "Save as PDF"): `beforeprint` draws them synchronously
 *   (flushSync), before the browser lays out the printed pages;
 * - the PDF (scripts/proposal-pdf.mjs): its emulateMedia({ media: "print" }) turns the print media query on,
 *   and its `change` event draws them, well before page.pdf();
 * - a page opened in print media already: drawn on mount.
 *
 * Once drawn they stay (print.module.css keeps them hidden on screen). No network: the sheets are the same
 * deterministic components the viewer uses, already in this page's JavaScript.
 */
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { DentalScreensPrint } from "@/components/proposals/dental/DentalScreensPrint";
import type { ProposalScreensProps } from "../_components/kit-types";

export function OdantaScreensPrint({ screens, productName }: ProposalScreensProps) {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (drawn) return;
    const print = window.matchMedia("print");
    if (print.matches) {
      setDrawn(true);
      return;
    }
    const draw = () => flushSync(() => setDrawn(true));
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) draw();
    };
    window.addEventListener("beforeprint", draw);
    print.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("beforeprint", draw);
      print.removeEventListener("change", onChange);
    };
  }, [drawn]);

  // Both extra sheets (plan §4.5): the printed bill and prescription, then the lab orders and the September
  // report. The finalize step had dropped the second (with both, the PDF came to 25 A4 pages, one past plan
  // §5.8's limit of 24). Review round 1 freed a page: the AI front desk is no longer one kept box taller than a
  // page, and the print layout runs tighter (proposal.css), so both fit in 24. If a later change takes the PDF
  // past 24 pages again, drop the last sheet here (extras={1}), as DentalScreensPrint's `extras` allows.
  // SEO release 1 (12 Oct 2026) did: sections D and E add about two and a half pages, so the PDF is 27 pages with
  // both sheets and would be about 25 with neither. Dropping them no longer reaches 24, so both stay until the lead
  // decides (./print.css has the count).
  return drawn ? <DentalScreensPrint screens={screens} productName={productName} extras={2} /> : null;
}
