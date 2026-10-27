/**
 * Person-page data (/people/[slug], SEO-BUILD-BRIEF A3, SEO-PRACTICES §2.6,
 * SEO-KEYWORDS §1.1; the consultant release, spec §2 and §3). One person
 * per page, with the expertise split between the two co-founders:
 * Althameem Ali is the AI consultant and SEO expert ("make your business
 * systematic": CRM, ERP and AI, SEO and AI search, scaling, e-commerce),
 * Fidal P the digital marketing consultant (marketing, Meta and Google ads,
 * social media, creatives, brand). Each page books a paid one-hour
 * consultation with its person (#consult), free for Marketlube clients,
 * with a written action plan within 24 hours.
 *
 * Verifiable facts only: the registry in site.ts (name, alternate name, job
 * title, Xale), the founding year and office from site.ts, the posts the
 * person is bylined on, and Marketlube's own work with the labels it
 * already carries ("checked" = our dated search check, "Seen on Google from
 * Kerala · <date>" = a verified row with a dated screenshot in the case
 * study, "reported by our team" = neither, "Meta's count" = the client's
 * own Ads Manager export, a public count = our dated read of a public
 * page). The work is always Marketlube's, never one person's: every proof
 * line starts "Marketlube's work:". Fidal's bio comes from public
 * first-party pages only (marketlube.in, xale.in's author page): no years
 * in marketing and no campaign, client or result named as his own.
 * Althameem is "a co-founder of Xale", never its founder or the person who
 * built Xale or Xale AI (xale.in credits Arjun CV with building it).
 *
 * Every author with `page: true` in the registry needs a COPY entry here
 * (personOf throws otherwise, so a missing one fails the build).
 *
 * The head (title, kicker, description) is the first of `variants` whose
 * proof flags in site.ts are all true, else the founder profile (consultant
 * spec §3.8; the SEO lint's person-proof rule checks the flags and the
 * linked proof on the built page, and its PERSON_FALLBACK map lists the
 * titles a page may fall back to):
 *   althameem-ali: (1) rankingProof + aiProof → "AI Consultant & SEO Expert
 *     in Kerala: Althameem Ali, Calicut" (absolute, 60); (2) rankingProof → "SEO
 *     Expert in Kerala: Althameem Ali, Calicut" (+ suffix = 57); else
 *     "Althameem Ali, Co-founder of Marketlube, Calicut" (absolute, 48).
 *   fidal-p: (1) campaignProof + bioApproved → "Digital Marketing
 *     Consultant in Kerala: Fidal P, Calicut" (absolute, 56); else "Fidal
 *     P, Co-founder of Marketlube, Calicut" (absolute, 42).
 * Titles and kickers never target company terms (PRACTICES §2.1) and never
 * say "best", "top" or "No. 1". Title and H1 kicker name the same places.
 *
 * Bylines: Fidal's (his three launch posts, the five wave-3 packaging posts
 * and the consultant posts CP6 and CP7) were approved by the founder on
 * 7 Oct 2026 ("Add his name, you do the guessing, and execution"; PENDING
 * #26, closed). The post list counts from data, never typed.
 *
 * Showcase rule (PRACTICES §3): under 300 words of page copy → noindex, and
 * out of the sitemaps once the registry reads personPageIndexable. The
 * count runs over the same strings the page renders.
 */
import "server-only";
import { authors, site, type Author, type AuthorKey } from "@/content/site";
import { caseStudyPath, getCaseStudy, type CaseStudy, type CaseStudySlug } from "@/content/case-studies";
import { brandStudies, type BrandStudy } from "@/content/brand-studies";
import { caseOriginLabel } from "@/components/case-studies/kind-label";
import { consultContactLine } from "@/components/consult/contact-line";
import { getAllPosts } from "@/lib/blog";
import { brandStudyIndexable, caseStudyIndexable } from "@/lib/gates";
import { countWord } from "@/lib/price";
import type { BlogCategory, BlogPost, FAQ } from "@/content/types";

/**
 * The consultant release's deploy day (R in the spec): the person pages'
 * last described change (ProfilePage.dateModified). If R moves, move this.
 */
const RELEASE_DAY = "2026-10-09";

