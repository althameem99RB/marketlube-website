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

  // One extra sheet, not both (finalize, 11 Oct 2026): with both, the PDF came to 25 A4 pages, one past plan
  // §5.8's limit of 24, so the last extra sheet (the lab orders and the September report) drops, as
  // DentalScreensPrint's `extras` allows. Both can come back once the print layout saves a page: the AI front
  // desk's wrapper (OpenSections.tsx, AiSection) is kept whole, which leaves page 4 half empty.
  return drawn ? <DentalScreensPrint screens={screens} productName={productName} extras={1} /> : null;
}
