/**
 * /people/[slug] — the person pages (SEO-BUILD-BRIEF A3, SEO-PRACTICES §2.6,
 * SEO-KEYWORDS §1.1: /people/althameem-ali owns "best seo expert in kerala"
 * and the expert, consultant and founder queries; every other person page is
 * a name-first founder profile and the author URL of their posts). Only
 * authors with `page: true` in the site.ts registry get one; anything else
 * 404s.
 *
 * Until `rankingProof` is true a page ships as a founder profile: title
 * "<Name>, Co-founder of Marketlube, Calicut" (absolute) and never
 * "SEO Expert". Title and H1 name the same place (Calicut). All copy, the
 * per-person work section and the ≥ 300-word showcase rule live in
 * ../_lib/profile.ts.
 *
 * v3 editorial layout, ≤ 5 sections: hero (name + kicker in the one H1,
 * capsule, a flat cream fact block with the initials monogram — no photo
 * until a real one is supplied) → posts they are bylined on → Marketlube
 * work in their field (search case studies for Althameem; the brand studies
 * and branding/packaging projects for Fidal) as company work with its
 * labels → contact → CTABand.
 * Schema: ProfilePage (mainEntity → the Person the layout's site graph
 * declares, by @id) + BreadcrumbList via crumbs. dateCreated is the real
 * ship date.
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { Disclosure } from "@/components/ui/Disclosure";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { C, INK } from "@/components/sections/places/markets";
import { categoryName, formatDate } from "@/components/blog/meta";
import { site } from "@/content/site";
import type { BlogPost } from "@/content/types";
import { buildMetadata, profilePageJsonLd, type PersonKey } from "@/lib/seo";
import { personHead, personKeys, personOf, personPageIndexable, personPosts, personWork } from "../_lib/profile";
import { whatsappHref } from "@/lib/whatsapp";

/** Border accents for the work items, in order */
const WORK_TONES = [C.lime, C.cyan, C.sun, C.coral];

// true, not false: the publish tick revalidates this page (revalidatePath), and a self-hosted server
// answers 404 for a revalidated path of a dynamicParams = false route (NoFallbackError). Unknown slugs
// still 404 through notFound() below.
export const dynamicParams = true;
// hourly: the person's post list picks up a scheduled post on its day (src/lib/publish.ts)
export const revalidate = 3600;

/** Newest posts shown open; the rest fold under "Show all" */
const POSTS_SHOWN = 6;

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
  const { author, copy } = person;
  const path = `/people/${slug}`;
  const posts = personPosts(slug);
  const work = personWork(slug);
  // a short name stays on one line ("Fidal P"), a longer one breaks per word
  const nameLines = author.name.length > 10 ? author.name.split(" ") : [author.name];
  const first = author.alternateName ?? author.name.split(" ")[0];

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
            <Button href="/contact" size="lg" arrow>
              {`Talk to ${first}'s team`}
            </Button>
            {work.length > 0 && (
              <Button href={`#${copy.work.id}`} variant="glass" size="lg">
                {copy.work.button}
              </Button>
            )}
          </>
        }
        aside={<Facts initials={author.initials} name={author.name} facts={copy.facts} />}
      />

      {/* 2 — Posts they are bylined on */}
      {posts.length > 0 && (
        <section aria-label={`Posts by ${author.name}`} className="container-x section-y">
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

      {/* 3 — Marketlube work in their field, as company work with its labels */}
      {work.length > 0 && (
        <section
          id={copy.work.id}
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

      {/* 4 — Contact */}
      <section aria-labelledby="contact-title" className="container-x pb-[var(--space-section)]">
        <div className="grid gap-8 border-t border-line pt-12 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="contact-title" className="max-w-[14ch] text-h2 text-fg">
              {`Get in touch with ${first}.`}
            </h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-fg-2">{copy.contact}</p>
          </div>
          <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
            <ContactRow href={whatsappHref()} external label="WhatsApp" value={site.phone} tone="#3cd282" icon={<SocialIcon name="whatsapp" className="size-[18px]" />} />
            <ContactRow href={`mailto:${site.email}`} label="Email" value={site.email} tone="#4cc9ff" icon={<Mail aria-hidden className="size-[18px]" strokeWidth={2} />} />
            <ContactRow href={site.phoneHref} label="Call" value={site.phone} tone="#ffd23f" icon={<Phone aria-hidden className="size-[18px]" strokeWidth={2} />} />
          </ul>
        </div>
      </section>

      {/* 5 — CTA */}
      <CTABand
        eyebrow="Work with Marketlube"
        title="Tell us what you're growing."
        lead="Send a brief and a strategist replies within one working day. After a short call, your written plan (the channels, the budget and the first 90 days) follows within 48 hours."
      />
    </>
  );
}

/** One post: title, description, date · topic — a hairline row */
function PostRow({ post }: { post: BlogPost }) {
  return (
    <li className="border-b border-line-2">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid gap-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_11rem] md:items-baseline md:gap-10"
      >
        <h3 className="text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-150 group-hover:text-[#c6f432] md:text-[1.375rem]">
          {post.title}
        </h3>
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

/** Hero aside: a flat cream block — initials monogram (no photo yet) + the facts as hairline rows */
function Facts({
  initials,
  name,
  facts,
}: {
  initials: string;
  name: string;
  facts: { label: string; value: string; href?: string }[];
}) {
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
              {f.href ? (
                <Link
                  href={f.href}
                  className="-my-3 inline-flex min-h-11 items-center underline decoration-[#0b0d12]/30 underline-offset-4 hover:decoration-[#0b0d12]"
                >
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

function ContactRow({
  href,
  label,
  value,
  tone,
  icon,
  external,
}: {
  href: string;
  label: string;
  value: string;
  tone: string;
  icon: ReactNode;
  external?: boolean;
}) {
  return (
    <li className="border-b border-line">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group/line flex items-center gap-4 py-4 sm:gap-5 sm:py-5"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-[8px] text-[#0b0d12]" style={{ backgroundColor: tone }}>
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.8125rem] text-fg-3">{label}</span>
          <span className="tnum mt-0.5 block break-words text-h4 font-medium text-fg transition-colors duration-150 group-hover/line:text-[#c6f432]">
            {value}
          </span>
        </span>
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 text-fg-4 transition-[color,translate] duration-200 group-hover/line:translate-x-0.5 group-hover/line:text-fg"
        />
      </a>
    </li>
  );
}
