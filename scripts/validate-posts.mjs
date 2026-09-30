// Validates src/content/blog/*.md frontmatter + basic content rules.
// Usage: node scripts/validate-posts.mjs [slug...]
import fs from "node:fs";
import path from "node:path";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import { z } from "zod";

const DIR = path.join(process.cwd(), "src/content/blog");
const Frontmatter = z.object({
  // SEO-PRACTICES §3 / SEO-BLOG-PLAN: title ≤ 60 characters, description 140–160
  title: z.string().min(10).max(60),
  description: z.string().min(140).max(160),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  category: z.enum(["performance-marketing", "social-and-video", "seo-and-ai-search", "branding-and-design", "websites-and-ecommerce", "crm-and-automation", "playbooks"]),
  tags: z.array(z.string()),
  keyword: z.string(),
  // Mirrors AUTHOR_KEYS in src/content/site.ts (real, named people: SEO-PRACTICES §4)
  author: z.enum(["althameem-ali", "fidal-p"]),
  cover: z.object({ from: z.string().regex(/^#[0-9a-fA-F]{6}$/), to: z.string().regex(/^#[0-9a-fA-F]{6}$/), motif: z.enum(["rings", "grid", "bars", "orbit", "wave", "prism"]) }),
  services: z.array(z.string()).optional(),
  industries: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
});
const ROUTES = new Set(JSON.parse(fs.readFileSync(path.join(process.cwd(), "scripts/routes.json"), "utf8")));
// SEO-PRACTICES §3: a post's first link to a money page (/services/*, /industries/*,
// /digital-marketing-agency-*) comes within 150 body words — and it must be an
// INDEXABLE one. GATED mirrors the noindex money pages on 30 Sep 2026
// (services.ts `indexable: false`, industry and city gates in src/lib/gates.ts);
// update it when a gate flips. scripts/seo-lint.mjs checks the built truth.
const GATED = new Set([
  "/services/app-development",
  "/industries/healthcare",
  "/industries/jewellery",
  "/industries/beauty-wellness",
  "/industries/fashion-textiles",
  "/digital-marketing-agency-kochi",
  "/digital-marketing-agency-qatar",
  "/digital-marketing-agency-riyadh",
]);
const MONEY = /^\/(services\/[^/]+|industries\/[^/]+|digital-marketing-agency-[a-z-]+)$/;
const FIRST_MONEY_MAX = 150;
/** Words before the first indexable money-page link (markdown tokens without letters/digits don't count) */
function firstMoneyLink(body) {
  for (const m of body.matchAll(/\[[^\]]*\]\((\/[^)\s#]*)/g)) {
    const href = m[1].replace(/\/$/, "") || "/";
    if (!MONEY.test(href) || GATED.has(href)) continue;
    const words = body.slice(0, m.index).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
    return { href, words };
  }
  return undefined;
}
const only = process.argv.slice(2);
let bad = 0;
for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith(".md"))) {
  const slug = f.replace(/\.md$/, "");
  if (only.length && !only.includes(slug)) continue;
  const raw = fs.readFileSync(path.join(DIR, f), "utf8");
  const { frontmatter, strippedSource } = getFrontmatter(raw);
  const r = Frontmatter.safeParse(frontmatter);
  const words = strippedSource.split(/\s+/).filter(Boolean).length;
  const links = [...strippedSource.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1].replace(/\/$/, "") || "/");
  const broken = links.filter((l) => !ROUTES.has(l));
  const issues = [];
  if (!r.success) issues.push("frontmatter: " + r.error.issues.map((i) => i.path.join(".") + " " + i.message).join("; "));
  if (words < 1200) issues.push(`only ${words} words`);
  if (/<[A-Za-z]/.test(strippedSource.replace(/```[\s\S]*?```/g, ""))) issues.push("contains HTML/JSX tags — use plain markdown");
  if (broken.length) issues.push("internal links to unknown routes: " + [...new Set(broken)].join(", "));
  const money = firstMoneyLink(strippedSource);
  if (!money) issues.push("no link to an indexable money page (/services/, /industries/, /digital-marketing-agency-)");
  else if (money.words > FIRST_MONEY_MAX)
    issues.push(`first indexable money-page link (${money.href}) comes after ${money.words} words; max ${FIRST_MONEY_MAX}`);
  if (!/^## /m.test(strippedSource)) issues.push("no H2 sections");
  if (/^# /m.test(strippedSource)) issues.push("contains an H1 (#) — the title is the H1; start at ##");
  console.log(`${issues.length ? "✗" : "✓"} ${slug} — ${words} words, ${links.length} internal links${money ? `, first money link at word ${money.words}` : ""}${issues.length ? "\n   " + issues.join("\n   ") : ""}`);
  if (issues.length) bad++;
}
process.exit(bad ? 1 : 0);
