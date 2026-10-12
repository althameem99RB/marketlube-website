/**
 * /proposals: the hub of the software we design and build, and the long
 * answer to "why this team" (SEO release 1, 12 Oct 2026;
 * docs/research/product-seo-pages-2026-10-11/plan.md 4.1.2 and 4.2.3).
 * It was a list of cards with 209 words; our own rule says the hub is never
 * a thin page. It has no search phrase of its own and must not compete with
 * /services/erp-development for "custom erp" searches: it is the browseable
 * top of the set (the footer's "All designs").
 *
 * What only this page carries, in order: the four products, each a card
 * with its price and what it covers; why we publish the design and the price
 * before anyone pays; how it works, in six steps; who builds it, as two
 * tables (what the Xale platform already has, and what our team has built
 * once elsewhere); and what is added for each product on top of the
 * platform, first in all of them and then in the products a line names.
 *
 * Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12/
 * plan.md 2.2, 2.3 and 4.8, narrative.md 3.6, links.md): all four are made
 * on the Xale platform, a claim the founder reports and xale.in does not
 * publish yet, so its first use carries "reported by our team". The
 * platform exists and runs today, as xale.in describes it; each product's
 * own modules are configured and added for each customer in its go-live
 * weeks; no customer runs any of the four. The page never says that only a
 * design exists, and never that a product's own module runs anywhere.
 * ReelsBuddy's ERP is our team's other work, never "the platform", so it has
 * a table of its own. Three links to xale.in, one per target: the platform
 * (the first paragraph's line), its assistant's page and its voice agent's
 * page. The Xale case study's chapter is the story's home, linked once.
 * The title and the description are SEO release 1's and are held; the H1's
 * lighter line says "ready products on the Xale platform" (the founder's
 * decision, 12 Oct 2026), and the label follows in the first paragraph:
 * ./_lib/hub-copy.ts says why.
 *
 * Honesty (plan 4.2; strengths.md 2.1, 3.5 and 4.1): no customer runs any
 * of the four, and the page says so in its first paragraph. Proof is
 * the platform and software our own team built and runs, by link: Xale CRM
 * (made by Xale Private Limited, built by the team behind Marketlube; its
 * AI only in xale.in's approved words, AG-P1, AG-P6 and AG-P14 with AG-P15
 * beside it, docs/research/ai-agents-2026-10-09/proof.md) and the ERP
 * ReelsBuddy runs on (a Marketlube company; its dashboard counts as its
 * case study prints them, read 28 Sep 2026). No client is named, and buyers
 * never are. Never "Marketlube products" (the own-brand lint).
 *
 * The review of 12 Oct 2026: the H1 says "four ready products", so the body
 * says "products" too (it said "designs", and "build it to order"). The four
 * are set up for each company, and "design" stays only where it means what
 * a buyer looks at: "we design software", "we publish the design and the
 * price", and the walk-through, which shows the design. The anchors keep
 * their ids ("designs", "built-before", "new-for-us"), so no link breaks.
 * The first line of what is added says "No customer yet", and Xale's own
 * buyers are named as xale.in/industries lists them.
 *
 * The founder, 13 Oct 2026. Hosting: "Who builds it" says in one sentence
 * that the platform is hosted on Amazon Web Services (AWS), "reported by our
 * team", with xale.in/platform's words on the workspace and the hourly
 * backup (read 13 Oct 2026). No region, no city and no promise of uptime.
 * Hosting inside a Gulf country is added for a build, we have set up none
 * yet, and the quote confirms it in writing before a buyer signs. Price: the
 * two ways to pay keep their words and carry no figure, and one sentence
 * says enterprise custom deployment and enterprise pricing are on request.
 * A value in braces that is followed by words on the same line is followed
 * by an explicit {" "}: the build dropped that space once ("All fourare
 * made on the Xale platform").
 *
 * Every figure prints from the registry: an open product's "from" price from
 * src/content/prices.ts through marketsLine, a client's quote from its own
 * content. Nothing is typed, so the hub cannot disagree with a product's own
 * page. The counts in the copy ("four products", "seven currencies") are
 * read from the registry too.
 *
 * It stays noindex and out of the sitemaps until it lists PROPOSAL_HUB_MIN
 * (3) proposals; src/lib/indexable.ts reads the same switch
 * (proposalHubIndexable). Schema: CollectionPage with the four pages as its
 * ItemList, BreadcrumbList via the crumbs; no Offers. Server-rendered, no
 * client JavaScript of its own.
 */
