/**
 * /llms.txt — brand summary + key URLs for AI crawlers and answer engines
 * (llmstxt.org format: H1, summary blockquote, H2 link lists). Every link
 * comes from the indexable-URL registry (src/lib/indexable.ts), the same
 * list behind the sitemaps and the SEO lint, so a page below its proof
 * gate (noindexed industries and markets, app development, concept work,
 * ZAJEL until sign-off, the Welt proposal) is never listed. Facts first
 * (SEO-PRACTICES §8): who, where, since when, the founders, the one NAP
 * string, and countable numbers only (ownStats: site.ts's countable stats with the
 * site-wide projects number derived from the portfolio, content/stats.ts).
 * Published posts only, regenerated hourly (src/lib/publish.ts).
 *
 * Push 25: an "IT prices" block, one "from" price per IT service from
 * src/content/prices.ts (LEAD_PRICE, in rupees and dirhams) under the link
 * to /pricing, listed while /pricing is in the registry.
 *
 * Proposals (10 Oct 2026, docs/research/proposals-2026-10-10/plan.md): each
 * published proposal in the registry (src/content/proposals) with its
 * product, the buyer as the page words it (never named) and its price; the
 * /proposals hub only once it is indexable (3 proposals). An open proposal
 * (Odanta, 11 Oct 2026) is a ready product on the Xale platform that no one
 * runs yet (the Xale platform release, 12 Oct 2026: narrative.md 3.6), not a
 * buyer's quote: its line gives its "from" prices in every market
 * (marketsLine, from prices.ts) and says no one runs it yet, never "in
 * total" or "what the buyer asked for".
 * Its public guides (the posts its page links under Related) follow its
 * line, and leave the Insights list, which holds eight posts.
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * narrative.md 3.14, links.md): the entity line among the facts, the same
 * sentence /about prints (XALE_ENTITY_LINE), with its three links to
 * xale.in: the home page, the platform page and Xale's own llms.txt.
 */
import { Article, conceptBuilds } from "@/content/concept-builds";
import { gccWebPages } from "@/content/gcc-web";
import { industryWebPages } from "@/content/industry-web";
import { site, pillars, authors, AUTHOR_KEYS } from "@/content/site";
import { ownStats } from "@/content/stats";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { segmentPath, segments } from "@/content/industries/segments";
import { locations } from "@/content/locations";
import { cityPages } from "@/content/city-pages";
import { realProjects } from "@/content/projects/real";
import { caseStudies } from "@/content/case-studies";
import { brandStudies, brandStudyPath } from "@/content/brand-studies";
import { realStores } from "@/content/showcase/ecommerce";
import { XALE_ENTITY_LINE } from "@/content/company";
import { proposalListName, proposalPath, proposals } from "@/content/proposals";
import { getAllPosts } from "@/lib/blog";
import { indexableUrls } from "@/lib/indexable";
import { SITE_URL } from "@/lib/seo";
import { pageUrl } from "@/lib/page-url";
import { aed, countWord, fromLine, inr, marketsLine } from "@/lib/price";
import { getPrice, LEAD_PRICE, TAX_LINE } from "@/content/prices";
import { XALE_HOME, XALE_ORIGIN, XALE_PLATFORM } from "@/lib/xale-links";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** "Digital marketing …" → "digital marketing …" mid-sentence; an acronym ("AI consultant …") keeps its capitals */
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

export const dynamic = "force-static";
export const revalidate = 3600;

const link = (name: string, path: string, note?: string) =>
  `- [${name}](${pageUrl(path)})${note ? `: ${note}` : ""}`;

/**
 * The entity line as a fact: its first "Xale" links xale.in, then the platform page and Xale's own llms.txt (the
 * build fails if the sentence stops naming Xale that way, so the link is never dropped quietly)
 */
function xaleLine(): string {
  const at = "on Xale";
  if (!XALE_ENTITY_LINE.includes(at)) throw new Error(`llms.txt: the entity line no longer says "${at}"`);
  const sentence = XALE_ENTITY_LINE.replace(at, `on [Xale](${XALE_HOME})`);
  return `- Built on Xale: ${sentence} What the platform does: [xale.in/platform](${XALE_PLATFORM}). Xale's own summary for AI tools: [xale.in/llms.txt](${XALE_ORIGIN}/llms.txt).`;
}

