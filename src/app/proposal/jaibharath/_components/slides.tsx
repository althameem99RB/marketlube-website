import type { CSSProperties, ElementType, ReactNode } from "react";
import { CANONICAL_HOST } from "@/lib/env";
import type { DeckDownload } from "../_lib/downloads";
import type { DeckSlide } from "@/components/deck/Deck";

type SlideTheme = "light" | "navy" | "sky" | "blue";

/*
 * The 17 slides of the Jai Bharath proposal (18 Nov 2026). Sources, all checked that day:
 * · the audit: jaibharathengg.com's own HTML (home, about, placements, courses, two B.Tech pages,
 *   facilities, IQAC, application, contact) and its sitemap.xml (26 addresses, all lastmod 4 Apr 2026);
 * · the searches: Google's search suggestions for India (suggestqueries, hl=en, gl=in), never volumes;
 * · the listing sites: a web search for the college's name (Careers360, Collegedunia and others hold
 *   fees, cut-off, course and review pages; the official site has no fees page);
 * · the proof: Marketlube's published results (src/content/case-studies.ts: Clarix and Xale, Google
 *   seen from Kerala, 2 Oct 2026), the same lines as the website portfolio PDF;
 * · the prices: the founder's (website ₹60,000 + GST, SEO month ₹30,000, Vercel ₹2,000 a month).
 * No em dashes. Server only: the slides reach the browser as the deck's RSC payload.
 */