/**
 * The Xale platform release's deploy day (docs/research/xale-platform-2026-10-12/plan.md): Thameem's page changed
 * with it (the Zoho, Odoo or Tally answer), so it is that page's last described change. If the deploy moves, move this.
 */
const XALE_PLATFORM_DAY = "2026-10-12";

/** Office line for the fact block (prose: "Calicut (Kozhikode)") */
const OFFICE_SHORT = `HiLITE Business Park, ${site.address.city} (${site.address.locality})`;

/** Newest posts shown open; the rest fold under "Show all" */
export const POSTS_SHOWN = 6;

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

/** The author flags (site.ts) a head may need */
type ProofFlag = "rankingProof" | "aiProof" | "campaignProof" | "bioApproved";

interface Head {
  title: string;
  /** Rendered as written, without " | Marketlube" (SEO-KEYWORDS "(absolute, N)") */
  absoluteTitle: boolean;
  kicker: string;
  description: string;
}

/** An expertise head, used only while every flag it needs is true */
interface Variant extends Head {
  needs: readonly ProofFlag[];
}

/** One consulting area: an H3, the body, Marketlube's work behind it and its links */
export interface Topic {
  title: string;
  body: string;
  /** Muted, starts "Marketlube's work:"; `proofLink` links the first occurrence of its text (LinkedText) */
  proof: string;
  proofLink?: { text: string; href: string };
  /** A post that isn't public yet renders as plain text until its day (CopyLink) */
  links: { text: string; href: string }[];
}

/** Page copy per person with a page (authors[key].page === true) */
interface PersonCopy {
  /** Real date the page first shipped (ProfilePage.dateCreated) */
  shipped: string;
  /** Last described change, if any (ProfilePage.dateModified) */
  modified?: string;
  /** In order: the first whose flags are all true sets the head */
  variants: readonly Variant[];
  /** The founder profile: the head while no variant's flags all hold */
  founder: Head;
  /** Answer capsule under the H1: who, what, where, since when */
  capsule: string;
  /** Fact rows for the hero aside (an https href opens in a new tab) */
  facts: { label: string; value: string; href?: string }[];
  /** "What does <first> consult on?" */
  topics: { heading: string; intro: string; items: Topic[] };
  /** The work section (id "work"): heading, intro, items */
  work: { heading: string; intro: string; items: () => WorkItem[] };
  /**
   * Categories whose posts open the list: the newest POSTS_SHOWN of them
   * (ties by slug), then every other post, newest first. Without it, the
   * list is in date order (critique 2.2: Thameem's many marketing posts
   * would otherwise out-signal Fidal for "digital marketing").
   */
  leadCategories?: readonly BlogCategory[];
  /** The consult section (#consult): heading, intro, the WhatsApp row's opening and the pitch FAQ (no markup) */
  consult: { heading: string; intro: string; whatsappAbout: string; faq: FAQ[] };
}

/* ———————————————— shared copy ———————————————— */

/** Both pages: the paid hour, its fee and the written plan (spec §2.7, §3.7) */
const FAQ_COST: FAQ = {
  question: "What does it cost?",
  answer: "It's a paid one-hour session, and Marketlube clients consult free. We share the fee and a few times on WhatsApp when you book.",
};
const FAQ_AFTER: FAQ = {
  question: "What do I get after the session?",
  answer:
    "Within 24 hours of the session, a written action plan with the steps to implement in your business. It's yours to use with your own team, with us or with anyone else.",
};
const FAQ_WHERE: FAQ = {
  question: "Online or in person?",
  answer: `Either: online, or at our office in HiLITE Business Park, ${site.address.city}.`,
};
const FAQ_GULF: FAQ = {
  question: "Do you work with Gulf businesses?",
  answer: "Yes, online. We work with brands in the UAE, Qatar and Saudi Arabia from Calicut, and we have no Gulf office.",
};

/**
 * The Healthy Sugar Company (consultant spec §1 rule 7; CONSENT-REGISTER
 * §1): the two figures as two things in the same 30 days, never divided,
 * with the partner disclosure beside them (seo-lint hsc-disclosure,
 * hsc-wording). About its stores, only the first store, which we built on
 * Shopify.
 */
const HSC_PROOF =
  "Marketlube's work: The Healthy Sugar Company. In 30 days on its first store, which our team built on Shopify, it sold 1,000+ units of its 100 g Healthy Sugar powder, while spending about ₹3,000 a day on ads (both reported by our team). We don't divide one by the other: both figures are approximate, and we can't say how many of the units came from the ads. Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company.";

