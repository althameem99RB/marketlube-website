/**
 * /proposals: the hub of the software we design and build, and the long
 * answer to "why this team" (SEO release 1, 12 Oct 2026;
 * docs/research/product-seo-pages-2026-10-11/plan.md 4.1.2 and 4.2.3).
 * It was a list of cards with 209 words; our own rule says the hub is never
 * a thin page. It has no search phrase of its own and must not compete with
 * /services/erp-development for "custom erp" searches: it is the browseable
 * top of the set (the footer's "All designs").
 *
 * What only this page carries, in order: the designs, each a card with its
 * price and what it covers; why we publish the design and the price before
 * anyone pays; how it works, in six steps; the long "built before" table
 * for all four designs; and the list of what is new to us, first in all of
 * them and then in the designs a line names.
 *
 * Honesty (plan 4.2; strengths.md 2.1, 3.5 and 4.1): no customer runs any
 * of these designs, and the page says so in its first paragraph. Proof is
 * software our own team built and runs, by link: Xale CRM (made by Xale
 * Private Limited, built by the team behind Marketlube; its AI only in
 * xale.in's approved words, AG-P1, AG-P6 and AG-P14 with AG-P15 beside it,
 * docs/research/ai-agents-2026-10-09/proof.md) and the ERP ReelsBuddy runs
 * on (a Marketlube company; its dashboard counts as its case study prints
 * them, read 28 Sep 2026). No client is named, and buyers never are. The
 * cards say "designs", never "Marketlube products" (the own-brand lint).
 *
 * Every figure prints from the registry: an open design's "from" price from
 * src/content/prices.ts through marketsLine, a client's quote from its own
 * content. Nothing is typed, so the hub cannot disagree with a design's own
 * page. The counts in the copy ("four designs", "seven currencies") are
 * read from the registry too.
 *
 * It stays noindex and out of the sitemaps until it lists PROPOSAL_HUB_MIN
 * (3) proposals; src/lib/indexable.ts reads the same switch
 * (proposalHubIndexable). Schema: CollectionPage with the designs as its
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
import { HUB_DESCRIPTION, HUB_H1, HUB_TITLE, hubKicker } from "./_lib/hub-copy";
import { coverageCountsLine } from "./_lib/proposal-prices";
import { artFor, svgDataUri } from "./_lib/proposal-art";

const PATH = "/proposals";
/** The title (55, absolute), the description (160) and the H1, in the plan's exact words: ./_lib/hub-copy.ts */
const TITLE = HUB_TITLE;
const DESCRIPTION = HUB_DESCRIPTION;

/** "four", read from the registry, so the copy never disagrees with the cards under it */
const COUNT = countWord(proposals.length);
const Count = COUNT.charAt(0).toUpperCase() + COUNT.slice(1);
const open = proposals.filter(isOpenProposal);
/** The currencies an open design's price prints in ("seven": India and the six Gulf states) */
const currencies = open.length ? countWord(marketsFor(open[0].prices.core).length) : "";

/** "Odanta", "Odanta and Tailora", "Odanta, Tailora and Lintora": names in the order the designs were made (the registry runs newest first) */
function names(list: readonly Proposal[]): string {
  const n = [...list].reverse().map((p) => p.productName);
  return n.length < 3 ? n.join(" and ") : `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}`;
}
/** The open designs that offer an AI add-on priced by this row of prices.ts: the assistant on a company's own data, the voice agent */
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

/** A card's label in the buyer's words (the footer's own: "Construction ERP software"), by the design's path */
const navLabels = new Map(proposalNav().links.map((l) => [l.href, l.label]));

