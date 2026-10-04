/**
 * Links to posts that are not public yet (scheduled publishing,
 * src/lib/publish.ts): a scheduled post, or a planned one with no file yet
 * (scripts/routes.json lists planned slugs, so a draft that links one
 * validates). Until the post's time such a link renders as its plain text
 * (the <a> is unwrapped, its text and inline formatting stay), so nothing
 * points at a 404 and the URL never reaches the page's HTML or RSC payload.
 * On the post's day the next ISR render (or the publish tick's
 * revalidation) makes it a link again, with no edit to either page.
 *
 * - rehypeScheduledLinks: a rehype step for a post's body (ArticleBody).
 * - isHeldPost (src/lib/blog.ts): the same rule for page copy (LinkedText,
 *   CopyLink, the case-study and brand-study link rows).
 *
 * Our own links only: relative ones and absolute ones on our domain, with or
 * without a trailing slash, #hash or ?query.
 */
import { SITE_URL } from "@/lib/seo";

/** The slice of a hast tree this step reads (no @types/hast dependency) */
type Node = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: Node[] };

const OWN = SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const POST_HREF = new RegExp(`^(?:${OWN})?/blog/([a-z0-9-]+)/?(?:[?#].*)?$`);

/** The post a link points at: its slug when `href` is one of our /blog/<slug> URLs, else undefined */
export function postSlugOf(href: string): string | undefined {
  return POST_HREF.exec(href)?.[1];
}

/** Whether `href` points at one of our posts that is not in `published` (scheduled, or not written yet) */
export function heldPost(href: string, published: ReadonlySet<string>): boolean {
  const slug = postSlugOf(href);
  return slug !== undefined && !published.has(slug);
}

export function rehypeScheduledLinks({ published }: { published: ReadonlySet<string> }) {
  function unwrap(node: Node) {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      unwrap(child);
      if (child.type !== "element" || child.tagName !== "a") return [child];
      return heldPost(String(child.properties?.href ?? ""), published) ? (child.children ?? []) : [child];
    });
  }
  return (tree: Node) => unwrap(tree);
}
