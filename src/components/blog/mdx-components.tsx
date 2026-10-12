/**
 * Element map for article markdown (rendered by MDXRemote on the server,
 * styled by .prose.prose-ml in globals.css + article.module.css). Flat and
 * editorial — colour comes from the post's topic (`--acc`, set by the
 * article), never from glows or gradients:
 * - h2/h3: rehype-slug ids + a quiet hover "#" permalink (touch screens
 *   don't get it: it can't be hovered and would be a 15 px tap target —
 *   the link stays in the HTML)
 * - a: internal → next/link, external → new tab with a ↗ cue (rel="noopener
 *   noreferrer"; a link to xale.in keeps the referrer, rel="noopener" only:
 *   src/lib/xale-links.ts)
 * - table: hairline rows in a sideways-scrolling region (no page overflow at
 *   390px) with a small "swipe" hint on phones; below lg the first column
 *   is sticky (labels stay put while the numbers scroll) and the right
 *   edge fades while there is more table to see (TableScroll)
 * - blockquote: "**Quick answer:** …" becomes a solid topic-colour block
 *   with ink type; any other quote is a large pull quote on a colour rule
 * - img: a registered screenshot (src/content/blog-figures.ts) at its real
 *   size, with its caption from the markdown title; it opens full size. A
 *   labelled sample screen (src under /samples/; push 25, IT plan §16: IT2
 *   reuses the ERP page's) renders as the site's SampleScreen instead, its
 *   paragraph unwrapped so the <figure> stands at block level
 */
