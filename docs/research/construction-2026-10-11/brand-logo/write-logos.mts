// Writes Lintora's three logo files from src/components/proposals/construction/logo-art.ts. From the repo root:
//   node --experimental-strip-types --no-warnings --import ./scripts/lib/ts-hooks.mjs docs/research/construction-2026-10-11/brand-logo/write-logos.mts
import { mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
const root = process.cwd();
const m = await import(pathToFileURL(path.join(root, "src/components/proposals/construction/logo-art.ts")).href);
const dir = path.join(root, "public/proposals/construction-erp-software/");
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "mark.svg", m.LINTORA_MARK_SVG + "\n");
writeFileSync(dir + "logo.svg", m.LINTORA_LOCKUP_SVG + "\n");
writeFileSync(dir + "lockup-on-dark.svg", m.LINTORA_LOCKUP_ON_DARK_SVG + "\n");
console.log("written");
