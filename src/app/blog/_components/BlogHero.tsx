/**
 * Blog index masthead — a magazine nameplate, not a hero: quiet crumbs,
 * the one H1 (poster word "Blog." + the keyword line, seo-architecture
 * §5.2), a short standfirst and a plain issue line (article/topic counts,
 * latest date — derived from the posts). Hairline underneath; no glows.
 * Later pages (/blog/page/n) run a smaller nameplate. CSS-only entrance
 * (LCP-safe).
 */
import { HeroTitle } from "@/components/motion/HeroTitle";
import { formatDate } from "@/components/blog/meta";
import { Crumbs } from "@/app/blog/_components/Crumbs";
import { cn } from "@/lib/cn";

export function BlogHero({
  page,
  total,
  path,
  stats,
}: {
  page: number;
  total: number;
  path: string;
  stats: { articles: number; topics: number; latest?: string };
}) {
  const first = page === 1;
  return (
    <section className="container-x pt-[calc(var(--nav-h)+2rem)] md:pt-[calc(var(--nav-h)+3rem)]">
      <Crumbs
        items={[{ name: "Blog", path: "/blog" }, ...(first ? [] : [{ name: `Page ${page}`, path }])]}
        className="hero-fade mb-8 md:mb-12"
      />

      <div className="grid gap-x-16 gap-y-8 border-b border-line pb-10 md:pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-end">
        <h1 className="text-fg">
          <HeroTitle as="span" lines={["Blog."]} className={cn("block", first ? "text-poster" : "text-display-l")} />
          <span
            className="hero-fade mt-6 block max-w-[24ch] text-balance text-h3 font-normal tracking-[-0.02em] text-fg-2 md:mt-9"
            style={{ ["--d" as string]: "0.25s" }}
          >
            {" "}
            Marketing insights for India &amp; Gulf brands
          </span>
        </h1>

        <div className="hero-fade lg:pb-2" style={{ ["--d" as string]: "0.35s" }}>
          {first ? (
            <p className="max-w-[46ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2">
              Price guides, honest comparisons and playbooks on ads, SEO, CRMs, websites and brand-building. Drafted with
              AI tools, then researched, edited and approved by Marketlube&rsquo;s co-founders, who do this work for
              brands across Kerala, India and the GCC.
            </p>
          ) : (
            <p className="text-[1.0625rem] text-fg-2">
              Page {page} of {total}
            </p>
          )}
          {stats.articles > 0 && (
            <p className="mt-5 flex flex-wrap gap-x-2 text-[0.8125rem] text-fg-3">
              <span>{stats.articles} articles</span>
              <span aria-hidden className="text-fg-4">
                ·
              </span>
              <span>{stats.topics} topics</span>
              {stats.latest && (
                <>
                  <span aria-hidden className="text-fg-4">
                    ·
                  </span>
                  <span>
                    Latest <time dateTime={stats.latest}>{formatDate(stats.latest)}</time>
                  </span>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
