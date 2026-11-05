import "server-only";
import path from "node:path";

/*
 * The ZAJEL deck's three downloads. They live in private/proposals/zajel (outside /public, which
 * only serves through the download route: next.config.ts traces the folder into it). The slides
 * PDF is printed from the deck itself (scripts/agent-tools/zajel-deck-pdf.mjs).
 */
export const FILES_DIR = path.join(process.cwd(), "private", "proposals", "zajel");

export const DOWNLOADS = [
  {
    file: "Zajel_SEO_Proposal_Slides.pdf",
    label: "These slides",
    meta: "PDF · 20 slides",
    type: "application/pdf",
  },
  {
    file: "Zajel_SEO_Page_Plan_Course_of_Action.pdf",
    label: "The full plan",
    meta: "PDF · 18 pages",
    type: "application/pdf",
  },
  {
    file: "Zajel_SEO_Page_Plan_Keywords.xlsx",
    label: "Pages & keywords",
    meta: "Excel · 117 pages, 597 keywords",
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
] as const;

export type DeckDownload = { href: string; label: string; meta: string };

export const downloadLinks = (): DeckDownload[] =>
  DOWNLOADS.map((d) => ({ href: `/proposal/zajel/files/${d.file}`, label: d.label, meta: d.meta }));
