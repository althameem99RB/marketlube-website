/**
 * /pricing (push 25, IT plan §5.11 and §17.4.10): Marketlube's starting
 * prices for websites, online stores, web apps, mobile apps, CRMs, ERPs, AI
 * automation, care plans and IT support, in rupees for India and in
 * dirhams, Qatari riyals and Saudi riyals for the Gulf, every figure
 * straight from src/content/prices.ts (the one source; the SEO lint checks
 * every "from" figure against it).
 *
 * SEO (SEO-KEYWORDS §1.1, P3): owns "website packages kerala" and the
 * package and price wordings; the cost posts (A2, IT1, B11, N3, W9) own
 * "cost" (Critic, SEO 4), so no title, H1 or H2 here says "cost", and each
 * section links its cost guide in one sentence. One page, never one per
 * city or country; its AED, QAR and SAR columns move to marketlube.ae's
 * price page when .ae v0 opens (rule 4). Indexable from the start (D67).
 *
 * Sections, each an H2 in price and package words: how we set our prices
 * (the Gulf note, the AED VAT note), then five tables (websites; stores,
 * web apps and mobile apps; CRM and ERP, with the Saudi e-invoicing note
 * beside their SAR figures; AI automation; care plans and IT support), each
 * with a lead, one proof line with its label, its cost guide and its
 * service pages (a page held out of search is never linked), then what is
 * billed separately, and two FAQs (the tax answer informational; "anything
 * cheaper?" a pitch, no markup).
 *
 * The dental proposal (11 Oct 2026, docs/research/dental-2026-10-11/plan.md
 * §6.7, C10): two of Odanta's rows, "Odanta Core" and "Odanta care with
 * hosting", sit in the CRM and ERP table in the same four currencies, each
 * name linking the proposal (PriceTable links a row whose price has a
 * `page`); the proposal's other rows, and every dinar and rial figure,
 * print on the proposal alone.
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * narrative.md 3.10 and links.md; the founder's price decision of 13 Oct
 * 2026: "Pricing keep to what xale says"): the CRM and ERP section says
 * both are built on the Xale platform, labelled as our team's report on its
 * first use, and that there are two ways to pay. "Two ways to pay" is a
 * short block inside that section (#two-ways-to-pay): one fee, the table's
 * prices, or a subscription on one of Xale's own plans, said in xale.in's
 * words (per workspace, every feature included, no per-user licence:
 * SUBSCRIPTION_LINE) with the block's one link, "Xale's pricing page", then
 * the enterprise line (ENTERPRISE_LINE). No figure for the subscription,
 * ours or Xale's: Xale's plan prices are xale.in's to publish, and none is
 * ever printed here. The subscription is no table row and no Offer. Phones
 * fold the block behind its own row (in the HTML; always open from sm), as
 * the section is already the page's longest; the section's note on Odanta
 * folds in the same row (the build probe of 12 Oct 2026: at 390 px the page
 * stood at 11.54 screens against its 11.5), so on phones the section is the
 * lead, that row and the table. From sm up the row is open and reads as
 * before: the heading, the two ways, then the note. The section's proof
 * line, under the table at every width: Xale CRM and the ERP ReelsBuddy
 * runs on, then Odanta apart, as a product made on the Xale platform that
 * no clinic runs yet (so that fact stays in view on phones, where the note
 * is folded). Two links to xale.in: /platform from the lead, /pricing from
 * the block.
 *
 * Schema: WebPage with an OfferCatalog of every price it lists in all four
 * currencies (src/lib/offers.ts), BreadcrumbList via the crumbs; FAQPage
 * only when two answers are informational (one is, so none). No Product,
 * no rating. Server-rendered, no client JavaScript of its own. A guide not
 * public yet (IT1) is plain text until its day (MultiLinkedText; the
 * publish tick re-renders this page, COPY_PATHS).
 */
