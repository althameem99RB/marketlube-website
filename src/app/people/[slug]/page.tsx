/**
 * /people/[slug]: the person pages (SEO-BUILD-BRIEF A3, SEO-PRACTICES §2.6,
 * SEO-KEYWORDS §1.1; the consultant release, spec §2 and §3). One person
 * per page, with the expertise split between the two co-founders:
 * /people/althameem-ali is the AI consultant and SEO expert page,
 * /people/fidal-p the digital marketing consultant page. Each is also the
 * author URL of the person's posts. Only authors with `page: true` in the
 * site.ts registry get one; anything else 404s.
 *
 * The title, kicker and description follow the proof flags in site.ts
 * (personHead: the first variant whose flags all hold, else the founder
 * profile). All copy, the per-person work and the ≥ 300-word showcase rule
 * live in ../_lib/profile.ts.
 *
 * v3 editorial layout, five sections: hero (name + kicker in the one H1,
 * capsule, "Book a consultation" and "Talk about a project", a flat cream
 * fact block with the initials monogram: no photo until a real one is
 * supplied) → what the person consults on (six areas, each with
 * Marketlube's work behind it, labelled, and its links) → Marketlube's work
 * in that field as company work with its labels (#work) → the posts they
 * are bylined on (titles as text, not headings: critique 2.2) → book a
 * consultation (#consult: the shared form, the project-call line, the
 * direct rows, the contact line, the Google rating and a pitch FAQ). No
 * CTABand: the consult section is the page's call to action.
 * Schema: ProfilePage (mainEntity → the Person the layout's site graph
 * declares, by @id) + BreadcrumbList via crumbs. dateCreated is the real
 * ship date. The FAQ is pitch, so no FAQPage.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { CopyLink } from "@/components/ui/CopyLink";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText } from "@/components/ui/LinkedText";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { C, INK } from "@/components/sections/places/markets";
import { categoryName, formatDate } from "@/components/blog/meta";
import { ConsultSection } from "@/components/consult/ConsultSection";
import { OWNER_LOOK } from "@/components/consult/ConsultShell";
import type { Owner } from "@/components/consult/consult";
import { site, type AuthorKey } from "@/content/site";
import type { BlogPost } from "@/content/types";
import { buildMetadata, profilePageJsonLd, type PersonKey } from "@/lib/seo";
import { outsideLinkProps } from "@/lib/xale-links";
import {
  POSTS_SHOWN,
  personContactLine,
  personFirst,
  personHead,
  personKeys,
  personOf,
  personPageIndexable,
  personPosts,
  personWork,
  type Topic,
} from "../_lib/profile";

/** Border accents for the work items, in order */
const WORK_TONES = [C.lime, C.cyan, C.sun, C.coral];

/** Each person's colour is the one their topics carry in the consultation form (lime Fidal, cyan Thameem) */
const OWNER: Record<AuthorKey, Owner> = { "fidal-p": "fidal", "althameem-ali": "althameem" };

// true, not false: the publish tick revalidates this page (revalidatePath), and a self-hosted server
// answers 404 for a revalidated path of a dynamicParams = false route (NoFallbackError). Unknown slugs
// still 404 through notFound() below.
export const dynamicParams = true;
// hourly: the person's post list picks up a scheduled post on its day (src/lib/publish.ts), and a topic
// link to a scheduled post becomes a link (CopyLink; the publish tick also re-renders both pages)
export const revalidate = 3600;

export function generateStaticParams() {
  return personKeys().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const person = personOf(slug);
  const head = personHead(slug);
  if (!person || !head) return {};
  return buildMetadata({
    title: head.title,
    absoluteTitle: head.absoluteTitle,
    description: head.description,
    path: `/people/${slug}`,
    type: "profile",
    // showcase rule (PRACTICES §3): under 300 words of copy → noindex
    noindex: !personPageIndexable(slug),
  });
}

