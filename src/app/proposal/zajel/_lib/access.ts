import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import path from "node:path";

/*
 * The ZAJEL proposal deck (founder, 6 Nov 2026): password gated, never indexed, linked from nowhere.
 * It shows ZAJEL's own Search Console numbers, and ZAJEL has not approved being shown publicly
 * (the case study is noindex), so the slides, their RSC payload and the three downloads are only
 * ever sent after the password. Nothing here is imported by a client component.
 *
 * The password itself is not in the repo: only its SHA-256. To change it, put the new password's
 * `printf %s '<password>' | shasum -a 256` here; every open session then has to sign in again.
 */
const PASSWORD_SHA256 = "bba620facd78f43ea2919eddd05b9b42870599fb280ac7b33a7d002bf4b93a31";

export const COOKIE = "ml_zajel_deck";
export const COOKIE_PATH = "/proposal/zajel";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 60; // 60 days

const sha256 = (s: string) => createHash("sha256").update(s).digest();

/** What the cookie holds: derived from the password hash, so it changes when the password does */
const TOKEN = sha256(`${PASSWORD_SHA256}:zajel-deck-v1`).toString("hex");

function same(a: Buffer, b: Buffer) {
  return a.length === b.length && timingSafeEqual(a, b);
}

export function passwordMatches(input: string) {
  return same(sha256(input.trim()), Buffer.from(PASSWORD_SHA256, "hex"));
}

export function sessionToken() {
  return TOKEN;
}

export function tokenValid(value: string | undefined) {
  return !!value && same(Buffer.from(value), Buffer.from(TOKEN));
}

/*
 * The downloads live in private/proposals/zajel (outside /public, so no static URL serves them;
 * next.config.ts traces the folder into the download route). The slides PDF is printed from this
 * deck itself (scripts/agent-tools/zajel-deck-pdf.mjs).
 */
export const FILES_DIR = path.join(process.cwd(), "private", "proposals", "zajel");

export const DOWNLOADS = [
  {
    file: "Zajel_SEO_Proposal_Slides.pdf",
    label: "These slides",
    meta: "PDF · 21 slides",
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
  DOWNLOADS.map((d) => ({ href: `${COOKIE_PATH}/files/${d.file}`, label: d.label, meta: d.meta }));
