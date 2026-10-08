/**
 * Person-page data (/people/[slug], SEO-BUILD-BRIEF A3, SEO-PRACTICES §2.6,
 * SEO-KEYWORDS §1.1). Verifiable facts only: the registry in site.ts (name,
 * alternate name, job title), the founding year and office from site.ts,
 * the posts the person is bylined on, and Marketlube's own work with the
 * labels it already carries ("checked" = our dated search check, "Seen on
 * Google from Kerala · <date>" = a verified row with a dated screenshot in
 * the case study, "Reported by our team" = neither). Verified rows count as
 * evidence, never as muted reported rows. No invented bio, credentials,
 * photo or personal claims: the work is always framed as company work.
 *
 * Every author with `page: true` in the registry needs a COPY entry here
 * (personOf throws otherwise, so a missing one fails the build).
 *
 * Titles and kickers never target company terms (PRACTICES §2.1: person
 * pages never do; the homepage owns "digital marketing agency calicut").
 * Title and H1 kicker name the same place (Calicut).
 *
 * althameem-ali — `rankingProof` (site.ts) switches between the two versions
 * in SEO-KEYWORDS §1.1:
 *   false → founder profile: "Althameem Ali, Co-founder of Marketlube,
 *           Calicut" (absolute, 48) + kicker "Co-founder of Marketlube, based
 *           in Calicut". Never "SEO Expert".
 *   true  → "SEO Expert in Kerala: Althameem Ali, Calicut" (+ suffix = 57)
 *           + kicker "SEO expert in Kerala, based in Calicut" — only once
 *           the Clarix, Xale and ReelsBuddy ranking screenshots are linked.
 *   Work: Marketlube's search case studies (Clarix, Xale, ReelsBuddy).
 * fidal-p — founder profile only: "Fidal P, Co-founder of Marketlube,
 *   Calicut" (absolute, 42) + kicker "Co-founder of Marketlube, based in
 *   Calicut". Work: the brand-identity hub plus the branding and packaging
 *   projects in the field his posts cover (Kursii is cited in two of the
 *   first three). His bylines (the three launch posts and the five wave-3
 *   packaging posts) were approved by the founder on 7 Oct 2026 ("Add his
 *   name"; PENDING #26, closed).
 *
 * Showcase rule (PRACTICES §3): under 300 words of page copy → noindex, and
 * out of the sitemaps once the registry reads personPageIndexable. The
 * count runs over the same strings the page renders.
 */
import "server-only";
import { authors, site, type Author, type AuthorKey } from "@/content/site";
import { caseStudyPath, getCaseStudy, type CaseStudy, type CaseStudySlug } from "@/content/case-studies";
import { brandStudies, type BrandStudy } from "@/content/brand-studies";
import { getProject } from "@/content/projects";
import { getAllPosts } from "@/lib/blog";
import { brandStudyIndexable, caseStudyIndexable, projectIndexable } from "@/lib/gates";
import type { BlogPost, Project } from "@/content/types";

/** The office line of the master NAP, without the brand */
const OFFICE = site.nap.replace(/^Marketlube, /, "");

/** Office line for the fact block (prose: "Calicut (Kozhikode)") */
const OFFICE_SHORT = `HiLITE Business Park, ${site.address.city} (${site.address.locality})`;

/** What Marketlube does, one sentence (shared by the capsules) */
const MARKETLUBE_LINE = `Marketlube is a growth partner at HiLITE Business Park in ${site.address.city} (${site.address.locality}), Kerala, building brands, websites, CRMs and performance campaigns for businesses across Kerala, India and the Gulf.`;

/** Company work shown on a person page (never personal claims) */
export interface WorkItem {
  key: string;
  href: string;
  name: string;
  /** Small label above the name ("Client work", "Case studies" …) */
  label: string;
  line: string;
  /** Fact rows under the line; `muted` = a "reported by our team" row */
  rows: { text: string; muted?: boolean }[];
  /** Link text at the foot of the item */
  cta: string;
}

/** Page copy per person with a page (authors[key].page === true) */
interface PersonCopy {
  /** Real date the page first shipped (ProfilePage.dateCreated) */
  shipped: string;
  /** Last described change, if any (ProfilePage.dateModified) */
  modified?: string;
  founderTitle: string;
  founderKicker: string;
  founderDescription: string;
  /** Only for a person whose expert proof can be linked (rankingProof) */
  expert?: { title: string; kicker: string; description: string };
  /** Answer capsule under the H1: who, what, where, since when */
  capsule: string;
  /** Fact rows for the hero aside */
  facts: { label: string; value: string; href?: string }[];
  /** The work section: anchor id, heading, hero button, intro, items */
  work: { id: string; heading: string; button: string; intro: string; items: () => WorkItem[] };
  /** Contact paragraph */
  contact: string;
}