import Link from "@/components/ui/IntentLink";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/Icon";
import { FAQ } from "@/components/ui/FAQ";
import { Disclosure } from "@/components/ui/Disclosure";
import { MultiLinkedText } from "@/components/ui/LinkedText";
import { JsonLd } from "@/components/seo/JsonLd";
import { PriceTable } from "@/components/pricing/PriceTable";
import { AED_VAT_NOTE, AT_COST, ENTERPRISE_LINE, GULF_PRICE_NOTE, LEAD_PRICE, SUBSCRIPTION_LINE, TAX_LINE, type PriceId } from "@/content/prices";
import { getService } from "@/content/services";
import type { FAQ as FAQItem, InlineLink, ServiceSlug } from "@/content/types";
import { serviceIndexable } from "@/lib/gates";
import { pricingJsonLd } from "@/lib/offers";
import { fromLine } from "@/lib/price";
import { C, INK } from "@/components/sections/places/markets";
import { buildMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { PRICING_DESCRIPTION, PRICING_H1, PRICING_TITLE } from "./copy";

const PATH = "/pricing";
const CAPSULE =
  "These are Marketlube's starting prices for websites, online stores, web apps, mobile apps, CRMs, ERPs, AI automation and IT support, in rupees for India and in dirhams, Qatari riyals and Saudi riyals for the Gulf. Each is the smallest scope we'd sell, before tax; your exact price comes in a written quote after a call.";

export const metadata = { ...buildMetadata({ title: PRICING_TITLE, description: PRICING_DESCRIPTION, path: PATH }), keywords: ["website packages kerala"] };

// hourly: a cost guide that isn't public yet (IT1) links on its day (the publish tick also re-renders this page)
export const revalidate = 3600;

/** A sentence and the words in it that link (MultiLinkedText: each text's first occurrence; held posts stay plain) */
type Copy = { text: string; links?: InlineLink[] };

interface Section {
  /** The anchor; the Offers' url points at it (src/lib/offers.ts PRICE_SECTION) */
  id: string;
  h2: string;
  lead: Copy;
  /** The "Two ways to pay" block, between the lead and the notes (the CRM and ERP section alone) */
  twoWays?: true;
  /**
   * Paragraphs under the lead (the first section's Gulf and VAT notes). In a section with `twoWays` they sit inside
   * that block's row, after its paragraph: folded with it on phones, open from sm
   */
  notes?: Copy[];
  ids?: PriceId[];
  caption?: string;
  saudiNote?: PriceId[];
  /**
   * The section's proof line, word for word from IT plan §17.4.10 (each build with its label), printed under
   * the neutral lead PROOF_LEAD. Never "priced against": the prices come from the smallest scope at ₹1 lakh
   * a person-month and the Gulf floors (pricing.md §0.2), not from these builds, and no client's fee is implied
   */
  proof?: Copy;
  /** The cost guide, in one sentence */
  guide?: Copy;
  /** The service pages it links (only those open to search) */
  services?: ServiceSlug[];
}

const B11 = "/blog/custom-software-development-cost-india";

/** The words before each section's proof line: work of the kind the table prices, never what it was priced against */
const PROOF_LEAD = "Work of this kind:";

/**
 * "Two ways to pay" (the Xale platform release; the founder, 13 Oct 2026: "Pricing keep to what xale says, also for
 * enterprise custom deployement and enterprise pricing on request is also available."). One fee: the table's prices.
 * Or a subscription, which runs on one of Xale's own plans, in xale.in/pricing's words (SUBSCRIPTION_LINE: per
 * workspace, every feature included, no per-user licence), with the block's one link on "Xale's pricing page"
 * (xale.in/pricing, in xale-urls.txt). Then the enterprise line. No figure for the subscription, ours or Xale's:
 * the sentences come from src/content/prices.ts, which holds no row for it.
 */
const TWO_WAYS: Copy = {
  text: `One fee for the build: the prices in the table below. ${SUBSCRIPTION_LINE} ${ENTERPRISE_LINE} Either way, everything is customisable and your data exports any time.`,
  links: [{ text: "Xale's pricing page", href: "https://www.xale.in/pricing" }],
};

const SECTIONS: Section[] = [
  {
    id: "how-we-price",
    h2: "How do we set our prices?",
    lead: {
      text: "Each starting price is the smallest scope we'd sell, priced at the floor of the lean Kerala team rate our cost guide publishes, ₹1 lakh a person-month.",
      links: [{ text: "our cost guide", href: B11 }],
    },
    // one paragraph: the Gulf note, then the AED VAT note (round 1: one block less on a phone)
    notes: [{ text: `${GULF_PRICE_NOTE} AED prices are ${AED_VAT_NOTE}.` }],
  },
  {
    id: "websites",
    h2: "Which website package fits your business?",
    lead: { text: "Two packages: a business website designed for your buyers, or a Next.js site with a headless CMS when you have more pages to run and edit." },
    ids: ["web-site", "web-nextjs"],
    caption: "Starting prices for websites, before tax",
    proof: {
      text: "zajel.com, designed and built for ZAJEL (reported by our team), and Clarix Education's site with its own CMS (reported by our team).",
      links: [
        { text: "zajel.com", href: "/case-studies/zajel" },
        { text: "Clarix Education's site with its own CMS", href: "/case-studies/clarix" },
      ],
    },
    guide: {
      text: "What a website costs in India and Kerala, line by line, is in our cost guide.",
      links: [{ text: "our cost guide", href: "/blog/website-development-cost-kerala" }],
    },
    services: ["web-development"],
  },
  {
    id: "stores-and-apps",
    h2: "What are our prices for stores, web apps and mobile apps?",
    lead: {
      // round 2: the rows' details say what each first version holds, so the lead doesn't list it again (one section, ≤ 1.3 screens at 390).
      // Final pass: the UI/UX page's design figures are planning ranges, never our prices (it stays three lines at 390)
      text: "Each is the first version we'd launch with you. For design alone, our UI/UX page gives planning ranges, not our prices.",
      links: [{ text: "our UI/UX page", href: "/services/ui-ux-design" }],
    },
    ids: ["store-shopify", "store-custom", "sw-portal", "sw-tool", "app"],
    caption: "Starting prices for online stores, web apps, internal tools and mobile apps, before tax",
    proof: {
      text: "Furnixr's Shopify store (reported by our team), the customs portal we designed for ZAJEL, and the apps our team built for Xale and ReelsBuddy.",
      links: [
        { text: "Furnixr's Shopify store", href: "/work/furnixr-ecommerce" },
        { text: "the customs portal we designed for ZAJEL", href: "/case-studies/zajel" },
      ],
    },
    guide: {
      text: "What an app costs by feature is in our app cost guide, and what custom software costs from a lean Kerala team is in our software cost guide.",
      links: [
        { text: "our app cost guide", href: "/blog/app-development-cost-india" },
        { text: "our software cost guide", href: B11 },
      ],
    },
    services: ["ecommerce-development", "custom-software-development", "app-development"],
  },
  {
    id: "crm-and-erp",
    h2: "What are our CRM and ERP prices?",
    // Xale platform release (narrative.md 3.10, word for word): both are built on the Xale platform, the founder's
    // report with its label on its first use on the page, linking xale.in's own page on the platform
    lead: {
      text: "A CRM starts with your lead sources; an ERP with the module that costs you most. Both are built on the Xale platform (reported by our team), and there are two ways to pay.",
      links: [{ text: "the Xale platform", href: "https://www.xale.in/platform" }],
    },
    twoWays: true,
    // Odanta, the dental clinic software in our proposal: a ready product on the Xale platform that no clinic runs
    // yet (the honesty line, C4; plan.md 2.1's short form, the platform's label already on the lead above). With
    // `twoWays` it renders inside that block's row: folded on phones, where the proof line under the table still
    // says no clinic runs it yet.
    // Its Gulf figures carry the proposal's two conditions (plan §6.4 and C7: the care figure only once a shared
    // deployment runs in the country; risk 36: the country's pack is quoted on top)
    notes: [
      {
        text: "Odanta is the dental clinic software in our proposal: a ready product on the Xale platform, set up for your clinic. No clinic runs it yet. In the Gulf, its care price applies once a shared deployment runs in your country (hosting is quoted until then), and your country's pack is quoted on top.",
        links: [{ text: "our proposal", href: "/proposals/dental-clinic-management-software" }],
      },
    ],
    ids: ["crm-focused", "crm-whatsapp", "erp-first", "erp-module", "erp-suite", "docs-auto", "dental-core", "dental-care"],
    caption: "Starting prices for CRMs, ERPs, the quotation and invoice module and Odanta, our dental clinic software, before tax",
    saudiNote: ["crm-focused", "crm-whatsapp", "erp-first", "erp-module", "erp-suite", "docs-auto", "dental-core"],
    // Two sentences (the reviewer, 12 Oct 2026): the two systems in use first, then Odanta apart, since no clinic
    // runs it yet and "work of this kind" must not read as if one did. Its label is the platform claim's; "made on
    // the Xale platform" opens the chapter that tells the platform's story (the lead's "the Xale platform" goes to
    // xale.in, so the two links never share their words)
    proof: {
      text: "Xale CRM, built by the team behind Marketlube, and the ERP ReelsBuddy runs on. Odanta, our dental clinic software, is made on the Xale platform (reported by our team); no clinic runs it yet.",
      links: [
        { text: "Xale CRM", href: "/case-studies/xale" },
        { text: "the ERP ReelsBuddy runs on", href: "/case-studies/reelsbuddy" },
        { text: "made on the Xale platform", href: "/case-studies/xale#built-on-xale" },
      ],
    },
    guide: {
      text: "How a custom ERP or CRM compares with Odoo and Zoho over three years is in our comparison.",
      links: [{ text: "our comparison", href: "/blog/custom-erp-vs-odoo-zoho" }],
    },
    services: ["crm-development", "erp-development"],
  },
  {
    id: "ai-automation",
    h2: "What are our AI automation prices?",
    lead: { text: "Rules come first and cost least; an AI step, a chatbot, an assistant or a voice agent is priced as its own flow." },
    ids: ["ai-workflow", "ai-step", "ai-whatsapp", "ai-assistant", "ai-voice"],
    caption: "Starting prices for AI automation, before tax",
    proof: {
      text: "Xale's telecaller, as xale.in describes it, and the AI receptionist we have in place for Skymark Education (reported by our team).",
      // the telecaller's home on this site is the AI page (one home per proof, IT plan §5 rule 1)
      links: [{ text: "Xale's telecaller", href: "/services/ai-automation" }],
    },
    guide: {
      text: "What AI automation costs, with other sellers' published prices, is in our cost guide.",
      links: [{ text: "our cost guide", href: "/blog/ai-automation-cost-india" }],
    },
    services: ["ai-automation"],
  },
  {
    id: "care-and-support",
    h2: "What do care plans and IT support include?",
    lead: {
      text: "Care plans keep what we built updated, patched and backed up; IT support runs your team's devices, accounts, email and helpdesk, with every licence in your company's name.",
    },
    ids: ["care-web", "care-sw", "it-support"],
    caption: "Starting prices for care plans and IT support, before tax",
    proof: {
      text: "the Google Workspace we set up for Evergreen and the IT support we run for ZAJEL from Calicut (reported by our team).",
      links: [{ text: "the IT support we run for ZAJEL from Calicut", href: "/case-studies/zajel" }],
    },
    guide: {
      text: "What website maintenance costs in India, provider by provider, is in our maintenance guide.",
      links: [{ text: "our maintenance guide", href: "/blog/website-maintenance-cost-india" }],
    },
    services: ["web-development", "custom-software-development", "it-support"],
  },
];

const FAQS: FAQItem[] = [
  {
    question: "Do your prices include GST or VAT?",
    answer:
      "No. Indian prices are before 18% GST, and Gulf prices are before VAT where it applies; a VAT-registered UAE business usually accounts for the VAT itself under the reverse charge, as our outsourcing guide explains.",
    link: { text: "our outsourcing guide", href: "/blog/outsource-software-development-india-uae" },
    informational: true,
  },
  // a pitch answer: no FAQ markup (Critic, proof 15)
  {
    question: "Is there anything cheaper than your starting price?",
    answer:
      "Not from us: the starting price is the smallest scope we'd sell. Template sites elsewhere start lower, and our cost guide shows what each kind of site costs and what you give up.",
    link: { text: "our cost guide", href: "/blog/website-development-cost-kerala" },
  },
];

/** The hero's "at a glance" rows: each IT service's lead "from" price (prices.ts LEAD_PRICE) and the section it sits in */
const GLANCE: { slug: ServiceSlug; label: string; section: string }[] = [
  { slug: "web-development", label: "Websites", section: "websites" },
  { slug: "ecommerce-development", label: "Online stores", section: "stores-and-apps" },
  // "Custom software", never "Web apps": its lead price is the internal tool (₹2 lakh); a web app or portal starts at ₹4 lakh
  { slug: "custom-software-development", label: "Custom software", section: "stores-and-apps" },
  { slug: "app-development", label: "Mobile apps", section: "stores-and-apps" },
  { slug: "crm-development", label: "CRMs", section: "crm-and-erp" },
  { slug: "erp-development", label: "ERPs", section: "crm-and-erp" },
  { slug: "ai-automation", label: "AI automation", section: "ai-automation" },
  { slug: "it-support", label: "IT support", section: "care-and-support" },
];

/**
 * The hero's right column: where each kind of build starts, each row a jump to its table. Phones (below sm;
 * push 25 round 1, MOBILE-DESIGN-PLAN §3.3): a two-column mini grid, the label over the price, so the eight
 * rows take four lines; from sm, one row each, the label left and the price right
 */
function Glance() {
  return (
    <aside aria-label="Starting prices at a glance" className="rounded-[8px] p-5 sm:p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
      <p className="text-[0.8125rem] font-semibold">At a glance, before tax</p>
      <ul className="mt-3 border-t border-[#0b0d12]/20 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-5 sm:mt-5">
        {GLANCE.map((g) => {
          const id = LEAD_PRICE[g.slug];
          return id ? (
            <li key={g.slug} className="border-b border-[#0b0d12]/20">
              <a
                href={`#${g.section}`}
                className="flex min-h-12 items-baseline justify-between gap-4 py-3 hover:underline max-sm:min-h-11 max-sm:flex-col max-sm:items-start max-sm:justify-center max-sm:gap-0.5 max-sm:py-2"
              >
                <span className="text-[0.875rem] text-[#0b0d12]/75 max-sm:text-[0.8125rem]">{g.label}</span>
                <span className="text-right text-[1rem] font-semibold leading-snug tracking-[-0.01em] max-sm:text-left">{fromLine(id, ["in"])}</span>
              </a>
            </li>
          ) : null;
        })}
      </ul>
    </aside>
  );
}

/** A service page this page may link: it exists and is open to search */
function listed(slug: ServiceSlug) {
  const s = getService(slug);
  return s && serviceIndexable(s) ? s : undefined;
}

/** A section's second paragraphs (the Gulf note, the proof and guide line, the tax line): 15 px on phones, under the 17 px lead */
const P = "max-w-[68ch] text-[1rem] leading-relaxed text-fg-2 max-sm:text-[0.9375rem] max-sm:leading-[1.55]";

function ServiceLinks({ slugs }: { slugs: readonly ServiceSlug[] }) {
  const open = slugs.map(listed).filter((s): s is NonNullable<ReturnType<typeof listed>> => Boolean(s));
  if (!open.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-x-4 sm:mt-5 sm:gap-x-6">
      {open.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/services/${s.slug}`}
            className="group/lk inline-flex min-h-11 items-center gap-1.5 text-[1rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
          >
            {s.name}
            <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/lk:translate-x-1">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Phones: a tighter rhythm than section-y-tight (1.5 rem a side; the hairline rule marks each section), so the page holds
 * MOBILE-DESIGN-PLAN §3.3's inner-page ceiling and every section its 1.3 screens at 390 (push 25 rounds 1 and 2)
 */
const SECTION = "container-x section-y-tight max-sm:py-6";
const RULE = "border-t border-line pt-6 sm:pt-8 md:pt-10";

/**
 * The "Two ways to pay" block: an H3 and one paragraph, then the section's notes (the note on Odanta). Phones fold
 * it all behind the block's own row (the words stay in the HTML, and find-in-page opens it); from sm it is always
 * open and the row reads as a plain heading, the notes a paragraph apart as they were when they stood under it
 */
function TwoWays({ notes }: { notes?: Copy[] }) {
  return (
    <Disclosure
      id="two-ways-to-pay"
      summary="Two ways to pay"
      headingAs="h3"
      openFrom="sm"
      className="scroll-mt-[calc(var(--nav-h)+1rem)] max-sm:border-t sm:border-b-0"
      summaryClassName="text-h4 font-semibold sm:min-h-0 sm:py-0"
      contentClassName="pb-4 sm:pb-0 sm:pt-2"
    >
      <p className={P}>
        <MultiLinkedText text={TWO_WAYS.text} links={TWO_WAYS.links} />
      </p>
      {notes?.map((n) => (
        <p key={n.text} className={`${P} mt-4`}>
          <MultiLinkedText text={n.text} links={n.links} />
        </p>
      ))}
    </Disclosure>
  );
}

function PriceSection({ s }: { s: Section }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-title`} className={`${SECTION} scroll-mt-[calc(var(--nav-h)+1rem)]`}>
      <div className={RULE}>
        <div className="grid gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-16">
          <h2 id={`${s.id}-title`} className="text-h2 text-fg lg:col-span-5">
            {s.h2}
          </h2>
          <div className="flex flex-col gap-4 lg:col-span-7 lg:pt-2">
            <p className="text-lead text-fg-2">
              <MultiLinkedText text={s.lead.text} links={s.lead.links} />
            </p>
            {/* with the block, the section's notes go inside its row (folded on phones); alone, they stand here */}
            {s.twoWays ? (
              <TwoWays notes={s.notes} />
            ) : (
              s.notes?.map((n) => (
                <p key={n.text} className={P}>
                  <MultiLinkedText text={n.text} links={n.links} />
                </p>
              ))
            )}
          </div>
        </div>
        {s.ids && (
          <PriceTable
            ids={s.ids}
            caption={s.caption ?? s.h2}
            saudiNote={s.saudiNote}
            noteId={s.saudiNote?.length ? `${s.id}-saudi-note` : undefined}
            className="mt-5 sm:mt-6 md:mt-10"
          />
        )}
        {/* the proof line and the cost guide's sentence, one paragraph */}
        {(s.proof || s.guide) && (
          <p className={`${P} mt-5 sm:mt-6 md:mt-8`}>
            {s.proof && (
              <>
                <span className="text-fg">{PROOF_LEAD}</span> <MultiLinkedText text={s.proof.text} links={s.proof.links} />
              </>
            )}
            {s.proof && s.guide && " "}
            {s.guide && <MultiLinkedText text={s.guide.text} links={s.guide.links} />}
          </p>
        )}
        {s.services && <ServiceLinks slugs={s.services} />}
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingJsonLd({ name: PRICING_TITLE, description: PRICING_DESCRIPTION, listed })} />

      <PageHero
        crumbs={[{ name: "Prices", path: PATH }]}
        eyebrow="Prices · Build"
        title={["Prices."]}
        kicker={PRICING_H1}
        size="l"
        summary={<p>{CAPSULE}</p>}
        aside={<Glance />}
        actions={
          <>
            <Button href="/contact?need=build" size="lg" arrow>
              Get a written quote
            </Button>
            <Button href={whatsappHref("a price for a project")} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
          </>
        }
      />

      {SECTIONS.map((s) => (
        <PriceSection key={s.id} s={s} />
      ))}

      <section id="billed-separately" aria-labelledby="billed-separately-title" className={SECTION}>
        <div className={`${RULE} grid gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-16`}>
          <h2 id="billed-separately-title" className="text-h2 text-fg lg:col-span-5">
            What&rsquo;s billed separately, in your name?
          </h2>
          <div className="flex flex-col gap-4 lg:col-span-7 lg:pt-2">
            <p className="text-lead text-fg-2">{AT_COST}</p>
            <p className={P}>Every price is before tax: {TAX_LINE}. Your exact price comes in a written quote after a call.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-faq-title" className="container-x section-y">
        <div className="grid gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <h2 id="pricing-faq-title" className="text-display-l text-fg lg:col-span-5" data-lint-h2="skip">
            Questions, <span className="text-fg-3">answered.</span>
          </h2>
          <div className="min-w-0 lg:col-span-7">
            <FAQ items={FAQS} />
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Get a quote"
        title="Tell us what you need built."
        lead="Send the scope, a screenshot of what you use today or a voice note. A strategist replies within one working day, and your exact price comes in a written quote after a short call."
        whatsappTopic="a price for a project"
        contactHref="/contact?need=build"
      />
    </>
  );
}