export function GET() {
  const listed = new Set(indexableUrls().map((u) => u.path));
  const ok = (path: string) => listed.has(path);

  const stats = ownStats
    .map((s) => `${s.label}: ${s.prefix ?? ""}${s.value}${s.suffix}`)
    .join(" · ");
  const founders = AUTHOR_KEYS.map((k) => authors[k]);
  const founderLine = founders
    .map((a) => `${a.name}${"alternateName" in a && a.alternateName ? ` (${a.alternateName})` : ""}`)
    .join(" and ");
  const people = founders.filter((a) => ok(a.url));

  // a published price (release 16: the SaaS videos' pack) rides on its line, from the same numbers as the page
  const priceNote = (s: (typeof services)[number]) =>
    s.pricing
      ? ` ${cap(countWord(s.pricing.units))} ${s.pricing.unitName} from ${inr(s.pricing.from.inr)} (from ${aed(s.pricing.from.aed)} in the UAE and GCC).`
      : "";
  const serviceLines = [
    ...services
      .filter((s) => ok(`/services/${s.slug}`))
      .map((s) => link(s.name, `/services/${s.slug}`, `${pillars[s.pillar].label} · ${s.short}${priceNote(s)}`)),
    // "Services: N" in the stats counts every service, so one whose page is held back from
    // search (App Development until two shipped apps) is still listed, without a link
    ...services
      .filter((s) => !ok(`/services/${s.slug}`))
      .map((s) => `- ${s.name}: ${pillars[s.pillar].label} · ${s.short} Its page is not yet open to search.`),
  ];
  // each industry, then a line per buyer page under it while that page is indexable (push 23 spec §1.8)
  // push 25: one "from" price per IT service, the figures /pricing and the service pages print (prices.ts)
  const itPriceLines = ok("/pricing")
    ? [
        link(
          "Prices",
          "/pricing",
          `Our starting prices for websites, online stores, web apps, mobile apps, CRMs, ERPs, AI automation and IT support, in rupees for India and in AED, QAR and SAR for the Gulf, each ${TAX_LINE}.`,
        ),
        ...Object.entries(LEAD_PRICE).map(([slug, id]) => {
          const p = getPrice(id);
          const name = services.find((s) => s.slug === slug)?.name ?? p.name;
          return `- ${name}: ${p.scope}, ${fromLine(id)}.`;
        }),
      ]
    : [];
  const industryLines = industries
    .filter((i) => ok(`/industries/${i.slug}`))
    .flatMap((i) => [
      link(i.name, `/industries/${i.slug}`, i.short),
      ...segments
        .filter((s) => s.industry === i.slug && ok(segmentPath(s)))
        .map((s) => link(s.linkName, segmentPath(s), s.short)),
    ]);
  // the industry website pages (28 Oct 2026): one per industry, samples are labelled concept builds
  const industryWebLines = industryWebPages.filter((p) => ok(`/${p.slug}`)).map((p) => link(p.navLabel, `/${p.slug}`, p.summary));
  const marketLines = [
    link(`${site.address.city} (${site.address.locality}) head office`, "/", "Digital marketing agency in Calicut; our office is at HiLITE Business Park."),
    ...locations.filter((l) => ok(`/${l.slug}`)).map((l) => link(l.city, `/${l.slug}`, l.summary)),
    // city-service pages (the Calicut web page): listed only while their proof gate holds
    ...cityPages.filter((c) => ok(`/${c.slug}`)).map((c) => link(c.navLabel, `/${c.slug}`, c.summary)),
    // the Gulf country web pages (27 Oct 2026): one per country, built from Calicut, no Gulf office
    ...gccWebPages.filter((g) => ok(`/${g.slug}`)).map((g) => link(g.navLabel, `/${g.slug}`, g.summary)),
  ];
  const workLines = realProjects
    .filter((p) => ok(`/work/${p.slug}`))
    .slice(0, 12)
    .map((p) => link(p.title, `/work/${p.slug}`, p.tagline));
  // the concept builds (27 Oct 2026): websites for fictional brands, said plainly so no reader takes them for clients
  const conceptLines = conceptBuilds
    .filter((c) => ok(`/projects/${c.slug}`))
    .map((c) => link(`${c.brand} (concept build)`, `/projects/${c.slug}`, `${Article(c.kind)} ${c.kind} we designed and built for a fictional brand in ${c.city}, ${c.country}. Not a client project.`));
  const caseLines = caseStudies
    .filter((c) => ok(`/case-studies/${c.slug}`))
    .map((c) => link(c.name, `/case-studies/${c.slug}`, c.oneLiner));
  const brandLines = brandStudies
    .filter((b) => ok(brandStudyPath(b.slug)))
    .map((b) => link(`${b.name} (${b.kind.toLowerCase()})`, brandStudyPath(b.slug), b.oneLiner));
  // from the store showcase: the same stores on both copies (no store is held back, founder, 1 Oct 2026)
  const clientStores = realStores.filter((st) => st.url).map((st) => `${st.name} on ${st.platform}`);
  const showcaseLines = [
    ...(ok("/services/ecommerce-development") && clientStores.length
      ? [
          link(
            "Stores we've built",
            "/services/ecommerce-development#stores",
            `${clientStores.length === 1 ? "A live client store" : "Live client stores"} (${clientStores.join(", ")}) and the Proteinuts storefront.`,
          ),
        ]
      : []),
    ...(ok("/ai-videos")
      ? [
          link(
            "AI videos",
            "/ai-videos",
            "AI films our team made for brands in India and the UAE: Onam, Diwali and Eid campaigns, product films and brand films, each labelled as AI.",
          ),
        ]
      : []),
  ];
  const posts = getAllPosts().filter((p) => ok(`/blog/${p.slug}`));
  // An open proposal's own guides (the posts its page links under Related), each while public: they are listed with
  // the proposal, so none is lost to the Insights list's cap of 8 (the Dubai guide was: review round 1, plan §7.6)
  const guideSlugs = new Set<string>();
  const guidesOf = (related: readonly { href: string }[]) =>
    related.flatMap((r) => {
      const post = r.href.startsWith("/blog/") ? posts.find((x) => `/blog/${x.slug}` === r.href) : undefined;
      if (!post) return [];
      guideSlugs.add(post.slug);
      return [link(post.title, `/blog/${post.slug}`, post.description)];
    });
  // each proposal while its page is indexable: what it is, for whom, and its price as the page prints it
  const proposalLines = [
    ...(ok("/proposals")
      ? [
          // the hub as it reads since the Xale platform release: ready products on the Xale platform (the founder's
          // report, labelled), none of them running yet; never "designs built to order" (that read as a build from
          // nothing)
          link(
            "Software we design and build",
            "/proposals",
            `${countWord(proposals.length)} ready products on the Xale platform (reported by our team), each with its sample screens, scope and price. No customer runs any of them yet, and buyers are never named.`.replace(/^./, (c) => c.toUpperCase()),
          ),
        ]
      : []),
    ...proposals
      .filter((p) => ok(proposalPath(p.slug)))
      .flatMap((p) =>
        p.kind === "open"
          ? [
              link(
                proposalListName(p),
                proposalPath(p.slug),
                // a ready product on the Xale platform, offered to any buyer (the label is on the hub's line and the
                // entity line above): its "from" prices in every market, and who runs it (no one yet)
                `${p.subtitle}: a ready product on the Xale platform, with sample screens on made-up data; ${lowerFirst(p.honesty.split(/(?<=\.)\s/)[0]).replace(/\.$/, "")}. From ${marketsLine(p.prices.core)}, ${TAX_LINE}.`,
              ),
              ...guidesOf(p.related),
            ]
          : [
              link(
                proposalListName(p),
                proposalPath(p.slug),
                // a client proposal whose H1 already says what it is has no second line (SafarDesk, SEO release 1)
                `${p.subtitle ? `${p.subtitle}: what` : "What"} the buyer asked for, sample screens with made-up data, the timeline and the price (${p.price.total} in total, prepared ${p.date}).`,
              ),
            ],
      ),
  ];
  // Insights: eight posts, never one already listed under its proposal
  const insightPosts = posts.filter((p) => !guideSlugs.has(p.slug));
  const topPosts = [...insightPosts.filter((p) => p.featured), ...insightPosts.filter((p) => !p.featured)]
    .slice(0, 8)
    .map((p) => link(p.title, `/blog/${p.slug}`, p.description));
  const company = (
    [
      ["About", "/about", "Who we are and how we work."],
      // "Fidal P, Marketlube: digital marketing consultant in Kerala; co-founder, Marketlube." (consultant spec
      // §6.4): the bare name "Fidal P" completes to an unrelated federation on Google, so it pairs with Marketlube
      ...people.map((a) => [
        `${a.name}, ${site.name}`,
        a.url,
        `${a.consultTitle ? `${lowerFirst(a.consultTitle)}; ` : ""}${lowerFirst(a.jobTitle)}.`,
      ]),
      ["Contact", "/contact", "Send a brief, WhatsApp or call. We reply within one working day."],
      ["Services overview", "/services", "Every service in one place, grouped as Grow, Brand and Build."],
      ["Industries overview", "/industries", "The verticals we market for."],
      ["Careers", "/careers", "How to apply to work with us."],
      ["Editorial policy", "/editorial-policy", "Who writes our articles, how AI tools are used and how facts are checked."],
    ] as [string, string, string][]
  )
    .filter(([, path]) => ok(path))
    .map(([name, path, note]) => link(name, path, note));

  const body = `# ${site.name}

> ${site.description}

- Office: ${site.nap} (our only office)
- Founders: ${founderLine}, co-founders of ${site.name}${people.length ? ` (${people.map((a) => `${SITE_URL}${a.url}`).join(", ")})` : ""}
- Founded: ${site.founded}
- Serving: Kerala, India and the GCC (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait), from Calicut
- In numbers: ${stats}
- Contact: ${site.email} · ${site.phone} · WhatsApp ${site.whatsapp}
- Hours: Monday–Saturday, 9:30–18:30 IST
- How we work: as a growth partner rather than a supplier. Strategy, design, video, web, CRM and media buying sit in one team, and every engagement is planned and reported against one agreed number (enquiries, sales or cost per lead). Forecasts are planning estimates, not guaranteed returns.
${xaleLine()}${
    ok("/business-consultation")
      ? `\n- Consultations: a paid one-hour session with one or both co-founders, online or at our ${site.address.city} office, with a written action plan within 24 hours; free for Marketlube clients: ${pageUrl("/business-consultation")}`
      : ""
  }${
    ok("/ai-first-agency")
      ? `\n- AI-first: we use AI in every part of the work (AI films, AI agents and automations, CRMs and ERPs on the Xale platform, SEO for AI search, ads with AI creative), with a person checking every output, for companies in the UAE, the Gulf and Kerala: ${pageUrl("/ai-first-agency")}`
      : ""
  }${
    ok("/ai-implementation")
      ? `\n- AI implementation: an audit, one workflow live at a time (a logged workflow in 1 to 2 weeks on our price list), connected to your CRM, ERP, WhatsApp and sheets, and your team trained, for companies in the UAE and Kerala: ${pageUrl("/ai-implementation")}`
      : ""
  }${
    ok("/corporate-ai-training")
      ? `\n- Corporate AI training: a full-day, hands-on workshop led by Althameem Ali where employees solve their own tasks with AI, at the client's office in Kerala or the UAE, ours in Calicut, or online; the fee is shared on WhatsApp: ${pageUrl("/corporate-ai-training")}`
      : ""
  }${
    ok("/ai-marketing-agency")
      ? `\n- AI marketing: Meta and Google campaigns run with the platforms' AI and people in charge, AI films for creative, SEO for Google and AI search, social and content, for brands in India, the UAE and the Gulf: ${pageUrl("/ai-marketing-agency")}`
      : ""
  }${
    ok("/motion-graphics-company")
      ? `\n- Motion graphics: explainers, logo animation, product and app walkthroughs, ad motion graphics, kinetic captions and 3D product films, made in-house: ${pageUrl("/motion-graphics-company")}`
      : ""
  }