/* ———————————————— work sources ———————————————— */

type Row = WorkItem["rows"][number];

/** Marketlube's search case studies, in this order (SEO-KEYWORDS §1.1), with a row each for Xale AI and ReelsBuddy's ERP */
const SEARCH_WORK: CaseStudySlug[] = ["clarix", "xale", "reelsbuddy"];
const SEARCH_EXTRA: Partial<Record<CaseStudySlug, Row[]>> = {
  xale: [
    {
      text: "Xale AI: questions by chat or a live voice call in Malayalam or English, from a team's own CRM data · as xale.in describes it",
    },
  ],
  reelsbuddy: [
    { text: "The ERP our team built: 5,408 leads, 423 production cards and 706 job applications · its dashboards, 28 Sep 2026" },
  ],
};

const indexableStudy = (slug: CaseStudySlug) => {
  const c = getCaseStudy(slug);
  return c && caseStudyIndexable(c) ? c : undefined;
};

function searchWork(): WorkItem[] {
  return SEARCH_WORK.map(indexableStudy)
    .filter((c): c is CaseStudy => Boolean(c))
    .map((c) => ({
      key: c.slug,
      href: caseStudyPath(c.slug),
      name: c.name,
      // Xale: "Built by the team behind Marketlube"; ReelsBuddy: "From the house of Marketlube" (kind-label.ts)
      label: caseOriginLabel(c),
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
        ...(SEARCH_EXTRA[c.slug] ?? []),
      ],
      cta: `Read the ${c.name} case study`,
    }));
}

/**
 * Fidal's page (spec §2.5): three campaign case studies, each with the
 * figures its case study publishes and their labels (these are what the
 * "Marketing Consultant" proof gate counts), then the brand-identity hub.
 */
const CAMPAIGN_WORK: { slug: CaseStudySlug; rows: Row[]; cta: string }[] = [
  {
    slug: "clarix",
    rows: [
      { text: "1,466 lead-form enquiries at ₹262 each on the 87 ads that brought them in · Meta's count" },
      { text: "Lead-form ads launched in February: ₹120 an enquiry; May's: ₹374 · Meta's count" },
    ],
    cta: "Read the Clarix Education case study",
  },
  {
    slug: "vona-school-of-design",
    rows: [{ text: "50+ admissions in a 45-day Meta sprint on ₹1.5 lakh of ads · reported by our team", muted: true }],
    cta: "Read the VONA case study",
  },
  {
    slug: "hiline-developers",
    rows: [
      { text: "2 million+ organic Instagram views · reported by our team", muted: true },
      { text: "28,555 followers and 1,300,520 plays on its top home tour · public counts, 30 Sep 2026" },
    ],
    cta: "Read the Hiline case study",
  },
];

/** The brand studies a page may show (the Welt proposal is noindex, so it never counts) */
const publicBrandStudies = () => brandStudies.filter(brandStudyIndexable);

function campaignWork(): WorkItem[] {
  const campaigns = CAMPAIGN_WORK.flatMap(({ slug, rows, cta }) => {
    const c = indexableStudy(slug);
    return c ? [{ key: c.slug, href: caseStudyPath(c.slug), name: c.name, label: "Client work", line: c.oneLiner, rows, cta }] : [];
  });
  const books = publicBrandStudies();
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
  return [...campaigns, ...hub];
}

/* ———————————————— copy ———————————————— */