/* ———————————————— work sources ———————————————— */

/** Marketlube's search case studies, in this order (SEO-KEYWORDS §1.1) */
const SEARCH_WORK: CaseStudySlug[] = ["clarix", "xale", "reelsbuddy"];

function searchWork(): WorkItem[] {
  return SEARCH_WORK.map((slug) => getCaseStudy(slug))
    .filter((c): c is CaseStudy => Boolean(c) && caseStudyIndexable(c as CaseStudy))
    .map((c) => ({
      key: c.slug,
      href: caseStudyPath(c.slug),
      name: c.name,
      label: c.kind === "Client" ? "Client work" : "From the house of Marketlube",
      line: c.oneLiner,
      rows: [
        // verified first: a dated screenshot of a real Google search, with where and when
        ...c.rankings
          .filter((r) => r.status === "verified" && r.evidence)
          .map((r) => ({ text: `“${r.query}” · ${r.result} · ${r.evidence?.seen}` })),
        ...c.rankings
          .filter((r) => r.status === "checked-found")
          .sort((a, b) => (a.position ?? 99) - (b.position ?? 99))
          .slice(0, 3)
          .map((r) => ({ text: `“${r.query}” · ${r.result} · ${r.engine}${r.checked ? ` · checked ${r.checked}` : ""}` })),
        ...c.rankings
          .filter((r) => r.status === "reported")
          .map((r) => ({ text: `“${r.query}” · ${r.engine} · ${r.result}`, muted: true })),
      ],
      cta: `Read the ${c.name} case study`,
    }));
}

/** Branding and packaging projects in the field of Fidal's posts (real, indexable only) */
const BRAND_PROJECTS = ["kursii-seating-brand-identity", "proteinuts-packaging", "tea-today-packaging"];

function brandingWork(): WorkItem[] {
  const books = brandStudies.filter(brandStudyIndexable);
  const hub: WorkItem[] = books.length
    ? [
        {
          key: "branding-hub",
          href: "/case-studies/branding",
          name: "Brand identity case studies",
          label: "Case studies",
          line: `${books.length} brand books from Kerala and the Gulf, each shown from the brief to the logo, colours, type and applications.`,
          rows: books.map((b: BrandStudy) => ({ text: `${b.name} · ${b.kind}` })),
          cta: "See the brand studies",
        },
      ]
    : [];
  const work = BRAND_PROJECTS.map((slug) => getProject(slug))
    .filter((p): p is Project => Boolean(p) && projectIndexable(p as Project))
    .map((p) => ({
      key: p.slug,
      href: `/work/${p.slug}`,
      name: p.title,
      label: "Client work",
      line: p.tagline,
      rows: [{ text: p.deliverables.join(" · ") }],
      cta: `See the ${p.title} project`,
    }));
  return [...hub, ...work];
}

/* ———————————————— copy ———————————————— */

const contactLine = (first: string) =>
  `Reach ${first} through the Marketlube team: WhatsApp ${site.phone} or email ${site.email}. The office at ${OFFICE} is open Monday to Saturday, and every brief gets a reply within one working day.`;

