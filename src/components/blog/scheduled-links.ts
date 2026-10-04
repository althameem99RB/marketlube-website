/**
 * In-body links to posts that are not public yet (scheduled publishing,
 * src/lib/publish.ts). A published post may link to one scheduled after it:
 * until that post's time the link renders as its plain text (the <a> is
 * unwrapped, its text and inline formatting stay), so nothing points at a
 * 404 and the scheduled URL never reaches the page's HTML or RSC payload.
 * On the target's day the next ISR render (or the publish tick's
 * revalidation) makes it a link again, with no edit to either post.
 * A rehype step for ArticleBody: relative links and absolute links to our
 * own domain, with or without a trailing slash, #hash or ?query.
 */
import { SITE_URL } from "@/lib/seo";

/** The slice of a hast tree this step reads (no @types/hast dependency) */
type Node = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: Node[] };

const OWN = SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const POST_HREF = new RegExp(`^(?:${OWN})?/blog/([a-z0-9-]+)/?(?:[?#].*)?$`);

export function rehypeScheduledLinks({ scheduled }: { scheduled: ReadonlySet<string> }) {
  function unwrap(node: Node) {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      unwrap(child);
      if (child.type !== "element" || child.tagName !== "a") return [child];
      const slug = POST_HREF.exec(String(child.properties?.href ?? ""))?.[1];
      return slug && scheduled.has(slug) ? (child.children ?? []) : [child];
    });
  }
  return (tree: Node) => {
    if (scheduled.size) unwrap(tree);
  };
}