const COPY: Partial<Record<AuthorKey, PersonCopy>> = {
  "althameem-ali": {
    shipped: "2026-09-30",
    modified: XALE_PLATFORM_DAY,
    variants: [
      {
        needs: ["rankingProof", "aiProof"],
        // the city stays in the title (SpiderWorks plan H22-1, 8 Oct 2026): it keeps "seo expert calicut" (rank tracker K30); 60, the limit
        title: "AI Consultant & SEO Expert in Kerala: Althameem Ali, Calicut",
        absoluteTitle: true,
        kicker: "AI consultant and SEO expert in Kerala, based in Calicut",
        description:
          "Althameem Ali, AI consultant and SEO expert in Kerala: he helps owners make their business systematic with CRM, ERP and AI. Co-founder of Marketlube and Xale.",
      },
      {
        needs: ["rankingProof"],
        title: "SEO Expert in Kerala: Althameem Ali, Calicut",
        absoluteTitle: false,
        kicker: "SEO expert in Kerala, based in Calicut",
        description:
          "Althameem Ali, SEO expert in Kerala and co-founder of Marketlube in Calicut: the Clarix, Xale and ReelsBuddy search work, his posts and how to reach him.",
      },
    ],
    founder: {
      title: "Althameem Ali, Co-founder of Marketlube, Calicut",
      absoluteTitle: true,
      kicker: "Co-founder of Marketlube, based in Calicut",
      description:
        "Althameem Ali (Thameem) co-founded Marketlube, a growth partner in Calicut, with Fidal P in 2022. His posts, our search work and how to reach him.",
    },
    // "make your business systematic" (the founder, 7 Oct 2026, round 2) opens the capsule, directly under the H1
    capsule: `Althameem Ali, known as Thameem, is an AI consultant and SEO expert in Calicut, Kerala, who helps owners make their business systematic: clear processes, a CRM or ERP the team really uses, and AI for the repeat work. He co-founded Marketlube with Fidal P in ${site.founded}, and he is also a co-founder of Xale, the Kozhikode company that builds Xale CRM. He consults on AI, SEO, CRM and ERP, scaling and e-commerce growth.`,
    facts: [
      { label: "Known as", value: "Thameem" },
      { label: "Role", value: "Co-founder, Marketlube" },
      { label: "Also", value: "Co-founder, Xale", href: "https://www.xale.in/authors/althameem-ali" },
      { label: "Consults on", value: "AI, SEO, systems, scaling" },
      { label: "Co-founded with", value: authors["fidal-p"].name, href: authors["fidal-p"].url },
      { label: "Since", value: String(site.founded) },
      { label: "Office", value: OFFICE_SHORT },
    ],
    topics: {
      heading: "What does Thameem consult on?",
      intro: "Six areas, each with work of ours behind it. Where the proof is a product our team built, the line says so.",
      items: [
        {
          title: "Making your business systematic",
          body: "A business runs on systems when the work doesn't depend on who remembers what. Thameem maps how a lead becomes a sale, a job and a payment in your business, then shows what belongs in a CRM or ERP, what to automate and what to leave alone, so the whole team follows one way of working.",
          proof:
            "Marketlube's work: the ERP our team built for ReelsBuddy, our video brand: 5,408 leads, 423 production cards and 706 job applications on its dashboards, 28 Sep 2026.",
          links: [
            { text: "CRM development", href: "/services/crm-development" },
            { text: "Custom software and ERP", href: "/services/custom-software-development" },
            { text: "Custom ERP vs Odoo or Zoho", href: "/blog/custom-erp-vs-odoo-zoho" },
            { text: "CRM implementation", href: "/blog/crm-implementation" },
          ],
        },
        {
          title: "AI in your business",
          body: "As an AI consultant for small businesses, Thameem starts with the work your team repeats every day and asks where AI saves real hours: answers from your own data, routine messages and reports drafted for a person to check, and steps your team no longer has to copy by hand. What needs a person's judgement stays with a person.",
          proof:
            "Marketlube's work, on a product our team built: Xale AI, which answers by chat or a live voice call in Malayalam or English from a team's own CRM data, as xale.in describes it.",
          proofLink: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
          links: [
            { text: "AI automation", href: "/services/ai-automation" },
            // founder, 27 Oct 2026: Thameem leads every corporate AI training session
            { text: "Corporate AI training", href: "/corporate-ai-training" },
            { text: "AI implementation", href: "/ai-implementation" },
            { text: "AI agents for business", href: "/blog/ai-agents-for-business" },
            { text: "LLM integration", href: "/blog/llm-integration-guide" },
            { text: "AI automation cost in India", href: "/blog/ai-automation-cost-india" },
            { text: "How to use AI in business operations", href: "/blog/how-to-use-ai-in-business-operations" },
          ],
        },
        {
          title: "SEO and AI search",
          body: "Buyers now find businesses through Google's results and through the answers AI tools give. As an AI SEO consultant, Thameem checks what your pages say, what Google and the AI tools can read, and which searches bring buyers rather than browsers. Then he puts the fixes in order, with the cheapest ones first.",
          proof:
            "Marketlube's work: ReelsBuddy first on Google for “best reel creation agency in kerala” and named first in Google's AI Overview; Clarix Education second for “best bca colleges in kerala” (both seen on Google from Kerala, 2 Oct 2026).",
          links: [
            { text: "SEO and AI search", href: "/services/seo" },
            { text: "Generative engine optimisation", href: "/blog/generative-engine-optimization-guide" },
            { text: "Track AI traffic in GA4", href: "/blog/track-ai-traffic-ga4" },
            { text: "Redesign without losing SEO", href: "/blog/website-redesign-seo-checklist" },
          ],
        },
        {
          title: "Scaling a business",
          body: "Growing means more work; scaling means more work without the same rise in cost and chaos. Thameem looks at the four limits that usually stop a business (demand, delivery, people and cash), picks the one to fix first and sets up the systems that let the work run without the owner in every job.",
          proof:
            "Marketlube's work: ReelsBuddy, our video brand, with 3,000+ videos so far (reported by our team, October 2026), on a fixed public menu and the ERP our team built.",
          links: [
            { text: "How to scale a service business", href: "/blog/how-to-scale-a-service-business" },
            { text: "How to scale a small business", href: "/blog/how-to-scale-a-small-business" },
            { text: "Business consultation", href: "/business-consultation" },
          ],
        },
        {
          title: "E-commerce growth",
          body: "Selling online is a chain: a product page that answers doubts, a checkout that works on a phone, creatives worth testing and a budget that lets the ads learn. Thameem works through each link with you and shows where the sales leak, from the first ad to the repeat order.",
          proof: HSC_PROOF,
          links: [
            { text: "E-commerce development", href: "/services/ecommerce-development" },
            { text: "Retail and e-commerce marketing", href: "/industries/retail-ecommerce" },
            { text: "The Healthy Sugar Company", href: "/work/healthy-sugar-company-ecommerce" },
            { text: "How to sell FMCG products online", href: "/blog/how-to-sell-fmcg-products-online" },
          ],
        },
        {
          title: "Websites, apps and IT",
          body: "A website, an app or a portal is a tool for the business, so the questions come first: what it must do, who will use it, what it connects to and who keeps it running. Thameem helps you scope it, choose between building and buying, and avoid paying twice for the same thing.",
          proof:
            "Marketlube's work: ZAJEL, a Dubai courier: the customs portal and app we designed, the new website we built and its IT support (reported by our team).",
          links: [
            { text: "Web development", href: "/services/web-development" },
            { text: "IT support", href: "/services/it-support" },
            { text: "How to choose a software company", href: "/blog/how-to-choose-software-development-company" },
          ],
        },
      ],
    },
    work: {
      heading: "Search, AI and systems work at Marketlube.",
      intro:
        "These are Marketlube projects, delivered by the team he co-founded, and the results belong to the work, not to one person. Rankings carry the labels our case studies use: a row seen on Google has a dated screenshot of our own search in its case study (and names the place where the screenshot shows it), a checked row is our own dated search check, and a row reported by our team is neither. Rankings move daily. Xale AI is shown as xale.in describes it, on a product our team built.",
      items: searchWork,
    },
    leadCategories: ["seo-and-ai-search", "crm-and-automation", "websites-and-ecommerce"],
    consult: {
      heading: "Book a consultation with Thameem.",
      intro:
        "One hour with Thameem on making your business systematic: CRM and ERP, AI, SEO, scaling or e-commerce, online or at our office in Calicut. If your topics need Fidal too, it becomes a combined session with both. Within 24 hours of the session, you get a written action plan with the steps to implement in your business.",
      whatsappAbout: "a consultation with Thameem",
      faq: [
        {
          question: "What can AI do for my business?",
          answer:
            "Usually three things first: answer questions from your own data, draft the routine work for a person to check, and take repeat steps off your team. Our guide to using AI in business operations walks through it on Xale AI.",
          link: { text: "using AI in business operations", href: "/blog/how-to-use-ai-in-business-operations" },
        },
        FAQ_COST,
        FAQ_AFTER,
        {
          question: "Do you build what you recommend?",
          answer:
            "Marketlube can, from CRMs and ERPs to websites and AI automation, or your own team can. The plan works either way.",
        },
        // Xale platform release (12 Oct 2026, narrative.md 3.13): we set you up on Xale, the founder's report, so it
        // carries "reported by our team" (the page's first claim only our team can vouch for); the link is to the page
        // of xale.in that says what the platform is (in xale-urls.txt)
        {
          question: "Can you help with Zoho, Odoo or Tally?",
          answer:
            "We advise on the choice and on what to fix before you switch. We set you up on Xale (reported by our team) and build what Xale doesn't cover. We don't sell or implement Zoho, Odoo or Tally ourselves.",
          link: { text: "Xale", href: "https://www.xale.in/platform" },
        },
        FAQ_WHERE,
        FAQ_GULF,
        {
          question: "How do you choose an SEO expert in Kerala?",
          answer:
            "Ask for dated proof: the search, the place and the date of a ranking, with a screenshot, not just “page one”. Ask who does the work and what you own at the end. Our case studies show ours that way.",
          link: { text: "Our case studies", href: "/case-studies" },
        },
      ],
    },
  },
  "fidal-p": {
    shipped: "2026-09-30",
    modified: RELEASE_DAY,
    variants: [
      {
        needs: ["campaignProof", "bioApproved"],
        title: "Digital Marketing Consultant in Kerala: Fidal P, Calicut",
        absoluteTitle: true,
        kicker: "Digital marketing consultant in Kerala, based in Calicut",
        description:
          "Fidal P, digital marketing consultant in Kerala and co-founder of Marketlube in Calicut: marketing, Meta and Google ads, social and brand. Book a consultation.",
      },
    ],
    founder: {
      title: "Fidal P, Co-founder of Marketlube, Calicut",
      absoluteTitle: true,
      kicker: "Co-founder of Marketlube, based in Calicut",
      description:
        "Fidal P co-founded Marketlube, a growth partner in Calicut, with Althameem Ali in 2022. His posts, our branding and packaging work and how to reach him.",
    },
    capsule: `Fidal P is a digital marketing consultant in Calicut, Kerala, and a co-founder of Marketlube, the growth partner he started with Althameem Ali in ${site.founded}. He is also a co-founder of Xale, the Kozhikode company that builds Xale CRM. He consults on marketing, Meta and Google ads, social media and brand, for businesses in Kerala and the Gulf.`,
    // no "years in marketing" row: no public first-party page gives one (spec §2.2)
    facts: [
      { label: "Role", value: "Co-founder, Marketlube" },
      { label: "Also", value: "Co-founder, Xale", href: "https://www.xale.in/authors/fidal-p" },
      { label: "Consults on", value: "Marketing, ads, social, brand" },
      { label: "Co-founded with", value: authors["althameem-ali"].name, href: authors["althameem-ali"].url },
      { label: "Since", value: String(site.founded) },
      { label: "Office", value: OFFICE_SHORT },
    ],
    topics: {
      heading: "What does Fidal consult on?",
      intro:
        "Six areas, each with Marketlube's work behind it. The work belongs to the team he co-founded, and every figure carries the label its case study uses.",
      items: [
        {
          title: "Marketing that pays back",
          body: "Most owners don't need more channels. They need a plan, the right two or three channels and one number that shows whether the money is working. As a digital marketing consultant in Kerala, Fidal starts where every Marketlube engagement starts: an audit of your ads, site, tracking and sales process, then a plan you can run with us or without us.",
          proof:
            "Marketlube's work: Clarix Education, 1,466 lead-form enquiries at ₹262 each on the 87 ads that brought them in (Meta's count).",
          links: [
            { text: "Performance marketing", href: "/services/performance-marketing" },
            { text: "Cost per lead benchmarks", href: "/blog/cost-per-lead-benchmarks-india-uae" },
            { text: "Meta or Google ads?", href: "/blog/meta-ads-vs-google-ads-kerala" },
          ],
        },
        {
          title: "Meta and Google ads",
          body: "If you need a Meta ads consultant in Calicut, the hour usually goes on three questions: does your tracking tell the truth, does the account's structure let Meta learn, and do the budget and the creatives fit what you sell? You leave with the fixes in order, for your own team or ours to make.",
          proof:
            "Marketlube's work: Clarix Education's lead-form ads launched in February brought enquiries at ₹120 each, May's at ₹374 (Meta's count).",
          links: [
            { text: "Meta ads audit checklist", href: "/blog/meta-ads-audit-checklist" },
            { text: "Meta ads budget per day", href: "/blog/meta-ads-budget-per-day" },
            { text: "Meta ads in 2026", href: "/blog/meta-ads-updates" },
            { text: "Offline conversion tracking", href: "/blog/offline-conversion-tracking" },
          ],
        },
        {
          title: "Creatives and social media",
          body: "Most brands we see need a steady stream of new creatives rather than one polished ad a month. Fidal plans the volume: which angles to test, how many versions of each, who films them and when to retire a tired ad. For social media, the same plan sets what to post, how often and in which language.",
          proof:
            "Marketlube's work: VONA School of Design, 50+ admissions in a 45-day Meta sprint on video creatives we made (reported by our team); Skymark Education, 60+ video creatives a month (reported by our team).",
          links: [
            { text: "Social media marketing", href: "/services/social-media-marketing" },
            { text: "Video production", href: "/services/video-production" },
            { text: "Why creative volume matters", href: "/blog/meta-ads-updates" },
          ],
        },
        {
          title: "Real estate marketing",
          body: "Kerala property sells to buyers at home and in the Gulf, who decide over weeks and want to see the site before they call. A session covers who to reach and where, the walkthroughs and site videos that answer their questions, and how enquiries are followed up across time zones, so the leads you pay for become site visits.",
          proof:
            "Marketlube's work: Hiline Developers, 2 million+ organic Instagram views (reported by our team) and 28,555 followers on 30 Sep 2026 (public count); Big Deals Realtors, property videos shot on location.",
          links: [
            { text: "Real estate marketing", href: "/industries/real-estate" },
            { text: "Real estate video marketing", href: "/blog/real-estate-video-marketing" },
            { text: "Targeting Gulf NRIs", href: "/blog/how-to-target-nris-facebook-ads" },
          ],
        },
        {
          // never "education marketing consultant": /industries/education owns it
          title: "Education marketing",
          body: "Admissions run on a calendar: enquiries cost less early in the season, counsellors get busy late, and a lead nobody calls back is money lost. Fidal works through your season with you: when to start, which courses to lead with, what the ads and videos say, and how your counsellors follow up.",
          proof:
            "Marketlube's work: case studies for Clarix Education, VONA School of Design, Skymark Education, DiYES International School and TasHeel Moral Academy.",
          links: [
            { text: "Education marketing", href: "/industries/education" },
            { text: "Education marketing case studies", href: "/blog/education-marketing-case-studies" },
          ],
        },
        {
          title: "Brand and packaging",
          body: "Before the ads, the brand has to be clear: what it stands for, how it looks and what the pack says on a crowded shelf or a phone screen. If you need a brand consultant in Kerala for a new identity, a refresh or a range of packs, Fidal takes you through the choices, the costs and the order to do them in.",
          // the count follows the public brand studies (five on 8 Oct 2026; the Welt proposal never counts)
          proof: `Marketlube's work: ${countWord(publicBrandStudies().length)} brand studies from Kerala and the Gulf, and the Kursii, Proteinuts and Tea Today projects.`,
          links: [
            { text: "Branding", href: "/services/branding" },
            { text: "Packaging design", href: "/services/packaging-design" },
            { text: "Branding cost in India", href: "/blog/branding-cost-india" },
            { text: "Packaging design cost", href: "/blog/packaging-design-cost-india" },
          ],
        },
      ],
    },
    work: {
      heading: "Campaign and brand work at Marketlube.",
      intro:
        "These are Marketlube projects, delivered by the team Fidal co-founded, and the results belong to the work, not to one person. Each figure carries its case study's label: Meta's count comes from the client's own Ads Manager export, reported by our team is our account, and a public count is our dated read of a public page.",
      items: campaignWork,
    },
    consult: {
      heading: "Book a consultation with Fidal.",
      intro:
        "One hour with Fidal on your marketing, ads, social media or brand, online or at our office in Calicut. If your topics need Thameem too, it becomes a combined session with both. Within 24 hours of the session, you get a written action plan with the steps to implement in your business.",
      whatsappAbout: "a consultation with Fidal",
      faq: [
        {
          question: "What does a consultation with Fidal cover?",
          answer:
            "Whatever you tick in the form, from your marketing plan and ad accounts to social media, creatives and brand. Put your main questions in the note and he comes prepared.",
        },
        FAQ_COST,
        FAQ_AFTER,
        FAQ_WHERE,
        {
          question: "Can Marketlube run the campaigns afterwards?",
          answer:
            "Yes, if you want us to, and the session puts you under no obligation. If you already know you want a project, book the free 30-minute project call instead.",
          link: { text: "free 30-minute project call", href: "/contact" },
        },
        FAQ_GULF,
        {
          question: "How do you choose a digital marketing consultant in Kerala?",
          answer:
            "Nobody publishes an independent ranking, so ask for proof you can check: dated results with the client's name, a client you can call, the person you'll actually work with and the scope in writing. Our guide to consultants, freelancers, agencies and in-house teams lists the questions.",
          link: { text: "consultants, freelancers, agencies and in-house teams", href: "/blog/freelancer-vs-agency-kerala" },
        },
      ],
    },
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

/** Title, kicker and description for the current proof state: the first variant whose flags all hold, else the founder profile */
export function personHead(key: string) {
  const p = personOf(key);
  if (!p) return undefined;
  const variant = p.copy.variants.find((v) => v.needs.every((flag) => p.author[flag] === true));
  const head = variant ?? p.copy.founder;
  return {
    expert: Boolean(variant),
    title: head.title,
    absoluteTitle: head.absoluteTitle,
    kicker: head.kicker,
    description: head.description,
  };
}

/** Newest first, ties by slug */
const newestFirst = (a: BlogPost, b: BlogPost) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug));

