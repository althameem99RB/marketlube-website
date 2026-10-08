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
 *
 * A buyer page under an industry that is below its gate (src/lib/gates.ts
 * isHeldSegmentPath) is held the same way as a post that isn't public yet,
 * so copy never links a noindex page; a buyer page's address with no entry
 * fails the build.
 *
 * <MultiLinkedText> (push 23): the same for a string with several links,
 * each on the first occurrence of its words (src/lib/linked-text.ts).
 */
import { Fragment } from "react";
import Link from "@/components/ui/IntentLink";
import type { InlineLink } from "@/content/types";
import { isHeldPost } from "@/lib/blog";
import { isHeldSegmentPath } from "@/lib/gates";
import { linkRuns } from "@/lib/linked-text";

/** A link copy shows as its plain words for now: a post not public yet, or a buyer page below its gate */
export function isHeldHref(href: string): boolean {
  return isHeldPost(href) || isHeldSegmentPath(href);
}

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
  if (isHeldHref(link.href)) return <>{text}</>;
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

/**
 * A content string with several in-body links (FAQ.links, a buyer page's
 * section paragraphs, push 23): each `links[i].text` links its first
 * occurrence, with LinkedText's rules (a held post or a gated buyer page
 * stays plain text; another site opens in a new tab). The build fails when
 * a `text` is missing from the string or two links overlap. Server Component.
 */
export function MultiLinkedText({
  text,
  links,
  className = LINK,
}: {
  text: string;
  links?: readonly InlineLink[];
  className?: string;
}) {
  if (!links?.length) return <>{text}</>;
  return (
    <>
      {linkRuns(text, links).map((run, i) => {
        if (!run.href || isHeldHref(run.href)) return <Fragment key={i}>{run.text}</Fragment>;
        if (/^https?:\/\//.test(run.href))
          return (
            <a key={i} href={run.href} target="_blank" rel="noopener" className={className}>
              {run.text}
            </a>
          );
        return (
          <Link key={i} href={run.href} className={className}>
            {run.text}
          </Link>
        );
      })}
    </>
  );
}