/** An element that rises in when its slide opens; i orders the stagger */
function R({ i, as: Tag = "div", className, children }: { i: number; as?: ElementType; className?: string; children?: ReactNode }) {
  return (
    <Tag className={className ? `zr ${className}` : "zr"} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

function Kicker({ i, children }: { i: number; children: ReactNode }) {
  return (
    <R i={i} as="p" className="jb-kicker">
      {children}
    </R>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- data ---------- */

const SEARCHES: { group: string; items: string[] }[] = [
  {
    group: "The college",
    items: [
      "jai bharath college perumbavoor fees structure",
      "jai bharath college of management and engineering technology reviews",
      "aluva to jai bharath engineering college distance",
      "jai bharath engineering college faculty",
    ],
  },
  {
    group: "B.Tech",
    items: [
      "engineering colleges in ernakulam under ktu",
      "best engineering colleges in ernakulam for computer science",
      "btech cse with ai and ml colleges in kerala",
      "btech cyber security colleges in kerala fees",
      "top engineering colleges in ernakulam with placement",
    ],
  },
  {
    group: "BBA, BCA, MBA, MCA",
    items: [
      "bba aviation colleges in kerala kochi",
      "bca cyber security colleges in kerala",
      "mba in shipping and logistics kerala",
      "mca colleges in ernakulam",
    ],
  },
];

const FINDINGS: [string, string][] = [
  [
    "Two names",
    "The logo says College of Management and Engineering Technology. The title Google shows says College of Engineering and Technology.",
  ],
  ["Text from a paint company", "Every page’s footer reads “Premium sustainable paints for a healthier tomorrow”, left over from a template."],
  ["“NaN+” on the home page", "In the page crawlers read, the campus figures say “NaN+ Acres Green Campus” and “NaN+ Students”."],
  ["One description for all", "Every page gives Google the same description: “Jai Bharath College Of Engineering And Technology | Shaping Future Engineers”."],
  ["Pictures without words", "39 of the 39 pictures on the home page have no alt text, so Google can’t tell what they show."],
  ["No structured data", "Nothing tells Google or AI assistants that this is a college, with these programmes, this address and these phone numbers."],
  ["13 main headings", "The home page has 13 main (H1) headings and the IQAC page 22. Google expects one per page."],
  ["Copied course text", "The B.Tech pages open with the same paragraph, so Google reads them as near-copies of each other."],
];

const FAMILIES: { n: number; name: string; eg: string }[] = [
  { n: 16, name: "Programmes", eg: "8 B.Tech branches, 3 BBA, 3 BCA, MBA and MCA, each with its own page" },
  { n: 6, name: "Admissions", eg: "KEAM (code JBT), management quota, lateral entry, how to apply, documents, scholarships" },
  { n: 5, name: "Campus life", eg: "Hostel, buses and routes, labs, library, sports and clubs" },
  { n: 5, name: "About and approvals", eg: "The college, Jai Bharath Group, AICTE and KTU, IQAC, mandatory disclosure" },
  { n: 3, name: "Placements", eg: "Placement cell, recruiters, alumni stories" },
  { n: 5, name: "And the essentials", eg: "Home, fees, faculty, news and events, contact and how to reach" },
];

const AI_POINTS: [string, string][] = [
  ["Complete pages", "Every page arrives as finished HTML, so Google, ChatGPT, Gemini and Perplexity read every word without running scripts."],
  ["One name everywhere", "One official name in every title, in the structured data, on Google Business Profile and on the listing sites, with JBCMET as its short form."],
  ["Structured data", "Schema for the college, each programme, the campus address, the phones, and the questions and answers on each page."],
  ["Open to AI crawlers", "robots.txt welcomes the AI crawlers, and an llms.txt file gives AI assistants a short map of the college’s facts."],
  ["Every page found", "The sitemap updates with each change and goes to Google Search Console and to Bing, which hears through IndexNow the same day."],
  ["Nothing lost", "All 26 addresses in today’s sitemap redirect to their new pages, so Google keeps what it already knows about the college."],
];

const VERCEL: [string, string][] = [
  ["Fast everywhere", "Pages are served from Vercel’s global network, close to each visitor, with a region in Mumbai."],
  ["Light on phones", "Pictures are resized for each screen and sent as WebP or AVIF. Today’s home page carries 3.6 MB of full-size pictures."],
  ["Ready for result day", "KEAM results and admission days bring traffic spikes. Vercel scales on its own: no server to upgrade."],
  ["Secure by default", "HTTPS certificates that renew themselves, DDoS protection and a firewall, all included."],
  ["Preview before it’s live", "Every change gets a private preview link. You approve it, it goes live, and one click undoes it."],
  ["The speed Google measures", "Speed Insights reports Core Web Vitals from real visitors: the page experience signals Google uses in ranking."],
];

const WEEKS: { w: string; title: string; body: string }[] = [
  {
    w: "Week 1",
    title: "Keyword research",
    body: "Every search students and parents make for Jai Bharath’s programmes in Kochi and Kerala, with monthly volumes and who ranks for each today.",
  },
  {
    w: "Week 2",
    title: "Competitor gaps",
    body: "What nearby colleges and the listing sites rank for that Jai Bharath doesn’t, each gap matched to one page.",
  },
  {
    w: "Week 3",
    title: "10 new pages",
    body: "Written, built and published for the searches with the best chance, each linked from the programme it belongs to.",
  },
  {
    w: "Week 4",
    title: "Profiles and report",
    body: "Google Business Profile tuned, listings matched to one name and phone, every page submitted, and a report on rankings and AI answers.",
  },
];

const FIRST_PAGES: [string, string][] = [
  ["B.Tech Cyber Security in Kerala", "btech cyber security colleges in kerala fees"],
  ["B.Tech AI and Machine Learning in Kerala", "btech cse with ai and ml colleges in kerala"],
  ["Engineering college in Ernakulam, under KTU", "engineering colleges in ernakulam under ktu"],
  ["Computer science in Ernakulam", "best engineering colleges in ernakulam for computer science"],
  ["Placements: engineering in Ernakulam", "top engineering colleges in ernakulam with placement"],
  ["Engineering college near Aluva", "engineering colleges near aluva"],
  ["BBA Aviation in Kochi", "bba aviation colleges in kerala kochi"],
  ["BCA Cyber Security in Kerala", "bca cyber security colleges in kerala"],
  ["MBA Shipping and Logistics in Kerala", "mba in shipping and logistics kerala"],
  ["MCA in Ernakulam", "mca colleges in ernakulam"],
];

const SITES: { domain: string; name: string; here?: boolean }[] = [
  { domain: "jaibharathgroup.com", name: "Jai Bharath Group" },
  { domain: "jaibharathengg.com", name: "Management and Engineering Technology", here: true },
  { domain: "jbasc.ac.in", name: "Arts and Science College" },
  { domain: "jaibharathmba.com", name: "School of Management Studies" },
  { domain: "jaibharathmsw.com", name: "School of Social Work" },
  { domain: "jaibharathpoly.com", name: "Polytechnic College" },
  { domain: "jbims.ac.in", name: "Institute of Medical Sciences" },
];

const PROOF: { client: string; value: string; label: string }[] = [
  { client: "Clarix Education", value: "#2", label: "on Google for “best bca colleges in kerala”" },
  { client: "Clarix Education", value: "Page 1", label: "for “best bba colleges in kerala” and “best college for work integrated bca”" },
  { client: "Xale CRM", value: "Page 1", label: "for “best study abroad industry crm” and “best edtech industry crm”" },
];

const GANTT: { label: string; from: number; to: number; kind: "build" | "seo" | "soft" | "live" }[] = [
  { label: "Research, sitemap and page plan", from: 1, to: 1, kind: "build" },
  { label: "Design: home and a programme page", from: 1, to: 2, kind: "build" },
  { label: "Build every page", from: 2, to: 5, kind: "build" },
  { label: "Your photos, details and review", from: 2, to: 5, kind: "soft" },
  { label: "Launch, redirects, Search Console", from: 6, to: 6, kind: "live" },
  { label: "SEO month: research, 10 pages, report", from: 7, to: 10, kind: "seo" },
];

const PRICES: { what: string; detail: string; price: string; when: string }[] = [
  {
    what: "New website",
    detail: "About 40 pages, design, build, CMS, structured data, redirects, Search Console and Analytics",
    price: "₹60,000",
    when: "+ GST · one time",
  },
  {
    what: "SEO, first month",
    detail: "Keyword and competitor research, 10 new pages, Business Profile and listings, report",
    price: "₹30,000",
    when: "+ GST · one time",
  },
  {
    what: "Hosting on Vercel",
    detail: "Vercel Pro: global network, image optimisation, security, previews, Speed Insights",
    price: "₹2,000",
    when: "a month · from launch",
  },
];

/* ---------- the slides ---------- */

export function slides(downloads: DeckDownload[]): DeckSlide[] {
  const s = (id: string, title: string, theme: SlideTheme, content: ReactNode): DeckSlide => ({ id, title, theme, content });

  return [
    s(
      "cover",
      "A new jaibharathengg.com",
      "navy",
      <div className="jb-cover">
        <Kicker i={0}>Website and SEO proposal · jaibharathengg.com</Kicker>
        <R i={1} as="h1" className="jb-h jb-h-xl">
          A new jaibharathengg.com, built to be found.
        </R>
        <R i={2} as="p" className="jb-lead">
          One fast new website for the college, made for Google and for AI assistants, and a first month of SEO, so
          students find Jai Bharath before the 2027 admissions.
        </R>
        <R i={3} as="dl" className="jb-meta">
          <div>
            <dt>Prepared for</dt>
            <dd>Jai Bharath College of Management and Engineering Technology, Perumbavoor</dd>
          </div>
          <div>
            <dt>Prepared by</dt>
            <dd>Althameem, Marketlube</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>18 November 2026</dd>
          </div>
        </R>
        <R i={4} as="p" className="jb-hint">
          Press → or swipe to begin
        </R>
      </div>,
    ),

    s(
      "summary",
      "In one minute",
      "light",
      <>
        <Kicker i={0}>In one minute</Kicker>
        <R i={1} as="h2" className="jb-h">
          A new site, a month of SEO, and hosting that keeps it fast.
        </R>
        <ol className="jb-steps">
          <R i={2} as="li">
            <span className="jb-step-n">01</span>
            <h3>The new website</h3>
            <p>About 40 pages: every programme, admissions, fees, campus and placements, rebuilt for Google and AI answers.</p>
            <p className="jb-step-price">₹60,000 + GST</p>
          </R>
          <R i={3} as="li">
            <span className="jb-step-n">02</span>
            <h3>The first SEO month</h3>
            <p>We find the searches students and parents make, then build 10 more pages to win them.</p>
            <p className="jb-step-price">₹30,000 + GST</p>
          </R>
          <R i={4} as="li">
            <span className="jb-step-n">03</span>
            <h3>Hosting on Vercel</h3>
            <p>Fast on every phone, safe, and ready for the rush on KEAM result and admission days.</p>
            <p className="jb-step-price">₹2,000 a month</p>
          </R>
        </ol>
      </>,
    ),

    s(
      "searches",
      "What students search for",
      "sky",
      <>
        <Kicker i={0}>What students search for</Kicker>
        <R i={1} as="h2" className="jb-h jb-h-wide">
          Students and parents already search for what Jai Bharath teaches.
        </R>
        <div className="jb-searches">
          {SEARCHES.map((g, n) => (
            <R key={g.group} i={2 + n} as="section" className="jb-sgroup">
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </R>
          ))}
        </div>
        <R i={5} as="p" className="jb-note">
          Google’s own search suggestions in India, 18 November 2026: searches made often enough for Google to suggest
          them. Monthly volumes for each come in week 1 of the SEO month.
        </R>
      </>,
    ),

    s(
      "listings",
      "Who answers them today",
      "blue",
      <div className="jb-split">
        <div>
          <Kicker i={0}>Who answers them today</Kicker>
          <R i={1} as="h2" className="jb-h jb-h-md">
            When students search for Jai Bharath, listing sites tell its story.
          </R>
          <R i={2} as="p" className="jb-lead">
            Careers360, Collegedunia and other listing sites keep their own pages on the college’s fees, cut-offs,
            courses and reviews. People search for “jai bharath college perumbavoor fees structure”. Today’s site has no
            fees page to answer them.
          </R>
        </div>
        <R i={3} as="table" className="jb-table jb-table-ask">
          <thead>
            <tr>
              <th scope="col">What they look for</th>
              <th scope="col">Where they find it today</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Fees structure", "Listing sites"],
              ["Cut-offs", "Listing sites"],
              ["Student reviews", "Listing sites"],
              ["KEAM college code", "One line on the home page"],
              ["How to reach the campus", "An address on the contact page"],
            ].map(([a, b]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </R>
      </div>,
    ),

    s(
      "audit",
      "What we found on today’s site",
      "light",
      <>
        <Kicker i={0}>What we found on jaibharathengg.com · 18 November 2026</Kicker>
        <R i={1} as="h2" className="jb-h">
          Today’s site holds Jai Bharath back.
        </R>
        <ol className="jb-grid4">
          {FINDINGS.map(([t, d], n) => (
            <R key={t} i={2 + n} as="li" className="jb-cell">
              <span className="jb-cell-n">{pad(n + 1)}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </R>
          ))}
        </ol>
      </>,
    ),

    s(
      "pages",
      "The pages of the new site",
      "light",
      <>
        <Kicker i={0}>The new website · ₹60,000 + GST</Kicker>
        <R i={1} as="h2" className="jb-h jb-h-wide">
          One page for every question a student asks.
        </R>
        <ul className="jb-families">
          {FAMILIES.map((f, n) => (
            <R key={f.name} i={2 + n} as="li" className="jb-family">
              <span className="jb-family-n">{f.n}</span>
              <span className="jb-family-name">{f.name}</span>
              <span className="jb-family-eg">{f.eg}</span>
            </R>
          ))}
        </ul>
        <R i={8} as="p" className="jb-note">
          Each programme page: what you study, labs, careers, eligibility, KEAM details, fees, questions and answers, and
          an apply button. A CMS lets your team post news, events and notices themselves.
        </R>
      </>,
    ),

    s(
      "google-ai",
      "Built for Google and AI answers",
      "navy",
      <>
        <Kicker i={0}>Built for Google and AI answers</Kicker>
        <R i={1} as="h2" className="jb-h jb-h-wide">
          Made so Google and AI assistants can read it, trust it and quote it.
        </R>
        <ol className="jb-grid3">
          {AI_POINTS.map(([t, d], n) => (
            <R key={t} i={2 + n} as="li" className="jb-cell">
              <h3>{t}</h3>
              <p>{d}</p>
            </R>
          ))}
        </ol>
        <R i={8} as="p" className="jb-note">
          And the basics on every page: its own title and description, one main heading, and words on every picture.
        </R>
      </>,
    ),

    s(
      "vercel",
      "Why Vercel",
      "light",
      <>
        <Kicker i={0}>Hosting · ₹2,000 a month</Kicker>
        <R i={1} as="h2" className="jb-h jb-h-wide">
          Hosted on Vercel: fast, safe, and good for rankings.
        </R>
        <ol className="jb-grid3">
          {VERCEL.map(([t, d], n) => (
            <R key={t} i={2 + n} as="li" className="jb-cell jb-cell-card">
              <h3>{t}</h3>
              <p>{d}</p>
            </R>
          ))}
        </ol>
        <R i={8} as="p" className="jb-note">
          Vercel is the platform behind Next.js, the framework the new site is built on. ₹2,000 a month covers Vercel Pro
          hosting from the day the site goes live.
        </R>
      </>,
    ),

    s(
      "seo-month",
      "The first SEO month",
      "sky",
      <>
        <Kicker i={0}>SEO · the first month · ₹30,000 + GST</Kicker>
        <R i={1} as="h2" className="jb-h jb-h-wide">
          One month to find the searches, and build the pages that win them.
        </R>
        <ol className="jb-weeks">
          {WEEKS.map((w, n) => (
            <R key={w.w} i={2 + n} as="li">
              <span className="jb-week">{w.w}</span>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </R>
          ))}
        </ol>
      </>,
    ),

    s(
      "first-pages",
      "The first 10 SEO pages",
      "light",
      <div className="jb-split jb-split-wide">
        <div>
          <Kicker i={0}>The first 10 pages</Kicker>
          <R i={1} as="h2" className="jb-h jb-h-md">
            Each new page answers one real search.
          </R>
          <R i={2} as="p" className="jb-lead">
            These are the searches we’d start with, all from Google’s suggestions in India. Week 1 confirms the final
            ten with their monthly volumes.
          </R>
        </div>
        <R i={3} as="table" className="jb-table jb-table-pages">
          <thead>
            <tr>
              <th scope="col">New page</th>
              <th scope="col">The search it answers</th>
            </tr>
          </thead>
          <tbody>
            {FIRST_PAGES.map(([p, q]) => (
              <tr key={p}>
                <th scope="row">{p}</th>
                <td>“{q}”</td>
              </tr>
            ))}
          </tbody>
        </R>
      </div>,
    ),

    s(
      "group",
      "Seven Jai Bharath sites",
      "navy",
      <div className="jb-split">
        <div>
          <Kicker i={0}>One group, seven sites</Kicker>
          <R i={1} as="h2" className="jb-h jb-h-md">
            Seven Jai Bharath sites, working as one.
          </R>
          <R i={2} as="p" className="jb-lead">
            The new site links to every sister site, and each search gets one home, so the sites stop competing with
            each other in Google.
          </R>
          <R i={3} as="p" className="jb-note">
            Today jaibharathgroup.com and jaibharathmba.com show Google the same title, and MBA pages sit on two sites.
            The other sites can follow the same plan later, quoted separately.
          </R>
        </div>
        <R i={4} as="ul" className="jb-sites">
          {SITES.map((x) => (
            <li key={x.domain} data-here={x.here ? "" : undefined}>
              <span className="jb-site-d">{x.domain}</span>
              <span className="jb-site-n">
                {x.name}
                {x.here && <span className="jb-tag">This proposal</span>}
              </span>
            </li>
          ))}
        </R>
      </div>,
    ),

    s(
      "proof",
      "Education SEO we’ve done",
      "sky",
      <>
        <Kicker i={0}>Proof</Kicker>
        <R i={1} as="h2" className="jb-h">
          We’ve done this for education in Kerala.
        </R>
        <ul className="jb-proof">
          {PROOF.map((p, n) => (
            <R key={p.label} i={2 + n} as="li">
              <span className="jb-proof-c">{p.client}</span>
              <span className="jb-proof-v">{p.value}</span>
              <span className="jb-proof-l">{p.label}</span>
            </R>
          ))}
        </ul>
        <R i={5} as="p" className="jb-note">
          Google, seen from Kerala. Our check on 2 October 2026. Marketlube has partnered with 33 brands since 2022.
        </R>
      </>,
    ),

    s(
      "plan",
      "Ten weeks, start to finish",
      "light",
      <>
        <Kicker i={0}>The plan</Kicker>
        <R i={1} as="h2" className="jb-h">
          Live in 6 weeks. SEO month done by week 10.
        </R>
        <R i={2} as="figure" className="jg">
          <div className="jg-head" aria-hidden>
            <span />
            <span className="jg-weeks">
              {Array.from({ length: 10 }, (_, w) => (
                <span key={w}>{w + 1}</span>
              ))}
            </span>
          </div>
          {GANTT.map((g) => (
            <div key={g.label} className="jg-row">
              <span className="jg-label">
                {g.label}
                <span className="sr-only">{g.from === g.to ? `: week ${g.from}` : `: weeks ${g.from} to ${g.to}`}</span>
              </span>
              <span className="jg-track" aria-hidden>
                <span className="jg-bar" data-kind={g.kind} style={{ gridColumn: `${g.from} / ${g.to + 1}` }} />
              </span>
            </div>
          ))}
          <figcaption className="jb-cap">Week</figcaption>
        </R>
        <R i={3} as="p" className="jb-note">
          Start in early December and the site is live by mid-January 2027, with months to rank before the 2027
          admission season. The pace holds if photos and course details arrive by week 2 and reviews come back within 3
          working days.
        </R>
      </>,
    ),

    s(
      "expect",
      "What to expect, and when",
      "light",
      <>
        <Kicker i={0}>The goal: page one on Google, named in AI answers</Kicker>
        <R i={1} as="h2" className="jb-h">
          What to expect, and when.
        </R>
        <ol className="jb-steps jb-steps-time">
          <R i={2} as="li">
            <span className="jb-step-n">At launch</span>
            <h3>Every page found</h3>
            <p>All 40 pages in Google Search Console and Bing. Google and AI assistants can read every one of them.</p>
          </R>
          <R i={3} as="li">
            <span className="jb-step-n">First weeks</span>
            <h3>The college’s name, answered</h3>
            <p>Searches for Jai Bharath lead to official pages for fees, admissions and how to reach, with clear titles in Google.</p>
          </R>
          <R i={4} as="li">
            <span className="jb-step-n">Months 1 to 3</span>
            <h3>Programmes and places</h3>
            <p>
              Pages climb for searches like “btech cyber security colleges in kerala”. Broad lists, like “engineering
              colleges in ernakulam”, are led by listing sites and take longer.
            </p>
          </R>
        </ol>
        <R i={5} as="p" className="jb-note">
          Each week of the SEO month you see where every target search stands in Google, and what ChatGPT, Gemini and
          Perplexity say when asked about engineering colleges near Kochi.
        </R>
      </>,
    ),

    s(
      "price",
      "The investment",
      "navy",
      <div className="jb-split jb-split-price">
        <div>
          <Kicker i={0}>The investment</Kicker>
          <R i={1} as="h2" className="jb-h jb-h-md">
            Every rupee spent earns its keep.
          </R>
          <R i={2} as="p" className="jb-total">
            <span>To start</span>
            <strong>₹90,000 + GST</strong>
            <span>₹1,06,200 with 18% GST, then ₹2,000 a month for hosting.</span>
          </R>
        </div>
        <R i={3} as="ul" className="jb-prices">
          {PRICES.map((p) => (
            <li key={p.what}>
              <span className="jb-price-what">
                <strong>{p.what}</strong>
                <span>{p.detail}</span>
              </span>
              <span className="jb-price-v">
                <strong>{p.price}</strong>
                <span>{p.when}</span>
              </span>
            </li>
          ))}
        </R>
      </div>,
    ),

    s(
      "needs",
      "What we need from Jai Bharath",
      "light",
      <>
        <Kicker i={0}>What we need from Jai Bharath</Kicker>
        <R i={1} as="h2" className="jb-h">
          Work starts the day these arrive.
        </R>
        <div className="jb-needs">
          <R i={2} as="section">
            <h3>This week</h3>
            <ul>
              <li>The official name to use everywhere: College of Management and Engineering Technology?</li>
              <li>Access to the domain’s DNS, and to Search Console if it’s set up</li>
              <li>Access to the college’s Google Business Profile</li>
              <li>One reviewer who replies within 3 working days</li>
            </ul>
          </R>
          <R i={3} as="section">
            <h3>By week 2</h3>
            <ul>
              <li>Logo files, and photos and videos of the campus, labs, hostel, buses and events</li>
              <li>Fee structure and scholarships for 2027</li>
              <li>Programme details: syllabus, labs, intake, eligibility</li>
              <li>Faculty by department, and placement records with recruiters</li>
              <li>Approvals: AICTE, KTU, and any NAAC or NBA</li>
              <li>Bus routes and hostel details</li>
            </ul>
          </R>
        </div>
      </>,
    ),

    s(
      "next",
      "Let’s start",
      "sky",
      <>
        <Kicker i={0}>Next</Kicker>
        <R i={1} as="h2" className="jb-h jb-h-xl">
          Let’s make jaibharathengg.com the college site students find first.
        </R>
        <R i={2} as="ul" className="jb-downloads" aria-label="Downloads">
          {downloads.map((d) => (
            <li key={d.href}>
              <a href={`https://${CANONICAL_HOST}${d.href}`} download>
                <span className="jb-dl-label">{d.label}</span>
                <span className="jb-dl-meta">{d.meta}</span>
                <span className="jb-dl-go" aria-hidden>
                  ↓
                </span>
              </a>
            </li>
          ))}
        </R>
        <R i={3} as="p" className="jb-contact">
          Althameem · Marketlube · <a href="mailto:hello@marketlube.in">hello@marketlube.in</a> · marketlube.in
        </R>
      </>,
    ),
  ];
}
