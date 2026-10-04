/**
 * A content string with one in-body link (a Step's `link`, src/content/types.ts):
 * the first `link.text` in `text` becomes a link to `link.href`, the rest
 * stays plain. Content keeps plain strings (no markup in the copy), and a
 * copy edit that drops the linked words fails the build instead of quietly
 * losing the link. A link to a blog post that is not public yet (scheduled,
 * or not written yet: isHeldPost, src/lib/blog.ts) renders as plain text
 * until the post's day, as in a post's body, so copy can name a post ahead
 * of time; the publish tick re-renders the pages that carry such links on
 * the day. Server Component; the link prefetches on intent.
 */
import Link from "@/components/ui/IntentLink";
import { isHeldPost } from "@/lib/blog";

/** The site's in-body link: the text's own colour, a quiet underline that firms up on hover */
const LINK = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

export function LinkedText({
  text,
  link,
  className = LINK,
}: {
  text: string;
  link?: { text: string; href: string };
  className?: string;
}) {
  if (!link) return <>{text}</>;
  const at = text.indexOf(link.text);
  if (at < 0) throw new Error(`LinkedText: "${link.text}" (the link to ${link.href}) is not in "${text.slice(0, 60)}…"`);
  if (isHeldPost(link.href)) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Link href={link.href} className={className}>
        {link.text}
      </Link>
      {text.slice(at + link.text.length)}
    </>
  );
}