export default async function PersonPage({ params }: Props) {
  const { slug } = await params;
  const person = personOf(slug);
  const head = personHead(slug);
  if (!person || !head) notFound();
  const { key, author, copy } = person;
  const path = `/people/${slug}`;
  const posts = personPosts(slug);
  const work = personWork(slug);
  // a short name stays on one line ("Fidal P"), a longer one breaks per word
  const nameLines = author.name.length > 10 ? author.name.split(" ") : [author.name];
  const first = personFirst(author);
  const tone = OWNER_LOOK[OWNER[key]].fill;

  return (
    <>
      <JsonLd
        data={profilePageJsonLd({
          path,
          authorKey: slug as PersonKey,
          dateCreated: copy.shipped,
          dateModified: copy.modified,
        })}
      />

      {/* 1 — Hero: the name + place-bearing kicker in one H1, the capsule, the facts */}
      <PageHero
        crumbs={[
          { name: "About", path: "/about" },
          { name: author.name, path },
        ]}
        eyebrow={`${author.jobTitle} · ${site.address.city}`}
        title={nameLines}
        kicker={head.kicker}
        summary={<p>{copy.capsule}</p>}
        actions={
          <>
            <Button href="#consult" size="lg" arrow>
              Book a consultation
            </Button>
            {/* the free path stays in the hero (critique 1.5c) */}
            <Button href="/contact" variant="glass" size="lg">
              Talk about a project
            </Button>
          </>
        }
        aside={<Facts initials={author.initials} name={author.name} facts={copy.facts} />}
      />

      {/* 2 — What they consult on: six areas, each with Marketlube's work behind it */}
      <section aria-label={copy.topics.heading.replace(/\?$/, "")} className="container-x section-y">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SplitHeading className="max-w-[14ch] text-display-l text-fg lg:col-span-7">{copy.topics.heading}</SplitHeading>
          <p className="max-w-[48ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">{copy.topics.intro}</p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-12 md:mt-14 md:grid-cols-2 md:gap-y-14 xl:gap-x-16">
          {copy.topics.items.map((t) => (
            <TopicItem key={t.title} topic={t} tone={tone} />
          ))}
        </ul>
      </section>

      {/* 3 — Marketlube work in their field, as company work with its labels */}
      {work.length > 0 && (
        <section
          id="work"
          aria-label={copy.work.heading.replace(/\.$/, "")}
          className="container-x section-y scroll-mt-24 border-t border-line"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <SplitHeading className="max-w-[16ch] text-display-l text-fg lg:col-span-7">{copy.work.heading}</SplitHeading>
            <p className="max-w-[48ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">{copy.work.intro}</p>
          </div>
          <Reveal
            as="ul"
            stagger={0.06}
            className={`mt-10 grid gap-x-10 gap-y-12 md:mt-14 ${work.length === 4 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}
          >
            {work.map((w, i) => (
              <li key={w.key} className="flex flex-col border-t pt-5" style={{ borderColor: WORK_TONES[i % WORK_TONES.length] }}>
                <p className="text-[0.8125rem] text-fg-3">{w.label}</p>
                <h3 className="mt-2 text-h3 font-semibold text-fg">
                  {/* the ::before stretches the tap target to 44 px without moving the layout */}
                  <Link
                    href={w.href}
                    className="group/w relative inline-flex items-center gap-1.5 before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-[''] hover:text-[#c6f432]"
                  >
                    {w.name}
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={2}
                      className="size-5 shrink-0 text-fg-3 transition-[color,transform] duration-200 group-hover/w:-translate-y-0.5 group-hover/w:translate-x-0.5 group-hover/w:text-[#c6f432]"
                    />
                  </Link>
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{w.line}</p>
                {w.rows.length > 0 && (
                  <ul className="mt-5 grid gap-2.5 border-t border-line pt-4 text-[0.8125rem] leading-snug">
                    {w.rows.map((row) => (
                      <li key={row.text} className={row.muted ? "text-fg-3" : "text-fg-2"}>
                        {row.text}
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  href={w.href}
                  className="group/cs mt-5 inline-flex min-h-11 items-center gap-1.5 self-start text-[0.9375rem] font-medium text-fg"
                >
                  <span className="underline decoration-line-3 underline-offset-[6px] transition-[text-decoration-color] duration-200 group-hover/cs:decoration-fg">
                    {w.cta}
                  </span>
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/cs:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </Reveal>
        </section>
      )}

      {/* 4 — Posts they are bylined on */}
      {posts.length > 0 && (
        <section aria-label={`Posts by ${author.name}`} className="container-x section-y border-t border-line">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <SplitHeading className="max-w-[14ch] text-display-l text-fg lg:col-span-7">
              {`What ${first} writes.`}
            </SplitHeading>
            <p className="max-w-[46ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
              {`${posts.length} ${posts.length === 1 ? "post" : "posts"} on the Marketlube blog, each researched, edited and approved by ${author.name}.`}{" "}
              <Link href="/editorial-policy" className="text-fg underline decoration-line-3 underline-offset-4 hover:decoration-fg">
                How we write
              </Link>
            </p>
          </div>
          <Reveal as="ul" stagger={0.04} className="mt-10 border-t border-line-2 md:mt-14">
            {posts.slice(0, POSTS_SHOWN).map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </Reveal>
          {/* the rest stay in the HTML (native <details>), so the section stays compact */}
          {posts.length > POSTS_SHOWN && (
            <Disclosure
              variant="more"
              summary={`Show all ${posts.length} posts`}
              summaryOpen="Show fewer"
              className="mt-4"
            >
              <ul className="border-t border-line-2">
                {posts.slice(POSTS_SHOWN).map((post) => (
                  <PostRow key={post.slug} post={post} />
                ))}
              </ul>
            </Disclosure>
          )}
        </section>
      )}

      {/* 5 — Book a consultation: the form, the project-call line, the direct rows, the contact line, the rating, the FAQ */}
      <ConsultSection
        id="consult"
        heading={copy.consult.heading}
        intro={copy.consult.intro}
        whatsappAbout={copy.consult.whatsappAbout}
        contactLine={personContactLine(slug)}
        faq={copy.consult.faq}
        // the heading /business-consultation gives its own FAQ (spec §4.2), so the questions don't sit unlabelled
        faqHeading="Questions about consultations"
      />
    </>
  );
}

/** One consulting area: the H3, the body, Marketlube's work behind it (muted) and its links, under the person's colour */
function TopicItem({ topic, tone }: { topic: Topic; tone: string }) {
  return (
    <li className="flex flex-col border-t-2 pt-5" style={{ borderColor: tone }}>
      <h3 className="text-h3 font-semibold text-fg">{topic.title}</h3>
      <p className="mt-3 max-w-[60ch] leading-relaxed text-fg-2">{topic.body}</p>
      <p className="mt-4 max-w-[60ch] text-[0.875rem] leading-relaxed text-fg-3">
        <LinkedText text={topic.proof} link={topic.proofLink} />
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-5" aria-label={`More on ${topic.title.toLowerCase()}`}>
        {/* keyed by the words, never the href: React keys ride in the RSC payload, and a scheduled post's URL
            must not appear before its day (seo-lint "scheduled"). The row's height and type sit on the item, so a
            post that isn't public yet (plain text until its day) lines up with the links beside it */}
        {topic.links.map((l) => (
          <li key={l.text} className="flex min-h-11 items-center text-[0.9375rem] font-medium text-fg">
            <CopyLink
              href={l.href}
              className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg"
            >
              {l.text}
            </CopyLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** One post: title, description, date · topic. A hairline row; the title is text, not a heading (critique 2.2) */
function PostRow({ post }: { post: BlogPost }) {
  return (
    <li className="border-b border-line-2">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_11rem] md:items-baseline md:gap-10"
      >
        <p className="text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-150 group-hover:text-[#c6f432] md:text-[1.375rem]">
          {post.title}
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-fg-2">{post.description}</p>
        <p className="text-[0.8125rem] leading-snug text-fg-3 md:text-right">
          <time dateTime={post.date} className="whitespace-nowrap">
            {formatDate(post.date)}
          </time>
          <span className="max-md:before:content-['_·_'] md:block">{categoryName(post.category)}</span>
        </p>
      </Link>
    </li>
  );
}

/** Hero aside: a flat cream block: initials monogram (no photo yet) + the facts as hairline rows */
function Facts({
  initials,
  name,
  facts,
}: {
  initials: string;
  name: string;
  facts: { label: string; value: string; href?: string }[];
}) {
  const link = "-my-3 inline-flex min-h-11 items-center underline decoration-[#0b0d12]/30 underline-offset-4 hover:decoration-[#0b0d12]";
  return (
    <aside aria-label={`${name} at a glance`} className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden
          className="grid size-16 place-items-center rounded-full text-[1.375rem] font-semibold text-white"
          style={{ backgroundColor: C.indigo }}
        >
          {initials}
        </span>
        <p className="text-right text-[0.8125rem] font-semibold">At a glance</p>
      </div>
      <dl className="mt-7 border-t border-[#0b0d12]/20">
        {facts.map((f) => (
          <div key={f.label} className="flex min-h-12 items-baseline justify-between gap-4 border-b border-[#0b0d12]/20 py-3">
            <dt className="text-[0.8125rem] text-[#0b0d12]/70">{f.label}</dt>
            <dd className="text-right text-[1rem] font-semibold leading-snug tracking-[-0.01em]">
              {f.href && /^https?:\/\//.test(f.href) ? (
                // another site (xale.in's author page): a new tab; a link to xale.in keeps the referrer (rel from
                // src/lib/xale-links.ts, the Xale platform release), any other site gets noreferrer too
                <a href={f.href} {...outsideLinkProps(f.href)} className={link}>
                  {f.value}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : f.href ? (
                <Link href={f.href} className={link}>
                  {f.value}
                </Link>
              ) : (
                f.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
