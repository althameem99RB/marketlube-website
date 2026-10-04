/**
 * /editorial-policy — how Marketlube writes and checks its blog posts
 * (SEO-PRACTICES §4: "Every post carries a provenance line … An
 * editorial-policy page explains it"). Linked from the provenance line
 * under every post's byline. Same reading layout as /privacy-policy and
 * /terms (v3): display H1 with a plain kicker, a flat cream "short version"
 * block, 68ch prose with a sticky contents rail on desktop.
 * Everything here is a rule we already follow in SEO-PRACTICES §2.5, §4
 * and §7 and SEO-BLOG-PLAN — authors, the AI-drafting disclosure, sources
 * and numbers, dates, comparisons, paid placements and corrections. The
 * authors come from the site.ts registry, so a new author appears here
 * automatically. No SEO-KEYWORDS row (utility page; proposed as a new row).
 * Schema: WebPage in the /#website node, published by the Organization
 * (+ BreadcrumbList via crumbs). UPDATED is the real date of the last
 * change. JSX drops a leading space on multi-line text after an inline tag
 * in this toolchain — hence the explicit {" "}.
 */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Check } from "lucide-react";
import { DisplayTitle } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { provenanceLine } from "@/components/blog/meta";
import { AUTHOR_KEYS, authors, site } from "@/content/site";
import { ORG_ID, SITE_URL, WEBSITE_ID, buildMetadata, isoDate } from "@/lib/seo";

const PATH = "/editorial-policy";
const TITLE = "Editorial Policy: How We Write and Check Posts";
const DESCRIPTION =
  "How Marketlube writes its blog: named authors, AI drafts that a co-founder researches, edits and approves, cited numbers, honest dates and open corrections.";
const UPDATED = { iso: "2026-09-30", label: "30 September 2026" };

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** The registry's real authors (never a team persona) */
const AUTHORS = AUTHOR_KEYS.map((k) => authors[k]);
/** Every author is a co-founder today: say it once instead of repeating the title */
const COFOUNDERS = AUTHORS.every((a) => /^co-founder, marketlube$/i.test(a.jobTitle));

/** "A, B and C" */
function listOf(items: ReactNode[]) {
  return items.map((item, i) => (
    <span key={i}>
      {i > 0 && (i === items.length - 1 ? " and " : ", ")}
      {item}
    </span>
  ));
}

const SHORT_VERSION = [
  "Every post names a real author, one of Marketlube's co-founders, who researched, edited and approved it.",
  "We draft with AI tools, and every post says so in one line under the byline.",
  `Numbers are our own anonymised data or a cited public source. Spotted a mistake? ${site.email}.`,
];

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "authors",
    title: "Who writes our posts",
    body: (
      <>
        <p>
          Every post on the <Link href="/blog">Marketlube blog</Link>{" "}carries the name of a real person:{" "}
          {listOf(
            AUTHORS.map((a) => (
              <>
                <Link href={a.url}>{a.name}</Link>
                {COFOUNDERS ? "" : ` (${a.jobTitle})`}
              </>
            )),
          )}
          {COFOUNDERS ? ", Marketlube\u2019s co-founders" : ""}. The byline belongs to the person who supplied the
          knowledge and data behind the post and approved it for publishing.
        </p>
        <p>We don&apos;t publish under an invented persona, a pen name or an anonymous team byline.</p>
      </>
    ),
  },
  {
    id: "ai-drafting",
    title: "How a post is made, and the AI line",
    body: (
      <>
        <p>
          We use AI tools to draft. A draft is never the finished post: the named author researches the topic,
          checks each claim against its source and adds what only we can, such as our own data, a position we hold
          or a worked example. Then they edit the draft and approve it before it goes live.
        </p>
        <p>
          Every post says so in one line under the byline, so you never have to guess:{" "}
          <em>&ldquo;{provenanceLine("<author>")}&rdquo;</em>
        </p>
        <p>
          If a post only repeats what is already published elsewhere and adds nothing a reader could cite, we
          don&apos;t publish it.
        </p>
      </>
    ),
  },
  {
    id: "sources-and-numbers",
    title: "Sources and numbers",
    body: (
      <ul>
        <li>
          Figures come from our own anonymised data or from a public source that we name and link.
        </li>
        <li>
          Ranges are labelled as ranges. A planning range is a guide to budgeting, not a quote and not a promise
          of results.
        </li>
        <li>
          A client&apos;s name, results or metrics appear only with that client&apos;s written approval.
          Otherwise we describe the work without naming the client.
        </li>
        <li>
          Prices and platform rules change often, so cost posts are re-checked every six months, and a post with
          a year in its title is re-verified by 15 January or loses the year.
        </li>
      </ul>
    ),
  },
  {
    id: "dates",
    title: "Dates and updates",
    body: (
      <p>
        Each post shows the date it was first published. It shows an &ldquo;Updated&rdquo; date only when we have
        made a real change, such as new figures, a changed rule or a corrected fact, and never to make an old post
        look fresh.
      </p>
    ),
  },
  {
    id: "comparisons",
    title: "Posts that mention other agencies",
    body: (
      <>
        <p>
          When a post compares agencies, and Marketlube is one of them, we say so in the first paragraph. Every
          statement about a named agency is a public fact (founding year, office city, published prices, review
          counts, public awards) with its source and the date we checked it, never our opinion of them. Agencies
          are listed alphabetically, the post explains how the list was compiled, and we re-check it every quarter.
        </p>
        <p>
          In those posts we never call ourselves the &ldquo;best&rdquo; or rank ourselves first. That is for clients
          and independent reviewers to say.
        </p>
      </>
    ),
  },
  {
    id: "paid-placements",
    title: "No paid placements",
    body: (
      <p>
        Nobody pays to appear in our posts, and we don&apos;t sell links. If money ever changes hands for a mention
        or a link, the link carries <code>rel=&quot;sponsored&quot;</code>{" "}and the post says so plainly.
        Otherwise we don&apos;t accept it.
      </p>
    ),
  },
  {
    id: "corrections",
    title: "Corrections",
    body: (
      <>
        <p>
          Found a mistake, an outdated figure or a broken source? Email{" "}
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Correction")}`}>{site.email}</a>{" "}with
          &ldquo;Correction&rdquo; in the subject and the address of the post. We check every report, fix the post
          if we got it wrong, and show the change with an updated date.
        </p>
        <p>
          Posts are general guidance, not legal, tax or financial advice. See our{" "}
          <Link href="/terms#guidance">terms of use</Link>.
        </p>
      </>
    ),
  },
];

function webPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}#webpage`,
    url: `${SITE_URL}${PATH}`,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-IN",
    dateModified: isoDate(UPDATED.iso),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

const fade = (d: string) => ({ "--d": d }) as CSSProperties;

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd()} />

      <section className="pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4.5rem)]">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: "Editorial policy", path: PATH },
              ]}
              className="hero-fade mb-8 md:mb-10"
            />
            <p className="hero-fade mb-6 flex items-center gap-2.5 text-[0.8125rem] font-medium text-fg-2" style={fade("0.05s")}>
              <span aria-hidden className="size-2 shrink-0 bg-[#c6f432]" />
              Blog · Standards
            </p>
            <h1 className="text-fg">
              <DisplayTitle lines={["How we write."]} className="mb-[calc(0.14em_+_1.125rem)] text-display-xl" />{" "}
              <span
                className="hero-fade block max-w-[24ch] text-h3 font-normal tracking-[-0.02em] text-fg-2"
                style={fade("0.3s")}
              >
                Marketlube editorial policy: how we write and check posts
              </span>
            </h1>
            <p className="hero-fade mt-6 text-[0.875rem] text-fg-3" style={fade("0.4s")}>
              Last updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time>
            </p>
          </div>

          <aside
            className="hero-fade rounded-[12px] bg-[#f1ece2] p-6 text-[#0b0d12] sm:p-8"
            style={fade("0.45s")}
            aria-labelledby="short-version"
          >
            <h2 id="short-version" className="text-h4 font-semibold text-[#0b0d12]">
              The short version
            </h2>
            <ul className="mt-5 grid gap-4">
              {SHORT_VERSION.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 border-t border-[#0b0d12]/12 pt-4 text-[0.9375rem] leading-relaxed text-[#0b0d12]/80"
                >
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-[#0b0d12]" strokeWidth={2.5} />
                  {line}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div className="container-x pb-[var(--space-section)] pt-12 md:pt-16">
        <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20 lg:pt-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-[calc(var(--nav-h)+2rem)]">
              <p className="mb-5 text-[0.8125rem] font-medium text-fg-2">On this page</p>
              {/* touch screens that get the rail (iPads in landscape): 44 px rows, no gap */}
              <ol className="grid gap-1 border-l border-line pointer-coarse:gap-0">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px flex border-l border-transparent py-1.5 pl-4 text-[0.875rem] text-fg-3 transition-colors duration-150 hover:border-[#c6f432] hover:text-fg pointer-coarse:py-[0.8125rem]"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="prose prose-ml max-w-[68ch] [&>h2:first-child]:mt-0">
            {SECTIONS.map((s) => (
              <LegalSection key={s.id} id={s.id} title={s.title}>
                {s.body}
              </LegalSection>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}

function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <>
      <h2 id={id}>{title}</h2>
      {children}
    </>
  );
}
