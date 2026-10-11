/**
 * Everything under the article body, inside the reading column:
 * related service/industry links (from frontmatter; only pages that
 * exist) as plain hairline lists, one solid brand-indigo block with the
 * ask, and a quiet author box with share links: the real author from the
 * site.ts registry — initials monogram (no placeholder photo), name linking
 * to their page, job title, one factual line (no invented bio) and a link
 * to their person page or the founders block on /about. No glass, no glows.
 * Only service and industry pages that pass their gate are listed: a page held
 * out of Google (the four held industries today) is left out, and returns by
 * itself the day it passes (SpiderWorks plan 24b-2, D53k; front matter stays).
 */
import Link from "@/components/ui/IntentLink";
import type { BlogPost } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { authorOf } from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/seo";
import { industryIndexable, serviceIndexable } from "@/lib/gates";
import { whatsappHref } from "@/lib/whatsapp";

export function ArticleFooter({ post }: { post: BlogPost }) {
  const services = (post.services ?? [])
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => s !== undefined && serviceIndexable(s));
  const industries = (post.industries ?? [])
    .filter((s) => industryIndexable(s))
    .map((s) => getIndustry(s))
    .filter((s) => s !== undefined);
  const lead = services[0];
  const author = authorOf(post.author);
  const topic = topicOf(post.category);

  return (
    <div className="mt-16 max-w-[68ch] space-y-14 md:mt-20">
      {(services.length > 0 || industries.length > 0) && (
        <div className="grid gap-10 sm:grid-cols-2">
          {services.length > 0 && (
            <LinkGroup label="Related services" links={services.map((s) => ({ href: `/services/${s.slug}`, name: s.name }))} />
          )}
          {industries.length > 0 && (
            <LinkGroup label="Industries" links={industries.map((i) => ({ href: `/industries/${i.slug}`, name: i.name }))} />
          )}
        </div>
      )}

      {/* the ask — one flat brand-colour block */}
      <aside className="rounded-[12px] bg-[#280cf2] p-7 text-white md:p-10">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-white/70">Work with Marketlube</p>
        <p className="mt-4 max-w-[18ch] text-balance text-h3 font-semibold text-white">Want this running for your brand?</p>
        <p className="mt-4 max-w-[48ch] text-[1rem] leading-relaxed text-white/80">
          {`${lead ? `Our ${lowerName(lead.name)} team works` : "We work"} with brands across Kerala, India and the GCC, and every rupee you spend with us has to earn its keep. Tell us where you are, and a strategist replies within one working day.`}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button href="/contact" variant="light" arrow>
            Start a project
          </Button>
          <a
            href={whatsappHref(`your article "${post.title}"`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-white underline decoration-white/40 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-white"
          >
            Or WhatsApp us
          </a>
        </div>
      </aside>

      {/* author (the registry's real person — name, title, their page) */}
      <div className="flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-start">
        <span
          aria-hidden
          className="grid size-12 shrink-0 place-items-center rounded-full text-[0.9375rem] font-semibold"
          style={{ background: topic.accent, color: topic.ink }}
        >
          {author.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-fg-3">Written by</p>
          <p className="mt-2 text-h4 font-semibold text-fg">
            {/* a 44 px tap target; the negative margin keeps the line where it was */}
            <Link
              href={author.url}
              rel="author"
              className="-my-2.5 inline-flex min-h-11 items-center underline decoration-transparent underline-offset-[6px] transition-[text-decoration-color] duration-150 hover:decoration-fg"
            >
              {author.name}
            </Link>
          </p>
          <p className="mt-0.5 text-[0.875rem] text-fg-3">{author.jobTitle}</p>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-2">
            {`${author.name} researched, edited and approved this post. Marketlube is a growth partner in Calicut building brands, websites, CRMs and campaigns for businesses across Kerala, India and the Gulf.`}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={author.url}
              className="group/a inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg"
            >
              <span className="underline decoration-line-3 underline-offset-[6px] transition-[text-decoration-color] duration-200 group-hover/a:decoration-fg">
                {author.page ? `More about ${author.name}` : "About the founders"}
              </span>
              <span aria-hidden className="transition-transform duration-200 group-hover/a:translate-x-1">
                →
              </span>
            </Link>
            <ShareLinks url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** "CRM Development" → "CRM development" (acronyms keep their caps) */
function lowerName(name: string) {
  return name
    .split(" ")
    .map((w) => (/[A-Z].*[A-Z]/.test(w) ? w : w.toLowerCase()))
    .join(" ");
}

function LinkGroup({ label, links }: { label: string; links: { href: string; name: string }[] }) {
  return (
    <div>
      <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-fg-3">{label}</p>
      <ul className="mt-3 border-t border-line">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group/l flex min-h-12 items-center justify-between gap-3 border-b border-line py-2 text-[0.9375rem] font-medium text-fg-2 transition-colors duration-200 hover:text-fg"
            >
              {l.name}
              <span aria-hidden className="text-fg-4 transition-[color,transform] duration-200 group-hover/l:translate-x-1 group-hover/l:text-fg">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
