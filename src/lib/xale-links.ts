/**
 * Links to xale.in (the Xale platform release, 12 Oct 2026;
 * docs/research/xale-platform-2026-10-12/links.md, principles 5 and 6).
 *
 * The rule: an outside link opens in a new tab with rel="noopener noreferrer".
 * A link to xale.in is the one exception. It gets rel="noopener" only, so
 * xale.in's analytics see marketlube.in as the source. A Xale link is always
 * followed: never nofollow, sponsored or ugc, and never a UTM tag.
 *
 * The address: xale.in answers on its www host (the bare address redirects
 * there, and its sitemap and canonical tags use www; read 12 Oct 2026). Write
 * every link from XALE_ORIGIN, to a page in xale.in's sitemap
 * (scripts/data/xale-urls.txt). scripts/lib/xale-lint.mjs checks the build.
 *
 * Plain TypeScript with no imports, so the lint and its tests load it too.
 */

/** xale.in's own address, in the one form its sitemap uses */
export const XALE_ORIGIN = "https://www.xale.in";

/** The footer credit's two targets (links.md, the map's first row) */
export const XALE_HOME = `${XALE_ORIGIN}/`;
export const XALE_PLATFORM = `${XALE_ORIGIN}/platform`;

/** rel for a link to xale.in: the referrer is kept */
export const XALE_REL = "noopener";
/** rel for every other outside link */
export const OUTSIDE_REL = "noopener noreferrer";

/** True for an http(s) address on xale.in or one of its hosts (www.xale.in) */
export function isXaleHref(href: string | null | undefined): boolean {
  return typeof href === "string" && /^https?:\/\/(?:[a-z0-9-]+\.)*xale\.in(?:[/?#:]|$)/i.test(href.trim());
}

/** The rel of an outside link: "noopener" to xale.in, "noopener noreferrer" to any other site */
export function xaleRel(href: string | null | undefined): typeof XALE_REL | typeof OUTSIDE_REL {
  return isXaleHref(href) ? XALE_REL : OUTSIDE_REL;
}

/** target and rel for an outside link in a new tab: spread it on the <a> */
export function outsideLinkProps(href: string | null | undefined): { target: "_blank"; rel: typeof XALE_REL | typeof OUTSIDE_REL } {
  return { target: "_blank", rel: xaleRel(href) };
}

/**
 * Xale's own SoftwareApplication node, by the @id xale.in declares for it (read 12 Oct 2026:
 * https://www.xale.in/#software, name "Xale CRM", url https://www.xale.in, publisher its
 * https://www.xale.in/#organization). The entity's home is xale.in: no page on marketlube.in describes it a
 * second time (no description, image, category or offers of ours under its @id, and no ratings). We only
 * point at it, with the four fields xale.in itself gives: a post's BlogPosting by `about` or `mentions`
 * (xaleEntityOf), the Xale case study's Article by `about` (XALE_SOFTWARE_REF; src/lib/seo.ts
 * caseStudySoftwareLd).
 */
export const XALE_SOFTWARE_ID = `${XALE_ORIGIN}/#software`;
export const XALE_SOFTWARE_NODE = {
  "@type": "SoftwareApplication",
  "@id": XALE_SOFTWARE_ID,
  name: "Xale CRM",
  url: XALE_ORIGIN,
} as const;

/** Xale Private Limited's Organization node, by the @id xale.in declares for it (read 12 Oct 2026) */
export const XALE_ORG_ID = `${XALE_ORIGIN}/#organization`;

/**
 * The same reference with who publishes the product, the way xale.in's own node says it: its organisation by
 * @id, never a name of ours for it. The Xale case study's Article is `about` this.
 */
export const XALE_SOFTWARE_REF = {
  ...XALE_SOFTWARE_NODE,
  publisher: { "@id": XALE_ORG_ID },
} as const;

/** True when a title names Xale as a word, written as the name is: "Xale", "Xale's". Never "xale.in" or "Xalen" */
export const titleNamesXale = (title: string | null | undefined): boolean => typeof title === "string" && /\bXale\b/.test(title);

/** True when a post's markdown links xale.in or one of its hosts */
export const linksXale = (markdown: string | null | undefined): boolean =>
  typeof markdown === "string" && /\]\(\s*<?https?:\/\/(?:[a-z0-9-]+\.)*xale\.in(?=[/?#:)\s>]|$)/i.test(markdown);

/**
 * How a post points at Xale's node from its BlogPosting (the reviewer, 12 Oct 2026):
 * - `about`, only when the post's title names Xale: Xale is then the post's subject;
 * - `mentions`, for every other post that is tagged "xale" or links xale.in: it names Xale on the way to
 *   its own subject (what AI costs, how a CRM is set up), so it is not about Xale;
 * - neither, for a post that does none of these. Never both.
 */
export function xaleEntityOf(post: { title: string; tags?: readonly string[] | null; content: string }): {
  about?: readonly [typeof XALE_SOFTWARE_NODE];
  mentions?: readonly [typeof XALE_SOFTWARE_NODE];
} {
  if (titleNamesXale(post.title)) return { about: [XALE_SOFTWARE_NODE] };
  if ((post.tags ?? []).includes("xale") || linksXale(post.content)) return { mentions: [XALE_SOFTWARE_NODE] };
  return {};
}
