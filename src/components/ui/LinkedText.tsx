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
 *
 * Two kinds render as a plain <a> instead of a client-side link:
 * - another site (https://…), which opens in a new tab, as a case study's
 *   chapter link does;
 * - a film link (`film`: the data attributes film-link.ts gives a film): a
 *   press opens that film in place, in the page's film viewer with its
 *   sound (FilmViewerHost's delegated click); without JS or with a modifier
 *   key the browser follows `link.href` as a full page load, which matters
 *   because the viewer reads ?film= only when a page loads (a client-side
 *   navigation would land on the page with the film closed).
 */
import Link from "@/components/ui/IntentLink";
import { isHeldPost } from "@/lib/blog";

/** The site's in-body link: the text's own colour, a quiet underline that firms up on hover */
const LINK = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

/** What makes a link open a film in the viewer (filmLink's data attributes, src/components/film/film-link.ts) */
export type LinkedFilm = { "data-film-open": string; "data-film-set": string };

export function LinkedText({
  text,
  link,
  className = LINK,
  film,
}: {
  text: string;
  link?: { text: string; href: string };
  className?: string;
  /** open a film in place instead of leaving the page (`link.href` stays the no-JS fallback) */
  film?: LinkedFilm;
}) {
  if (!link) return <>{text}</>;
  const at = text.indexOf(link.text);
  if (at < 0) throw new Error(`LinkedText: "${link.text}" (the link to ${link.href}) is not in "${text.slice(0, 60)}…"`);
  if (isHeldPost(link.href)) return <>{text}</>;
  const before = text.slice(0, at);
  const after = text.slice(at + link.text.length);
  if (film) {
    return (
      <>
        {before}
        <a href={link.href} {...film} className={className}>
          {link.text}
        </a>
        {after}
      </>
    );
  }
  if (/^https?:\/\//.test(link.href)) {
    return (
      <>
        {before}
        <a href={link.href} target="_blank" rel="noopener" className={className}>
          {link.text}
        </a>
        {after}
      </>
    );
  }
  return (
    <>
      {before}
      <Link href={link.href} className={className}>
        {link.text}
      </Link>
      {after}
    </>
  );
}
