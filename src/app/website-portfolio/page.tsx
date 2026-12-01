/**
 * /website-portfolio: the website portfolio (founder, 18 Nov 2026: "a really good portfolio for web, page inside
 * our website, which is slide like, one slide at a time. Also, landing page kind of view as well is needed. So two
 * views"). The client PDF's story (docs/portfolio, the same copy: src/content/website-portfolio.ts) shown two ways:
 *   - the landing page (this server render, the page Google and AI crawlers read): a hero wall of the sites we
 *     built, the work as chapters with each site scrolling in a browser and on a phone, results, how we work;
 *   - the slides (the default view since 1 Dec 2026; #n = a slide; the page alone is ?view=page): the same 18 slides
 *     as the PDF, one at a time, over the page (SlidesHost).
 * The Page | Slides switch moves between them and each opens on the other's place. /portfolio stays the old
 * redirect to /work (next.config.ts); this page has its own address.
 *
 * Gates: the captures come through visibleSiteCaptures() (ZAJEL only where it may be linked, nothing on hold on
 * the live site); a project whose capture is gated off this build is left out.
 */
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { IS_LIVE } from "@/lib/env";
import { visibleSiteCaptures } from "@/lib/site-captures";
import { siteProps } from "@/lib/work-slides";
import { ZAJEL_LINKABLE } from "@/components/case-studies/linkable";
import { conceptBuilds } from "@/content/concept-builds";
import { site } from "@/content/site";
import { PF_CONCEPTS, PF_PATH, PF_PROJECTS, PF_XALE } from "@/content/website-portfolio";
import { Landing } from "./_components/Landing";
import { SlidesHost } from "./_components/SlidesHost";
import type { PfData, PfFrames, PfTile } from "./_components/types";
import "@/components/deck/deck.css";
import "./portfolio.css";

/* 52 with " | Marketlube" (max 60); 155 (140 to 160) */
const TITLE = "Website Portfolio: Websites We've Built";
const DESCRIPTION =
  "Websites, online stores and SEO pages Marketlube designed and built for brands in Kerala and the Gulf, with the live sites, Google results and how we work.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PF_PATH });

/** The slides are the default view: cover the page before it paints, until they are in (portfolio.css, pf-boot); not on ?view=page */
const BOOT = `if(!/[?&]view=page(&|$)/.test(location.search))document.documentElement.setAttribute("data-pf-boot","")`;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function data(): PfData {
  const caps = visibleSiteCaptures({ zajelLinkable: ZAJEL_LINKABLE, live: IS_LIVE });
  const frames = (slug: string): PfFrames | null => {
    const c = caps.find((x) => x.slug === slug);
    if (!c) return null;
    const hi = c.desktop.hi;
    return {
      desktop: { ...siteProps(c, "desktop", { alt: true, domain: true }), ...(hi ? { hi: { src: hi.src, width: hi.width } } : {}) },
      mobile: siteProps(c, "mobile"),
      poster: { d: `/website-portfolio/wall/${slug}-d.webp`, m: `/website-portfolio/wall/${slug}-m.webp` },
      bg: c.desktop.bg,
    };
  };

  const projects = PF_PROJECTS.flatMap((p) => {
    const f = frames(p.capture);
    return f ? [{ ...p, frames: f }] : [];
  });
  const xale = frames(PF_XALE.capture) ?? projects[0].frames;

  // the wall: every site's first screen, four word tiles between them (one per column, a row apart)
  const shots = [...projects.map((p) => p.capture), "xale-study-abroad-crm", "clarix-bca-trivandrum", "xale-hyderabad"]
    .filter((slug) => caps.some((c) => c.slug === slug))
    .map((slug): PfTile => ({ src: `/website-portfolio/wall/${slug}-d.webp`, alt: "" }));
  const words: PfTile[] = [
    { word: "websites", tone: "electric" },
    { word: "seo", tone: "sun" },
    { word: "stores", tone: "lime" },
    { word: "ai search", tone: "cream" },
  ];
  const wall: PfTile[] = [];
  const at = new Map([
    [1, words[0]],
    [6, words[1]],
    [11, words[2]],
    [12, words[3]],
  ]);
  for (let i = 0, s = 0; s < shots.length || wall.length < 16; i++) {
    const w = at.get(i);
    if (w) wall.push(w);
    else if (s < shots.length) wall.push(shots[s++]);
    else break;
  }

  const order = [...PF_CONCEPTS.first, ...conceptBuilds.map((c) => c.slug).filter((s) => !PF_CONCEPTS.first.includes(s))];
  const concepts = order.flatMap((slug) => {
    const c = conceptBuilds.find((x) => x.slug === slug);
    if (!c) return [];
    const { src, width, height } = c.shots.cover;
    return [{ slug, label: `${cap(c.kind.replace(/ website$/, ""))}, ${c.city}`, src, width, height }];
  });

  return {
    projects,
    xale,
    wall,
    concepts,
    contact: {
      whatsapp: site.whatsapp,
      email: site.email,
      phone: site.phone,
      address: site.nap.replace(/^Marketlube, /, "").replace(/, India$/, ""),
      web: "marketlube.in",
    },
  };
}

export default function WebsitePortfolioPage() {
  const d = data();
  const url = `${SITE_URL}${PF_PATH}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: TITLE,
    description: DESCRIPTION,
    url,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: d.projects.length,
      itemListElement: d.projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "CreativeWork", name: `${p.name}: ${p.kind}`, description: p.line, url: `${SITE_URL}${p.more.href}` },
      })),
    },
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <JsonLd data={jsonLd} />
      <div className="pf">
        <Landing data={d} />
        <SlidesHost data={d} />
      </div>
    </>
  );
}