import { Fragment } from "react";
import Link from "@/components/ui/IntentLink";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { isOpenProposal, proposalHubIndexable, proposalListName, proposalNav, proposalPath, proposalPhrase, proposals } from "@/content/proposals";
import type { Proposal } from "@/content/proposals/types";
import { TAX_LINE } from "@/content/prices";
import { getService } from "@/content/services";
import { serviceIndexable } from "@/lib/gates";
import { countWord, marketsFor, marketsLine } from "@/lib/price";
import { buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { outsideLinkProps, XALE_PLATFORM } from "@/lib/xale-links";
import { HUB_DESCRIPTION, HUB_H1, HUB_TITLE, hubKicker } from "./_lib/hub-copy";
import { coverageCountsLine } from "./_lib/proposal-prices";
import { artFor, svgDataUri } from "./_lib/proposal-art";

const PATH = "/proposals";
/** The title (55, absolute) and the description (160), in the product SEO plan's exact words, and the H1: ./_lib/hub-copy.ts */
const TITLE = HUB_TITLE;
const DESCRIPTION = HUB_DESCRIPTION;

/** "four", read from the registry, so the copy never disagrees with the cards under it */
const COUNT = countWord(proposals.length);
const Count = COUNT.charAt(0).toUpperCase() + COUNT.slice(1);
const open = proposals.filter(isOpenProposal);
/** The currencies an open product's price prints in ("seven": India and the six Gulf states) */
const currencies = open.length ? countWord(marketsFor(open[0].prices.core).length) : "";

/** "Odanta", "Odanta and Tailora", "Odanta, Tailora and Lintora": names in the order the products were made (the registry runs newest first) */
function names(list: readonly Proposal[]): string {
  const n = [...list].reverse().map((p) => p.productName);
  return n.length < 3 ? n.join(" and ") : `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}`;
}
/** The open products that offer an AI add-on priced by this row of prices.ts: the assistant on a company's own data, the voice agent */
const offering = (id: string) => open.filter((p) => p.ai.blocks.some((b) => (b.priceIds as readonly string[] | undefined)?.includes(id)));
const withAssistant = offering("ai-assistant");
const withVoice = offering("ai-voice");
const quotes = proposals.filter((p) => !isOpenProposal(p));

/** A card's tile: an open proposal's lockup on its accent, or the product's name on lime, as the first proposal shipped; shallower from md, where two cards share a row */
function Tile({ p }: { p: Proposal }) {
  const art = p.kind === "open" ? artFor(p.slug) : undefined;
  if (p.kind === "open" && art)
    return (
      <span className="flex aspect-[16/9] items-end p-5 sm:p-6 md:aspect-[5/2]" style={{ backgroundColor: p.brand.colors.accent }}>
        {/* the lockup in the accent's ink; the card's heading names the product, so the picture is decorative */}
        {/* eslint-disable-next-line @next/next/no-img-element -- an inline SVG data URI, nothing to optimise */}
        <img src={svgDataUri(art.onAccent)} alt="" width={Math.round(48 * art.ratio)} height={48} className="h-12 w-auto" />
      </span>
    );
  return (
    <span className="flex aspect-[16/9] items-end bg-[#c6f432] p-5 text-[#0b0d12] sm:p-6 md:aspect-[5/2]">
      <span className="text-[clamp(2rem,1.6rem+1.6vw,3rem)] font-semibold leading-none tracking-[-0.05em]">{p.productName}</span>
    </span>
  );
}

/** A card's label in the buyer's words (the footer's own: "Construction ERP software"), by the product's path */
const navLabels = new Map(proposalNav().links.map((l) => [l.href, l.label]));

/** The facts a card prints under its name, each from the product's own content: its price, what the core covers, its dates, who runs it */
function cardFacts(p: Proposal): { label: string; value: string }[] {
  const glance = (label: string) => p.atAGlance.find((x) => x.label === label)?.value;
  if (isOpenProposal(p))
    return [
      // the core's "from" figure in every market it prints in, never typed
      { label: "Price", value: `From ${marketsLine(p.prices.core)}, ${TAX_LINE}` },
      { label: "The core build", value: coverageCountsLine(p.coverage.counts) },
      ...(glance("Go-live") ? [{ label: "Go-live", value: glance("Go-live") as string }] : []),
      // the page's own first words: no one runs it yet
      { label: "Who runs it", value: p.honesty.split(/(?<=\.)\s/)[0] },
    ];
  return [
    { label: "Price", value: `${p.price.total} in total: a quote for one buyer, valid until ${p.validUntil}` },
    { label: "Made for", value: p.preparedFor },
    ...(glance("Delivery") ? [{ label: "Delivery", value: glance("Delivery") as string }] : []),
  ];
}

/** A page this hub may link: a case study the live site may link, a service page open to search */
const mayLink = (link: string) => {
  // a chapter of a case study ("/case-studies/xale#built-on-xale") may be linked while its case study may
  const href = link.split("#")[0];
  const cs = /^\/case-studies\/([^/?#]+)$/.exec(href);
  if (cs) return isCaseStudyLinkable(cs[1]);
  const sv = /^\/services\/([^/?#]+)$/.exec(href);
  if (sv) {
    const s = getService(sv[1]);
    return Boolean(s && serviceIndexable(s));
  }
  return true;
};

const REELSBUDDY = { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" };
const XALE = { label: "Xale case study", href: "/case-studies/xale" };
/** The story's home: the Xale case study's chapter on the platform and what we build on it (xale-platform plan 4.1) */
const CHAPTER = "/case-studies/xale#built-on-xale";

type BuiltRow = { part: string; built: string; check: { label: string; href: string }[] };

/**
 * "On the Xale platform already", for all four products (the Xale platform release; plan 4.2.2 and strengths.md 2.1
 * for the lines). Each line is in the published words of xale.in (the workspace line: xale.in/platform, read 12 Oct
 * 2026; the two AI lines: AG-P1 with AG-P6, and AG-P14 always with AG-P15) or of the Xale case study it links (its
 * "Control & reporting" list, word for word). The product pages print the same sentences in their own section E.
 */
const ON_PLATFORM: BuiltRow[] = [
  {
    part: "A workspace for each company alone",
    built: "The Xale platform keeps each workspace to itself, with backups and exports, as xale.in describes it.",
    check: [{ label: "The platform chapter", href: CHAPTER }],
  },
  { part: "Follow-ups for each role", built: "Xale CRM: each staff role has its own follow-ups.", check: [XALE] },
  { part: "Reports", built: "Xale CRM: a report builder where every number opens the leads behind it.", check: [XALE] },
  { part: "Roles and access", built: "Xale CRM: five-level access per stage, branch and field.", check: [XALE] },
  { part: "A portal for your own customers", built: "Xale CRM: a student portal to follow each application.", check: [XALE] },
  { part: "Reminders and rules, with a log", built: "Xale CRM: 26 automation actions, retried and logged in plain English.", check: [XALE] },
  // the two AI rows name the products that offer the add-on, read from each product's own AI blocks
  ...(withAssistant.length
    ? [
        {
          part: `An assistant on your own data (an add-on to ${names(withAssistant)})`,
          built:
            "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it. Each answer shows what it looked up and the filters it used, so a number can be checked.",
          check: [{ label: "xale.in/ai-crm", href: "https://www.xale.in/ai-crm" }],
        },
      ]
    : []),
  ...(withVoice.length
    ? [
        {
          part: `A voice agent in English or Malayalam (an add-on to ${names(withVoice)})`,
          built:
            "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it. Someone on the team opens it on one student and hands the phone over. In xale.in's words, 'It is a call with that person, not a list being dialled.'",
          check: [{ label: "xale.in/ai-telecaller", href: "https://www.xale.in/ai-telecaller" }],
        },
      ]
    : []),
];

/**
 * "Also built by our team": the ERP ReelsBuddy runs on, in its case study's published words (its counts are its
 * dashboard's, read 28 Sep 2026). It is our team's other work and is never called the platform: whether it runs on
 * Xale is the founder's to say (xale-platform plan, section 11 item 4). ZAJEL is left out: its card belongs to
 * SafarDesk's and Odanta's pages only.
 */
const BY_OUR_TEAM: BuiltRow[] = [
  { part: "Leads and sales", built: "ReelsBuddy's ERP: leads and sales. Its dashboard showed 5,408 leads handled on 28 September 2026.", check: [REELSBUDDY] },
  { part: "A board that moves work between teams", built: "ReelsBuddy's ERP: the production board, with 423 cards on it on 28 September 2026.", check: [REELSBUDDY] },
  {
    part: "Accounts",
    built: "ReelsBuddy's ERP: accounts and auditing. The invoicing we have built so far runs in India.",
    check: [REELSBUDDY, { label: "ERP development", href: "/services/erp-development" }],
  },
  { part: "HR and hiring", built: "ReelsBuddy's ERP: HR and hiring. It had handled 706 job applications by 28 September 2026.", check: [REELSBUDDY] },
];

/** The products with a payroll module of their own (a module block that names payroll), read from each product's needs */
const withPayroll = proposals.filter((p) => p.needs.some((n) => /payroll/i.test(n.module)));

/**
 * What is added for each product on top of the platform, true of all four (the Xale platform release; strengths.md 3.5
 * for the facts). The first line is the status every page keeps: no customer yet. No line says that only a design
 * exists, and none says a product's own module runs anywhere
 */
const ADDED_FOR_ALL: string[] = [
  `No customer yet. No company runs any of the ${COUNT}, so there are no users, results, ratings or reviews to show you.`,
  "Your own system. The platform runs today, and each product's own modules are configured and added for your company in its go-live weeks. The screens on its page are samples with made-up data.",
  // Xale's own buyers as xale.in/industries lists them (read 12 Oct 2026): the three it is sold to, and its other templates
  `The modules of these ${COUNT} trades. The dental chart, the kennel map, the BOQ and the bus fee ledger are each product's own, set up on the platform, and no customer runs them yet. Xale itself is sold on xale.in to study abroad consultancies, academies and colleges, with templates for manpower, travel and video production teams too.`,
  "Arabic screens, added for your build.",
  // the founder, 13 Oct 2026: no hosting inside a country exists yet either, and the quote confirms it in writing
  "Hosting inside a Gulf country, and a link to any Gulf government or insurance system, added for your build. We have set up none and connected to none yet. Hosting inside your country is confirmed in your quote, in writing, before you sign.",
];

/**
 * What is added in some of the products only, each line naming the products it is true of (read from the registry,
 * never typed): the AI phone call a rule starts is an add-on to the products with a voice agent, and Lintora's page
 * says it makes no AI phone calls; payroll is a module in two products, and the other two have no payroll module
 * (Odanta's coverage table lists it under "later").
 */
const ADDED_FOR_SOME: string[] = [
  ...(withVoice.length ? [`In ${names(withVoice)}, an AI phone call that a rule starts, added on top of the platform. Xale's telecaller is a call a person starts on one student.`] : []),
  ...(withPayroll.length ? [`In ${names(withPayroll)}, payroll, added on top of the platform. No past payroll work of ours is published.`] : []),
];

/**
 * How it works: the product's page, your changes, the walk-through, the build, your test, the second payment (plan
 * 4.2.3). The walk-through shows the design (the sample screens), as each product's page says in the same words
 */
const STEPS: { title: string; body: string }[] = [
  { title: "The product", body: "Open a product's page. Click through its sample screens, read its scope and see its starting price. You sign nothing, and you do not need a call." },
  { title: "Your changes", body: "Tell us how your company works: your forms, your lists and your approval steps. We set the product up around them, and a written quote fixes your own price." },
  { title: "The walk-through", body: "See the design on a 20-minute call, or at our office in HiLITE Business Park, Calicut, before you pay anything." },
  { title: "The build", body: "You pay half to start. The platform is there already, so the work is your own modules and settings. A first working draft reaches you early, for your team to click through, and the full build follows. Each product's page gives its own dates." },
  { title: "Your test", body: "Your own team tests the system with your own records before it goes live." },
  { title: "The second payment", body: "The other half is due on completion and testing approval. Your data and your configuration are yours, exportable any time, in a workspace in your company's name." },
];

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, absoluteTitle: true, noindex: !proposalHubIndexable() });

const SECTION = "container-x section-y-tight max-sm:py-7";
const RULE = "border-t border-line pt-6 sm:pt-8 md:pt-10";
const P = "max-w-[62ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2";
const INLINE = "text-fg underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";
const TH = "pb-3 pt-4 pr-5 align-bottom text-[0.75rem] font-medium uppercase leading-snug tracking-[0.1em] text-fg-3";

/** A section with the hub's rule and its H2 beside the content from lg (`wide`: above it) */
function Block({ id, title, wide = false, children }: { id: string; title: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${SECTION} scroll-mt-[calc(var(--nav-h)+1rem)]`}>
      <div className={RULE}>
        <div className={wide ? "grid gap-5 sm:gap-7" : "grid gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-16"}>
          <h2 id={`${id}-title`} className={`text-h2 text-balance text-fg ${wide ? "max-w-[24ch]" : "lg:col-span-5"}`}>
            {title}
          </h2>
          <div className={wide ? "min-w-0" : "min-w-0 lg:col-span-7 lg:pt-2"}>{children}</div>
        </div>
      </div>
    </section>
  );
}

/**
 * One table of the "who builds it" block: a part of the system, what is already built that does it, and where a buyer
 * can check. Explicit roles: below md the rows are blocks, and some browsers drop a table's semantics with its display
 */
function BuiltTable({ caption, builtHead, rows }: { caption: string; builtHead: string; rows: BuiltRow[] }) {
  return (
    <table role="table" className="mt-4 w-full border-collapse text-left max-md:block">
      <caption className="sr-only">{caption}</caption>
      <colgroup className="max-md:hidden">
        <col className="w-[24%]" />
        <col className="w-[52%]" />
        <col className="w-[24%]" />
      </colgroup>
      <thead role="rowgroup" className="max-md:sr-only max-md:block md:border-b md:border-line-2">
        <tr role="row">
          <th role="columnheader" scope="col" className={TH}>
            Part of the system
          </th>
          <th role="columnheader" scope="col" className={TH}>
            {builtHead}
          </th>
          <th role="columnheader" scope="col" className={TH}>
            Where you can check
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block">
        {rows.map((row) => {
          const checks = row.check.filter((l) => mayLink(l.href));
          return (
            <tr key={row.part} role="row" className="border-t border-line max-md:flex max-md:flex-col max-md:gap-2 max-md:py-5">
              <th role="rowheader" scope="row" className="align-top text-[1rem] font-semibold leading-snug text-fg md:py-4 md:pr-5">
                {row.part}
              </th>
              <td role="cell" className="align-top text-[0.9375rem] leading-relaxed text-fg-2 md:py-4 md:pr-5">
                {row.built}
              </td>
              <td role="cell" className="align-top text-[0.9375rem] leading-relaxed text-fg-2 md:py-4">
                {checks.map((l, i) => (
                  <Fragment key={l.href}>
                    {i > 0 && <span aria-hidden> · </span>}
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className={INLINE}>
                        {l.label}
                      </Link>
                    ) : (
                      // a link to xale.in keeps the referrer (rel="noopener"); any other site gets noreferrer too
                      <a href={l.href} {...outsideLinkProps(l.href)} className={INLINE}>
                        {l.label}
                      </a>
                    )}
                  </Fragment>
                ))}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default function ProposalsHub() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          // the product's name once in each item: an H1 that already carries it, at its start or its end, is the name
          items: proposals.map((p) => ({ name: proposalListName(p), path: proposalPath(p.slug) })),
        })}
      />
      <PageHero
        crumbs={[{ name: "Proposals", path: PATH }]}
        eyebrow="Software we build · Build"
        title={[HUB_H1]}
        kicker={hubKicker(COUNT)}
        size="l"
        summary={
          <p>
            Marketlube is a growth partner in Calicut, Kerala. We design software for one kind of business at a time, publish its sample screens, its
            scope and its price, and set it up for each company. All {COUNT}{" "}are made on{" "}
            <a href={XALE_PLATFORM} {...outsideLinkProps(XALE_PLATFORM)} className={INLINE}>
              the Xale platform
            </a>{" "}
            (reported by our team). No customer runs any of the {COUNT}{" "}yet. Each page shows what you would get.
          </p>
        }
        actions={
          <>
            <Button href="#designs" size="lg" arrow>
              See the {COUNT}{" "}products
            </Button>
            <Button href={whatsappHref("a 20-minute walk-through of one of your software products")} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> Ask for a walk-through
              </span>
            </Button>
          </>
        }
      />

      {/* the four products: one card each, newest first, with its price and what it covers from its own content (the section keeps its id, "designs") */}
      <section id="designs" aria-labelledby="designs-title" className={`${SECTION} scroll-mt-[calc(var(--nav-h)+1rem)]`}>
        <div className={RULE}>
          <h2 id="designs-title" className="text-h2 text-fg">
            {Count}{" "}products, each on its own page
          </h2>
          <ul className="mt-6 grid gap-4 sm:mt-8 md:grid-cols-2">
            {proposals.map((p) => (
              <li key={p.slug}>
                <Link
                  href={proposalPath(p.slug)}
                  className="group/card flex h-full flex-col overflow-hidden rounded-media border border-line bg-surface-1 transition-colors duration-hover ease-hover hover:border-line-3"
                >
                  <Tile p={p} />
                  <span className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="text-[0.8125rem] leading-snug text-fg-3">{navLabels.get(proposalPath(p.slug)) ?? p.kicker}</span>
                    <span className="mt-1 text-h4 font-semibold text-fg">{p.productName}</span>
                    <span className="mt-2 text-[1rem] leading-snug text-fg">{proposalPhrase(p)}</span>
                    {p.subtitle && <span className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{p.subtitle}</span>}
                    <span className="mt-4 flex flex-col border-t border-line">
                      {cardFacts(p).map((f) => (
                        <span key={f.label} className="grid gap-0.5 border-b border-line py-3 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
                          <span className="text-[0.8125rem] leading-snug text-fg-3 sm:pt-0.5">{f.label}</span>
                          <span className="text-[0.9375rem] leading-snug text-fg-2">{f.value}</span>
                        </span>
                      ))}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.9375rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] group-hover/card:text-blue-300 group-hover/card:decoration-blue-300">
                      See the screens, scope and price
                      <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/card:translate-x-1">
                        →
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Block id="why" title="Why we publish the design and the price before you pay">
        <div className="flex flex-col gap-4">
          <p className="max-w-[62ch] text-pretty text-lead text-fg">
            We would rather you saw everything before you pay anything. So each product has a page of its own, with sample screens you can click through,
            every part of the scope, the timeline and the starting price.
          </p>
          <p className={P}>
            It keeps us honest too. The screens use made-up data: they are samples, not a customer&apos;s live system.
            {open.length
              ? ` ${names(open)} each count what is in the core build, what is an add-on and what comes later. And each of them says in its first lines that no customer runs it yet.`
              : ""}
          </p>
          <p className={P}>
            The price you see is a starting price, before tax, and your written quote fixes your own. Each is one fee as priced, or a subscription,
            quoted on request.
            {currencies ? ` ${names(open)} print it in ${currencies} currencies, for India and the six Gulf states.` : ""}
            {quotes.length ? ` ${names(quotes)} is one buyer's quote, in rupees.` : ""}
            {" Enterprise custom deployment and enterprise pricing are available on request."}
          </p>
        </div>
      </Block>

      <Block id="how-it-works" title="How it works">
        <ol className="border-t border-line">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex items-start gap-4 border-b border-line py-4 sm:py-5">
              <span aria-hidden className="tnum grid size-9 shrink-0 place-items-center rounded-[6px] bg-[#c6f432] text-[0.9375rem] font-semibold text-[#0b0d12]">
                {i + 1}
              </span>
              <span className="min-w-0 pt-1">
                <span className="block text-[1.0625rem] font-medium leading-snug text-fg md:text-[1.1875rem]">{s.title}</span>
                <span className="mt-1 block max-w-[58ch] text-[1rem] leading-relaxed text-fg-2">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="built-before" title="Who builds it: the Xale platform, and the team that built it" wide>
        <div className="flex flex-col gap-4">
          <p className="max-w-[62ch] text-pretty text-lead text-fg">
            All {COUNT}{" "}are made on the Xale platform (reported by our team). Its workspaces, roles, automations, reports and AI
            exist and run today, as xale.in describes them. Each product&apos;s own modules are
            configured and added for each customer in its go-live weeks, and no customer runs any of the{" "}
            {COUNT}{" "}yet.
          </p>
          <p className={P}>
            The platform is hosted on Amazon Web Services (AWS) (reported by our team); each workspace is kept apart from every other, and the
            database is backed up every hour to off-site storage, as xale.in describes it.
          </p>
          <p className={P}>
            Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube. ReelsBuddy, a Marketlube company, runs its sales, production,
            HR and accounts on an ERP we built. The first table is what the platform already has. The second is what our team has built once
            elsewhere.
            {mayLink(CHAPTER) && (
              <>
                {" "}
                <Link href={CHAPTER} className={INLINE}>
                  How the platform works, and what we build on it
                </Link>{" "}
                is a chapter of the Xale case study.
              </>
            )}
          </p>
        </div>
        <h3 className="mt-8 text-h4 font-semibold text-fg sm:mt-10">On the Xale platform already</h3>
        <BuiltTable
          caption="What the Xale platform already has for the parts these products share, and where you can check it"
          builtHead="What the platform has"
          rows={ON_PLATFORM}
        />
        <h3 className="mt-8 text-h4 font-semibold text-fg sm:mt-10">Also built by our team</h3>
        <BuiltTable
          caption="What our team has built once elsewhere, in the ERP ReelsBuddy runs on, and where you can check it"
          builtHead="Built by our team"
          rows={BY_OUR_TEAM}
        />
        <p className="mt-6 max-w-[78ch] border-l-2 border-line-3 pl-4 text-[0.9375rem] leading-relaxed text-fg-2">
          ReelsBuddy&apos;s ERP is private. Its case study shows screens from the live system with names blurred, and the system itself is not open to
          visitors. Xale is a product you can open at xale.in.
        </p>
      </Block>

      <Block id="new-for-us" title="What is added for each product, on top of the platform">
        <p className={P}>
          You should know this before you ask for a quote. The platform does not cover everything, and no customer runs any of the {COUNT}{" "}yet.
          The first {countWord(ADDED_FOR_ALL.length)}{" "}lines are true of all {COUNT}{" "}products.
          {ADDED_FOR_SOME.length > 1
            ? ` The last ${countWord(ADDED_FOR_SOME.length)} are true of the products they name.`
            : ADDED_FOR_SOME.length
              ? " The last one is true of the products it names."
              : ""}
        </p>
        <ul className="mt-5 border-t border-line">
          {[...ADDED_FOR_ALL, ...ADDED_FOR_SOME].map((line) => (
            <li key={line} className="flex gap-3 border-b border-line py-3.5 text-[1rem] leading-relaxed text-fg-2">
              <span aria-hidden className="mt-[0.6em] size-2 shrink-0 rounded-full border border-fg-3" />
              <span className="max-w-[60ch]">{line}</span>
            </li>
          ))}
        </ul>
        <p className={`${P} mt-5`}>
          We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time.
        </p>
      </Block>

      <CTABand
        eyebrow="See a product"
        title="Ask for a walk-through."
        lead="Tell us which product fits your business. We show it to you on a 20-minute call, or at our office in Calicut, before you pay anything."
        whatsappTopic="a 20-minute walk-through of one of your software products"
        contactHref="/contact?need=build"
      />
    </>
  );
}
