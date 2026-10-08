/**
 * Crop audit settings, in one place: where its working data lives (outside the repo: measurements,
 * subject boxes, the classified crops and findings), where the site under test answers, and where
 * Playwright is. Override with CROP_AUDIT_DIR, CROP_AUDIT_PORT and PLAYWRIGHT_DIR.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** This folder: the baseline data of 7 Oct 2026 (findings, subject boxes, media map, safe ranges) */
export const TOOL = path.dirname(fileURLToPath(import.meta.url));
/** Working data for a run (data/, data-relays/, subjects.json, crops.json, findings.json) */
export const DIR = process.env.CROP_AUDIT_DIR || path.join(os.tmpdir(), "marketlube-crop-audit");
export const PORT = process.env.CROP_AUDIT_PORT || "3312";
export const LOCAL = `http://localhost:${PORT}`;
export const PLAYWRIGHT = process.env.PLAYWRIGHT_DIR || path.join(os.homedir(), ".npm/_npx/705bc6b22212b352/node_modules/playwright");
fs.mkdirSync(DIR, { recursive: true });

/** The subject boxes measured on 7 Oct 2026 seed a new run's cache, so only new pictures are fetched */
const SUBJECTS = path.join(DIR, "subjects.json");
if (!fs.existsSync(SUBJECTS)) fs.copyFileSync(path.join(TOOL, "subjects-2026-10-07.json"), SUBJECTS);
