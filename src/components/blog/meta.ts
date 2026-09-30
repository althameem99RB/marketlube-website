/**
 * Blog display helpers shared by cards, the index, categories and articles:
 * category names/links, the author lookup and deterministic date formatting
 * (parsed from the ISO string, never `new Date()` + locale, so server and
 * client always print the same thing).
 */
import { authors, blogCategories, type Author, type AuthorKey } from "@/content/site";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-09-24" → "24 Sep 2026" (or "24 September 2026" with `long`) */
export function formatDate(iso: string, long = false) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${(long ? MONTHS_LONG : MONTHS)[m - 1]} ${y}`;
}

export function categoryName(slug: string) {
  return blogCategories.find((c) => c.slug === slug)?.name ?? slug.replace(/-/g, " ");
}

export const categoryHref = (slug: string) => `/blog/category/${slug}`;

/**
 * The post's author from the registry in site.ts (real, named people —
 * SEO-PRACTICES §4). No fallback persona: an unknown or missing key fails
 * the build loudly instead of shipping an invented byline (the post
 * validator and the zod frontmatter enum stop it earlier). Used by the
 * byline, the author box, BlogPosting JSON-LD, metadata.authors and the OG
 * image, so a registry change reaches all of them.
 */
export function authorOf(key: string | undefined): Author & { key: AuthorKey } {
  const found = key ? authors[key as AuthorKey] : undefined;
  if (!found) throw new Error(`Unknown blog author "${key ?? "(none)"}". Add it to authors in src/content/site.ts`);
  return { ...found, key: key as AuthorKey };
}

/** Provenance wording on every post (SEO-PRACTICES §4, SEO-BLOG-PLAN) */
export const provenanceLine = (name: string) =>
  `Drafted with AI tools; researched, edited and approved by ${name}.`;

/** The page that explains the provenance line (X-7) */
export const EDITORIAL_POLICY_PATH = "/editorial-policy";

/** Posts per paginated index page (/blog, /blog/page/2 …) */
export const PAGE_SIZE = 12;
