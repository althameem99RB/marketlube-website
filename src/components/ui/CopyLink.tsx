/**
 * A link written into a page's JSX copy that may point at a blog post. A
 * link to a post that is not public yet (scheduled, or not written yet:
 * isHeldPost, src/lib/blog.ts) renders its children as plain text until the
 * post's day, as LinkedText and a post's body do, so the URL never reaches
 * the page's HTML or RSC payload (scripts/seo-lint.mjs fails the build if a
 * scheduled post's URL does). On the day, the publish tick re-renders the
 * page (COPY_PATHS in src/app/api/publish-tick/route.ts: add the page there
 * if it isn't a market, industry or the AI videos page). A buyer page under
 * an industry below its gate is held the same way (isHeldHref). Any other
 * href is a plain IntentLink. Server Component.
 */
import type { ComponentProps } from "react";
import Link from "@/components/ui/IntentLink";
import { isHeldHref } from "@/components/ui/LinkedText";

export function CopyLink({ href, children, ...props }: ComponentProps<typeof Link> & { href: string }) {
  if (isHeldHref(href)) return <>{children}</>;
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