const COPY: Partial<Record<AuthorKey, PersonCopy>> = {
  "althameem-ali": {
    shipped: "2026-09-30",
    founderTitle: "Althameem Ali, Co-founder of Marketlube, Calicut",
    founderKicker: "Co-founder of Marketlube, based in Calicut",
    founderDescription:
      "Althameem Ali (Thameem) co-founded Marketlube, a growth partner in Calicut, with Fidal P in 2022. His posts, our search work and how to reach him.",
    expert: {
      title: "SEO Expert in Kerala: Althameem Ali, Calicut",
      kicker: "SEO expert in Kerala, based in Calicut",
      description:
        "Althameem Ali, SEO expert in Kerala and co-founder of Marketlube in Calicut: the Clarix, Xale and ReelsBuddy search work, his posts and how to reach him.",
    },
    capsule: `Althameem Ali, known as Thameem, is a co-founder of Marketlube, which he started with Fidal P in ${site.founded}. ${MARKETLUBE_LINE}`,
    facts: [
      { label: "Known as", value: "Thameem" },
      { label: "Role", value: "Co-founder, Marketlube" },
      // Fidal's person page once the registry gives him one, else his /about row
      { label: "Co-founded with", value: authors["fidal-p"].name, href: authors["fidal-p"].url },
      { label: "Since", value: String(site.founded) },
      { label: "Office", value: OFFICE_SHORT },
    ],
    work: {
      id: "search-work",
      heading: "Search work at Marketlube.",
      button: "See the search work",
      intro:
        "These are Marketlube projects, delivered by the team he co-founded, and the results belong to the work, not to one person. Rankings carry the labels our case studies use: a row seen on Google has a dated screenshot of our own search in its case study (and names the place where the screenshot shows it), a checked row is our own dated search check, and a row reported by our team is neither. Rankings move daily.",
      items: searchWork,
    },
    contact: contactLine("Thameem"),
  },
  "fidal-p": {
    shipped: "2026-09-30",
    founderTitle: "Fidal P, Co-founder of Marketlube, Calicut",
    founderKicker: "Co-founder of Marketlube, based in Calicut",
    founderDescription:
      "Fidal P co-founded Marketlube, a growth partner in Calicut, with Althameem Ali in 2022. His posts, our branding and packaging work and how to reach him.",
    capsule: `Fidal P is a co-founder of Marketlube, which he started with Althameem Ali in ${site.founded}. ${MARKETLUBE_LINE}`,
    facts: [
      { label: "Role", value: "Co-founder, Marketlube" },
      { label: "Co-founded with", value: authors["althameem-ali"].name, href: authors["althameem-ali"].url },
      { label: "Since", value: String(site.founded) },
      { label: "Office", value: OFFICE_SHORT },
    ],
    work: {
      id: "branding-work",
      heading: "Branding work at Marketlube.",
      button: "See the branding work",
      intro:
        "His posts cover what branding costs, when to rebrand and how to take a pack to the Gulf. These are Marketlube projects in that field, delivered by the team he co-founded, and the work belongs to the team, not to one person.",
      items: brandingWork,
    },
    contact: contactLine("Fidal"),
  },
};

/* ———————————————— lookups ———————————————— */

export function personKeys(): AuthorKey[] {
  return (Object.keys(authors) as AuthorKey[]).filter((k) => authors[k].page);
}

export function personOf(key: string): { key: AuthorKey; author: Author; copy: PersonCopy } | undefined {
  const author = authors[key as AuthorKey];
  if (!author?.page) return undefined;
  const copy = COPY[key as AuthorKey];
  if (!copy) throw new Error(`authors["${key}"].page is true but src/app/people/_lib/profile.ts has no copy for it`);
  return { key: key as AuthorKey, author, copy };
}

/** Title, kicker and description for the current proof state */
export function personHead(key: string) {
  const p = personOf(key);
  if (!p) return undefined;
  const expert = p.author.rankingProof === true && p.copy.expert ? p.copy.expert : undefined;
  return {
    expert: Boolean(expert),
    title: expert ? expert.title : p.copy.founderTitle,
    // founder titles already carry the brand: used without the suffix (SEO-KEYWORDS §1.1: absolute)
    absoluteTitle: !expert,
    kicker: expert ? expert.kicker : p.copy.founderKicker,
    description: expert ? expert.description : p.copy.founderDescription,
  };
}

export function personPosts(key: string): BlogPost[] {
  return getAllPosts().filter((post) => post.author === key);
}

/** The company work the person page shows (per person) */
export function personWork(key: string): WorkItem[] {
  return personOf(key)?.copy.work.items() ?? [];
}

const words = (s: string) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Words of page copy the person page renders (hero, facts, posts, work, contact) */
export function personPageWords(key: string): number {
  const p = personOf(key);
  const head = personHead(key);
  if (!p || !head) return 0;
  const parts = [
    p.author.name,
    head.kicker,
    p.copy.capsule,
    ...p.copy.facts.map((f) => `${f.label} ${f.value}`),
    ...personPosts(key).map((post) => `${post.title} ${post.description}`),
    p.copy.work.intro,
    ...personWork(key).flatMap((w) => [w.name, w.line, ...w.rows.map((r) => r.text)]),
    p.copy.contact,
  ];
  return parts.reduce((n, s) => n + words(s), 0);
}

/** PRACTICES §3 showcase rule: ≥ 300 words or noindex (and out of the sitemaps) */
export const PERSON_MIN_WORDS = 300;

export function personPageIndexable(key: string): boolean {
  return personPageWords(key) >= PERSON_MIN_WORDS;
}
