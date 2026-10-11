"use client";

/**
 * Lintora's print sheets on the page: ConstructionScreensPrint (the sixteen sample screens two to an A4 sheet), drawn
 * only when the page is printed, as Odanta's and Tailora's are (../dental-clinic-management-software/print-sheets.tsx
 * says why: server-rendered, the sheets' markup goes into the page twice and every phone would build thousands of
 * hidden nodes it never shows). A browser print draws them on `beforeprint`; the PDF script's emulated print media
 * draws them through the media query's `change` event; a page opened in print media draws them on mount.
 */
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { ConstructionScreensPrint } from "@/components/proposals/construction/ConstructionScreensPrint";
import type { ProposalScreensProps } from "../_components/kit-types";

export function LintoraPrintSheets({ screens, productName }: ProposalScreensProps) {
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

  return drawn ? <ConstructionScreensPrint screens={screens} productName={productName} /> : null;
}