import Image from "next/image";
import Link from "next/link";
import { Children, cloneElement, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import type { MDXComponents } from "next-mdx-remote-client/rsc";
import { SITE_URL } from "@/lib/seo";
import { outsideLinkProps } from "@/lib/xale-links";
import { TableScroll } from "@/components/blog/TableScroll";
import { blogFigures } from "@/content/blog-figures";
import { SAMPLE_ALT_PREFIX, SampleScreen } from "@/components/art/SampleScreen";

/** Plain text of a React tree (for labels and quote detection) */
export function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function Anchor({ href = "", children, ...rest }: ComponentProps<"a">) {
  // Absolute links to our own domain become client-side internal links
  const own = href.startsWith(SITE_URL) ? href.slice(SITE_URL.length) || "/" : href;
  if (own.startsWith("/")) {
    return (
      <Link href={own} {...rest}>
        {children}
      </Link>
    );
  }
  if (/^https?:\/\//.test(own)) {
    return (
      <a href={own} {...outsideLinkProps(own)} {...rest}>
        {children}
        <span aria-hidden className="ml-0.5 text-[0.85em] opacity-60">
          ↗
        </span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <a href={own} {...rest}>
      {children}
    </a>
  );
}

function heading(Tag: "h2" | "h3") {
  return function Heading({ id, children, ...rest }: ComponentProps<"h2">) {
    return (
      <Tag id={id} className="group/h" {...rest}>
        {children}
        {id && (
          <a
            href={`#${id}`}
            aria-label={`Link to section: ${textOf(children)}`}
            className="not-prose ml-2 inline-block align-baseline text-[0.7em] font-normal text-fg-4 no-underline opacity-0 transition-opacity duration-200 hover:text-fg-2 focus-visible:opacity-100 group-hover/h:opacity-100 pointer-coarse:hidden"
          >
            #
          </a>
        )}
      </Tag>
    );
  };
}

/**
 * Below lg the first column sticks (on the page colour, above the scrolled
 * cells, with a hairline on its right); on phones it is capped at 8 rem so
 * the numbers keep most of the width. From lg the table fits: no change.
 */
const STICKY_FIRST = [
  "max-lg:[&_:is(td,th):first-child]:sticky max-lg:[&_:is(td,th):first-child]:left-0 max-lg:[&_:is(td,th):first-child]:z-[1] max-lg:[&_:is(td,th):first-child]:bg-bg",
  "max-lg:[&_:is(td,th):first-child]:shadow-[inset_-1px_0_0_var(--color-line)]",
  "max-sm:[&_:is(td,th):first-child]:w-[8rem] max-sm:[&_:is(td,th):first-child]:min-w-[8rem]",
].join(" ");

function Table(props: ComponentProps<"table">) {
  return (
    <div className="not-prose my-10 md:my-12">
      <div className="group/tbl relative">
        {/* relative: the scroller is the containing block, so an external
            link's absolutely positioned sr-only "(opens in a new tab)" stays
            inside it instead of widening the page on narrow phones */}
        <TableScroll className="relative overflow-x-auto overflow-y-hidden overscroll-x-contain border-y border-line-2 [scrollbar-width:thin]">
          <table
            {...props}
            className={`${STICKY_FIRST} w-full min-w-[36rem] border-collapse text-left text-[0.9375rem] leading-[1.55] text-prose [&_a]:font-medium [&_a]:text-fg [&_a]:underline [&_a]:decoration-[var(--acc)] [&_a]:underline-offset-[3px] [&_code]:rounded-[4px] [&_code]:bg-surface-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_strong]:font-semibold [&_strong]:text-fg [&_tbody_tr+tr]:border-t [&_tbody_tr+tr]:border-line [&_td]:px-4 [&_td]:py-4 [&_td]:align-top [&_td:first-child]:pl-0 [&_td:first-child]:font-medium [&_td:first-child]:text-fg [&_td:last-child]:pr-0 [&_th]:px-4 [&_th]:pb-3 [&_th]:pt-4 [&_th]:align-bottom [&_th]:text-[0.75rem] [&_th]:font-medium [&_th]:uppercase [&_th]:leading-snug [&_th]:tracking-[0.1em] [&_th]:text-fg-3 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0 [&_thead]:border-b [&_thead]:border-line-2`}
          />
        </TableScroll>
        {/* right-edge fade while more columns are off screen (TableScroll sets data-more) */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-px right-0 w-10 bg-gradient-to-l from-bg to-transparent opacity-0 transition-opacity duration-200 group-data-[more]/tbl:opacity-100"
        />
      </div>
      {/* phones: the table is wider than the column — say so */}
      <p aria-hidden className="mt-2.5 text-[0.75rem] text-fg-3 sm:hidden">
        Swipe sideways to see every column →
      </p>
    </div>
  );
}

/** Drop the leading "Quick answer:" label — the block prints its own */
function stripLabel(children: ReactNode): ReactNode {
  let done = false;
  return Children.map(children, (child) => {
    if (done || !isValidElement<{ children?: ReactNode }>(child)) return child;
    done = true;
    const [head, ...tail] = Children.toArray(child.props.children);
    if (isValidElement(head) && /^quick answer:?$/i.test(textOf(head).trim())) {
      if (typeof tail[0] === "string") tail[0] = tail[0].replace(/^[\s:—–-]+/, "");
      return cloneElement(child as ReactElement, undefined, ...tail);
    }
    if (typeof head === "string") {
      return cloneElement(child as ReactElement, undefined, head.replace(/^\s*quick answer:?\s*/i, ""), ...tail);
    }
    return child;
  });
}

function Blockquote({ children }: ComponentProps<"blockquote">) {
  if (/^quick answer\b/i.test(textOf(children).trim())) {
    return (
      <aside className="not-prose my-10 rounded-[10px] bg-[var(--acc)] p-6 text-[#0b0d12] md:my-12 md:p-9">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] opacity-70">Quick answer</p>
        <div className="mt-3 text-[1.0625rem] font-medium leading-[1.6] tracking-[-0.005em] md:text-[1.1875rem] [&_a]:underline [&_a]:decoration-[#0b0d12]/40 [&_a]:underline-offset-[3px] [&_a:hover]:decoration-[#0b0d12] [&_p+p]:mt-3 [&_strong]:font-semibold">
          {stripLabel(children)}
        </div>
      </aside>
    );
  }
  return (
    // Pull quote. Inline sizes/border because the unlayered .prose-ml
    // blockquote rule in globals.css outranks utilities.
    <blockquote
      className="my-12 pl-6 font-medium text-fg md:my-14 md:pl-8 [&_p]:my-0 [&_p]:before:content-none [&_p]:after:content-none"
      style={{
        borderLeft: "3px solid var(--acc)",
        fontStyle: "normal",
        fontSize: "clamp(1.375rem, 1.15rem + 1vw, 1.875rem)",
        lineHeight: 1.35,
        letterSpacing: "-0.02em",
      }}
    >
      {children}
    </blockquote>
  );
}

/**
 * A screenshot in a post: `![alt](/path.webp "caption")`. Markdown puts an
 * image inside a <p>, where a <figure> isn't allowed, so the frame and the
 * caption are block-level spans. The size comes from the registry, so the
 * picture reserves its space before it loads; an image that isn't
 * registered, or has no alt text, fails the build instead of shifting the
 * page or reaching readers without a description (validate-posts.mjs runs
 * the same checks before the build). A tap or click opens it full size.
 */
function PostImage({ src, alt, title }: ComponentProps<"img">) {
  const path = typeof src === "string" ? src : "";
  const size = blogFigures[path];
  if (!size) throw new Error(`Post image "${path}": register it in src/content/blog-figures.ts with its width and height`);
  if (!alt?.trim()) throw new Error(`Post image "${path}" has no alt text`);
  if (isSample(path)) {
    // the label can't be dropped by a content edit: the same rule as the SEO lint's sample-screen check
    if (!alt.startsWith(SAMPLE_ALT_PREFIX) || !title?.includes("Sample screen"))
      throw new Error(`Post image "${path}" is a sample screen: its alt must start "${SAMPLE_ALT_PREFIX}" and its caption say "Sample screen"`);
    return (
      <SampleScreen
        sample={{ src: path, alt, caption: title, frame: "mac", placement: "proof", width: size.width, height: size.height }}
        className="not-prose mx-auto my-10 md:my-12"
      />
    );
  }
  return (
    <span className="not-prose my-10 block md:my-12">
      <a
        href={path}
        target="_blank"
        rel="noopener"
        className="block overflow-hidden rounded-[10px] bg-bg-2 ring-1 ring-white/10 [outline-offset:3px]"
      >
        <Image
          src={path}
          alt={alt}
          width={size.width}
          height={size.height}
          sizes="(min-width: 768px) 680px, 92vw"
          className="block h-auto w-full"
        />
        <span className="sr-only"> (opens the full-size image in a new tab)</span>
      </a>
      {title ? <span className="mt-3 block text-pretty text-[0.8125rem] leading-snug text-fg-3">{title}</span> : null}
    </span>
  );
}

/** A labelled sample screen (public/samples/), never a screenshot of real work */
const isSample = (path: string) => path.startsWith("/samples/");

/**
 * A paragraph. Markdown wraps a lone image in a <p>, and a sample screen is a
 * <figure>, which a <p> can't hold, so a paragraph that holds only a sample
 * screen gives it up; every other paragraph renders as usual.
 */
function Paragraph({ children, ...rest }: ComponentProps<"p">) {
  const kids = Children.toArray(children).filter((c) => !(typeof c === "string" && !c.trim()));
  const only = kids.length === 1 ? kids[0] : undefined;
  if (isValidElement<{ src?: unknown }>(only) && typeof only.props.src === "string" && isSample(only.props.src)) return <>{only}</>;
  return <p {...rest}>{children}</p>;
}

export const mdxComponents: MDXComponents = {
  a: Anchor,
  p: Paragraph,
  h2: heading("h2"),
  h3: heading("h3"),
  table: Table,
  blockquote: Blockquote,
  img: PostImage,
  hr: () => <hr className="not-prose my-14 border-0 border-t border-line-2" />,
};