/**
 * The person's public posts, in the order the page lists them: with
 * `leadCategories`, the newest POSTS_SHOWN posts of those categories first
 * (they show open), then every other post, newest first; without, date
 * order.
 */
export function personPosts(key: string): BlogPost[] {
  const posts = getAllPosts().filter((post) => post.author === key);
  const lead = personOf(key)?.copy.leadCategories;
  if (!lead?.length) return posts;
  const first = posts.filter((post) => lead.includes(post.category)).sort(newestFirst).slice(0, POSTS_SHOWN);
  const rest = posts.filter((post) => !first.includes(post)).sort(newestFirst);
  return [...first, ...rest];
}

/** The company work the person page shows (per person) */
export function personWork(key: string): WorkItem[] {
  return personOf(key)?.copy.work.items() ?? [];
}

/** First name as the page says it ("Thameem", "Fidal") */
export function personFirst(author: Author): string {
  return author.alternateName ?? author.name.split(" ")[0];
}

/** "Or reach Fidal through the Marketlube team: …", the contact line under the consult rows */
export function personContactLine(key: string): string {
  const p = personOf(key);
  return p ? consultContactLine(personFirst(p.author)) : "";
}

const words = (s: string) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Words of page copy the person page renders (hero, facts, topics, work, posts, the consult section and its FAQ) */
export function personPageWords(key: string): number {
  const p = personOf(key);
  const head = personHead(key);
  if (!p || !head) return 0;
  const { copy } = p;
  const parts = [
    p.author.name,
    head.kicker,
    copy.capsule,
    ...copy.facts.map((f) => `${f.label} ${f.value}`),
    copy.topics.heading,
    copy.topics.intro,
    ...copy.topics.items.flatMap((t) => [t.title, t.body, t.proof, ...t.links.map((l) => l.text)]),
    copy.work.heading,
    copy.work.intro,
    ...personWork(key).flatMap((w) => [w.name, w.line, ...w.rows.map((r) => r.text)]),
    ...personPosts(key).map((post) => `${post.title} ${post.description}`),
    copy.consult.heading,
    copy.consult.intro,
    personContactLine(key),
    ...copy.consult.faq.map((f) => `${f.question} ${f.answer}`),
  ];
  return parts.reduce((n, s) => n + words(s), 0);
}

/** PRACTICES §3 showcase rule: ≥ 300 words or noindex (and out of the sitemaps) */
export const PERSON_MIN_WORDS = 300;

export function personPageIndexable(key: string): boolean {
  return personPageWords(key) >= PERSON_MIN_WORDS;
}
