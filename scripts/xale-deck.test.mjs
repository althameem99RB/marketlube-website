/**
 * The private Xale investor deck (/xale/pitchdeck) must NEVER be indexed (founder, 12 Oct 2026). These tests fail
 * if any of its locks is removed: the X-Robots-Tag header on /xale, the page's own noindex, the password gate, and
 * staying out of every sitemap and robots allow-list.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("next.config sends X-Robots-Tag noindex on every /xale page", () => {
  const cfg = read("next.config.ts");
  assert.match(cfg, /source:\s*"\/xale\/:path\*",\s*headers:\s*\[\{\s*key:\s*"X-Robots-Tag",\s*value:\s*"noindex, nofollow[^"]*"/);
});

test("the deck page says noindex and nofollow, and renders per request", () => {
  const page = read("src/app/xale/pitchdeck/page.tsx");
  assert.match(page, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false/);
  assert.match(page, /googleBot:\s*\{\s*index:\s*false,\s*follow:\s*false\s*\}/);
  assert.match(page, /export const dynamic = "force-dynamic"/);
});

test("the deck sits behind the password gate", () => {
  const page = read("src/app/xale/pitchdeck/page.tsx");
  assert.match(page, /if \(!ok\) return <Gate/);
  const gate = read("src/app/xale/pitchdeck/gate.ts");
  assert.doesNotMatch(gate, /xale10cr|xalepitch/, "the password itself must never be in the code");
});

test("no sitemap, robots file or page links to /xale", () => {
  const files = fs.readdirSync(new URL("../src/app", import.meta.url)).filter((f) => /^sitemap|^robots/.test(f));
  for (const f of files) {
    const p = `src/app/${f}`;
    const body = fs.statSync(new URL(`../${p}`, import.meta.url)).isDirectory()
      ? fs.readdirSync(new URL(`../${p}`, import.meta.url)).map((x) => read(`${p}/${x}`)).join("\n")
      : read(p);
    assert.doesNotMatch(body, /\/xale/, `${p} mentions /xale`);
  }
});