/** The facts a card prints under its name, each from the design's own content: its price, what the core covers, its dates, who runs it */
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
const mayLink = (href: string) => {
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

/**
 * "Built before", for all four designs (plan 4.2.2; strengths.md 2.1). Each line is in the published words of the
 * case study it links (Xale's four feature lines are its "Control & reporting" list, word for word; ReelsBuddy's counts
 * are its dashboard's, read 28 Sep 2026) or of xale.in (the two AI lines: AG-P1 with AG-P6, and AG-P14 always with
 * AG-P15). ZAJEL is left out: its card belongs to SafarDesk's and Odanta's pages only.
 */
const BUILT: { part: string; built: string; check: { label: string; href: string }[] }[] = [
  {
    part: "Leads, follow-ups and sales",
    built: "ReelsBuddy's ERP: leads and sales. Its dashboard showed 5,408 leads handled on 28 September 2026. Xale CRM: each staff role has its own follow-ups.",
    check: [REELSBUDDY, XALE],
  },
  {
    part: "A board that moves work between teams",
    built: "ReelsBuddy's ERP: the production board, with 423 cards on it on 28 September 2026.",
    check: [REELSBUDDY],
  },
  {
    part: "Accounts",
    built: "ReelsBuddy's ERP: accounts and auditing. The invoicing we have built so far runs in India.",
    check: [REELSBUDDY, { label: "ERP development", href: "/services/erp-development" }],
  },
  {
    part: "HR and hiring",
    built: "ReelsBuddy's ERP: HR and hiring. It had handled 706 job applications by 28 September 2026.",
    check: [REELSBUDDY],
  },
  {
    part: "Reports",
    built: "ReelsBuddy's ERP: reports. Xale CRM: a report builder where every number opens the leads behind it.",
    check: [REELSBUDDY, XALE],
  },
  { part: "Roles and access", built: "Xale CRM: five-level access per stage, branch and field.", check: [XALE] },
  { part: "A portal for your own customers", built: "Xale CRM: a student portal to follow each application.", check: [XALE] },
  { part: "Reminders and rules, with a log", built: "Xale CRM: 26 automation actions, retried and logged in plain English.", check: [XALE] },
  // the two AI rows name the designs that offer the add-on, read from each design's own AI blocks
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

/** The designs with a payroll module of their own (a module block that names payroll), read from each design's needs */
const withPayroll = proposals.filter((p) => p.needs.some((n) => /payroll/i.test(n.module)));

/** What is new to us in all four designs (strengths.md 3.5 and the "never done by us" lists of 3.1 to 3.4) */
const NEW_FOR_ALL: string[] = [
  "A customer. No company runs any of these designs yet, so there are no users, results, ratings or reviews to show you.",
  "The running system. What exists for each design is its sample screens, its scope and its price. The working system is built when you order it.",
  `Software for these ${COUNT} trades. What our team has built and runs is for other work: sales, production, accounts, HR and hiring for a video company, and a CRM for study abroad consultancies and academies. The dental chart, the kennel map, the BOQ and the bus fee ledger would each be new.`,
  "Arabic screens.",
  "Hosting inside a Gulf country, and a link to any Gulf government or insurance system.",
];

/**
 * What is new to us in some of the designs only, each line naming the designs it is true of (read from the registry,
 * never typed): the AI phone call a rule starts is an add-on to the designs with a voice agent, and Lintora's page says
 * it makes no AI phone calls; payroll is a module in two designs, and the other two have no payroll module (Odanta's
 * coverage table lists it under "later").
 */
const NEW_FOR_SOME: string[] = [
  ...(withVoice.length ? [`In ${names(withVoice)}, an AI phone call that a rule starts. Xale's telecaller is a call a person starts on one student.`] : []),
  ...(withPayroll.length ? [`In ${names(withPayroll)}, payroll. No past payroll work of ours is published.`] : []),
];

/** How it works: the design, your changes, the walk-through, the build, your test, the second payment (plan 4.2.3) */
const STEPS: { title: string; body: string }[] = [
  { title: "The design", body: "Open a design's page. Click through its sample screens, read its scope and see its starting price. You sign nothing, and you do not need a call." },
  { title: "Your changes", body: "Tell us how your company works: your forms, your lists and your approval steps. We set the design up around them, and a written quote fixes your own price." },
  { title: "The walk-through", body: "See the design on a 20-minute call, or at our office in HiLITE Business Park, Calicut, before you pay anything." },
  { title: "The build", body: "You pay half to start. A first working draft reaches you early, for your team to click through, and the full build follows. Each design's page gives its own dates." },
  { title: "Your test", body: "Your own team tests the system with your own records before it goes live." },
  { title: "The second payment", body: "The other half is due on completion and testing approval. You can export your data at any time." },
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
            scope and its price, and then build it to order for each company. No customer runs any of these {COUNT} designs yet. Each page shows what
            you would get.
          </p>
        }
        actions={
          <>
            <Button href="#designs" size="lg" arrow>
              See the {COUNT} designs
            </Button>
            <Button href={whatsappHref("a 20-minute walk-through of one of your software designs")} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> Ask for a walk-through
              </span>
            </Button>
          </>
        }
      />

      {/* the designs: one card each, newest first, with its price and what it covers from its own content */}
      <section id="designs" aria-labelledby="designs-title" className={`${SECTION} scroll-mt-[calc(var(--nav-h)+1rem)]`}>
        <div className={RULE}>
          <h2 id="designs-title" className="text-h2 text-fg">
            {Count} designs, each on its own page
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
            We would rather you saw everything before you pay anything. So each design has a page of its own, with sample screens you can click through,
            every part of the scope, the timeline and the starting price.
          </p>
          <p className={P}>
            It keeps us honest too. The screens use made-up data: they show a design, not a running system.
            {open.length
              ? ` ${names(open)} each count what is in the core build, what is an add-on and what comes later. And each of them says in its first lines that no customer runs it yet.`
              : ""}
          </p>
          <p className={P}>
            The price you see is a starting price, before tax, and your written quote fixes your own.
            {currencies ? ` ${names(open)} print it in ${currencies} currencies, for India and the six Gulf states.` : ""}
            {quotes.length ? ` ${names(quotes)} is one buyer's quote, in rupees.` : ""}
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

      <Block id="built-before" title="Who builds it: what our team has built before" wide>
        <div className="flex flex-col gap-4">
          <p className="max-w-[62ch] text-pretty text-lead text-fg">
            None of these designs is a running system yet, so judge us on software our own team built and runs.
          </p>
          <p className={P}>
            Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube. ReelsBuddy, a Marketlube company, runs its sales, production,
            HR and accounts on an ERP we built. The table takes the parts these designs share and shows where we have built each one once.
          </p>
        </div>
        {/* explicit roles: below md the rows are blocks, and some browsers drop a table's semantics with its display */}
        <table role="table" className="mt-6 w-full border-collapse text-left max-md:block sm:mt-8">
          <caption className="sr-only">The parts these designs share, what our team has built that does each, and where you can check it</caption>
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
                Built before by our team
              </th>
              <th role="columnheader" scope="col" className={TH}>
                Where you can check
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-md:block">
            {BUILT.map((row) => {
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
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className={INLINE}>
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
        <p className="mt-6 max-w-[78ch] border-l-2 border-line-3 pl-4 text-[0.9375rem] leading-relaxed text-fg-2">
          ReelsBuddy&apos;s ERP is private. Its case study shows screens from the live system with names blurred, and the system itself is not open to
          visitors. Xale is a product you can open at xale.in.
        </p>
      </Block>

      <Block id="new-for-us" title="New for us: what we have not built before">
        <p className={P}>
          You should know this before you ask for a quote. The following would be new work for us. The first {countWord(NEW_FOR_ALL.length)} are true
          of all {COUNT} designs.
          {NEW_FOR_SOME.length > 1
            ? ` The last ${countWord(NEW_FOR_SOME.length)} are true of the designs they name.`
            : NEW_FOR_SOME.length
              ? " The last one is true of the designs it names."
              : ""}
        </p>
        <ul className="mt-5 border-t border-line">
          {[...NEW_FOR_ALL, ...NEW_FOR_SOME].map((line) => (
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
        eyebrow="See a design"
        title="Ask for a walk-through."
        lead="Tell us which design fits your business. We show it to you on a 20-minute call, or at our office in Calicut, before you pay anything."
        whatsappTopic="a 20-minute walk-through of one of your software designs"
        contactHref="/contact?need=build"
      />
    </>
  );
}