## Services

${serviceLines.join("\n")}
${
  itPriceLines.length
    ? `
## IT prices

${itPriceLines.join("\n")}
`
    : ""
}
## Industries

${industryLines.join("\n")}
${
  industryWebLines.length
    ? `
## Websites by industry

${industryWebLines.join("\n")}
`
    : ""
}
## Markets

${marketLines.join("\n")}

## Case studies

${link("Case studies", "/case-studies", "How we build and grow products and client platforms, with sourced and dated proof.")}
${caseLines.join("\n")}

## Brand identity studies

${link("Brand identity case studies", "/case-studies/branding", "Brand books and identity systems we designed: logos, palettes, type and applications, shown with the real pages.")}
${brandLines.join("\n")}

## Work

${link("Portfolio", "/work", "Websites, CRMs, brands, packaging, social and video work for clients in India and the Gulf.")}
${[...showcaseLines, ...workLines].join("\n")}
${
  conceptLines.length && ok("/projects")
    ? `
## Concept builds

${link("Concept builds", "/projects", "Working homepages we designed and built for fictional brands, to show our web work by industry and market. They are not client projects: the brands, people and prices are made up.")}
${conceptLines.join("\n")}
`
    : ""
}

${
  proposalLines.length
    ? `## Proposals

${proposalLines.join("\n")}

`
    : ""
}## Insights

${link("Blog", "/blog", "Marketing guides and playbooks for India and Gulf brands.")}
${topPosts.join("\n")}

## Company

${company.join("\n")}

## Optional

${link("Privacy policy", "/privacy-policy")}
${link("Terms of use", "/terms")}
${link("Sitemap", "/sitemap.xml")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
