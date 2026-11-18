import "server-only";
import path from "node:path";

/*
 * The Jai Bharath deck's download: the slides as a PDF, printed from the deck itself
 * (node scripts/agent-tools/deck-pdf.mjs jaibharath). It lives in private/proposals/jaibharath,
 * outside /public, and is served only through the download route (next.config.ts traces the folder into it).
 */
export const FILES_DIR = path.join(process.cwd(), "private", "proposals", "jaibharath");

export const DOWNLOADS = [
  {
    file: "JaiBharath_Website_SEO_Proposal.pdf",
    label: "These slides",
    meta: "PDF · 17 slides",
    type: "application/pdf",
  },
] as const;

export type DeckDownload = { href: string; label: string; meta: string };

export const downloadLinks = (): DeckDownload[] =>
  DOWNLOADS.map((d) => ({ href: `/proposal/jaibharath/files/${d.file}`, label: d.label, meta: d.meta }));
