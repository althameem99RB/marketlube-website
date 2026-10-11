// Writes Tailora's three logo files from src/components/proposals/pets/logo-art.ts. From the repo root:
//   node --experimental-strip-types --no-warnings --import ./scripts/lib/ts-hooks.mjs docs/research/pets-2026-10-11/brand-logo/write-logos.mts
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
const root = process.cwd();
const m = await import(pathToFileURL(path.join(root, "src/components/proposals/pets/logo-art.ts")).href);
const dir = path.join(root, "public/proposals/pet-care-management-software/");
writeFileSync(dir + "mark.svg", m.TAILORA_MARK_SVG + "\n");
writeFileSync(dir + "logo.svg", m.TAILORA_LOCKUP_SVG + "\n");
writeFileSync(dir + "lockup-on-dark.svg", m.TAILORA_LOCKUP_ON_DARK_SVG + "\n");
console.log("written");
