import type { CSSProperties, ElementType, ReactNode } from "react";
import { CANONICAL_HOST } from "@/lib/env";
import type { DeckDownload } from "../_lib/access";
import type { DeckSlide, SlideTheme } from "./Deck";

/*
 * The 21 slides of the ZAJEL deck. Every figure is from the 3 Nov 2026 plan
 * (private/proposals/zajel: the PDF and its Excel file): Search Console 22 to 31 Oct 2026,
 * Keyword Planner UAE (Oct 2025 to Sep 2026), the 117-page plan and its course of action.
 * Server only: the slides reach the browser as the deck's RSC payload, after the password.
 */

/** An element that rises in when its slide opens; i orders the stagger */
function R({ i, as: Tag = "div", className, children }: { i: number; as?: ElementType; className?: string; children?: ReactNode }) {
  return (
    <Tag className={className ? `zr ${className}` : "zr"} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

const fmt = (n: number) => n.toLocaleString("en-US");
const pct = (v: number, max: number) => ({ "--v": v / max }) as CSSProperties;

/* ---------- data ---------- */

const DAILY: [string, number][] = [
  ["22", 2803],
  ["23", 2010],
  ["24", 1338],
  ["25", 1340],
  ["26", 2625],
  ["27", 2398],
  ["28", 2380],
  ["29", 2800],
  ["30", 2987],
  ["31", 1922],
];

const PAGES_BY_VISITS: { label: string; v: number; hot?: boolean }[] = [
  { label: "/track", v: 13365, hot: true },
  { label: "Home page (both addresses)", v: 8099 },
  { label: "App login site (zfze.)", v: 1167 },
  { label: "/support", v: 622 },
];

const DEMAND: { label: string; v: number; extra?: boolean }[] = [
  { label: "Emirates ID delivery", v: 26331 },
  { label: "Freight, customs & business logistics", v: 15378 },
  { label: "Courier in each emirate", v: 10737 },
  { label: "Courier services: same-day, parcel, near me", v: 9567 },
  { label: "Door-to-door cargo", v: 4566 },
  { label: "International courier, India included", v: 4260 },
  { label: "Everything else: routes, guides, imports, tools", v: 7110 },
  { label: "Moving & storage, if Zajel offers it", v: 49395, extra: true },
];

const FAMILIES: { n: number; name: string; eg: string; extra?: boolean }[] = [
  { n: 21, name: "Emirates & routes", eg: "/courier/dubai-to-abu-dhabi" },
  { n: 12, name: "Courier services", eg: "/same-day-delivery" },
  { n: 33, name: "Countries & India", eg: "/international-courier/india" },
  { n: 12, name: "Door-to-door cargo", eg: "/cargo/india" },
  { n: 15, name: "Freight, customs & ecommerce", eg: "/freight-forwarding" },
  { n: 6, name: "Emirates ID & imports", eg: "/emirates-id-delivery-tracking" },
  { n: 9, name: "Tools & guides", eg: "/tools/volumetric-weight-calculator" },
  { n: 9, name: "Moving & storage", eg: "/moving/movers-and-packers-dubai", extra: true },
];

const GANTT: { label: string; from: number; to: number; kind: "fix" | "wave" | "soft" }[] = [
  { label: "Fix what’s broken", from: 1, to: 3, kind: "fix" },
  { label: "Build the page system", from: 2, to: 4, kind: "fix" },
  { label: "Wave 1 · 34 pages", from: 4, to: 10, kind: "wave" },
  { label: "Wave 2 · 44 pages", from: 11, to: 18, kind: "wave" },
  { label: "Wave 3 · 30 pages", from: 19, to: 26, kind: "wave" },
  { label: "Moving & storage, if approved", from: 6, to: 18, kind: "soft" },
  { label: "Business Profiles, links, reports", from: 4, to: 26, kind: "soft" },
];

const WAVE1: { n: number; group: string; items: string }[] = [
  { n: 1, group: "Emirates ID", items: "Delivery tracking" },
  { n: 5, group: "India", items: "Courier, rates, cargo, cargo rates, Kerala" },
  { n: 5, group: "Emirates & routes", items: "Dubai, Abu Dhabi, Sharjah, Dubai ⇄ Abu Dhabi" },
  { n: 7, group: "Courier services", items: "Same-day, next-day, parcel, local, pickup, documents, near me" },
  { n: 8, group: "Countries", items: "Pakistan courier & cargo, Saudi, Oman, UK, USA, Philippines, world rates" },
  { n: 7, group: "Business", items: "Freight forwarding, Saudi road freight, customs agent, shipping, cargo, 3PL, fulfilment" },
  { n: 1, group: "Tool", items: "Volumetric weight calculator" },
];

const MEASURES: { what: string; today: string; goal: string }[] = [
  { what: "Visits from service searches (not “zajel”)", today: "≈ 600 a month", goal: "1,900+ a month" },
  { what: "Old links that lead nowhere", today: "31", goal: "0" },
  { what: "Other Zajel addresses in Google", today: "7", goal: "0" },
  { what: "Phone pages that jump while loading", today: "29", goal: "0" },
  { what: "New pages that Google lists", today: "None yet", goal: "90% within 4 weeks" },
  { what: "Wave 1 searches with Zajel on page one", today: "Measured at launch", goal: "Half by month 9" },
  { what: "Quote & pickup requests from new pages", today: "None yet", goal: "Tracked from Wave 1" },
];

/* ---------- small pieces ---------- */

function Kicker({ i, children }: { i: number; children: ReactNode }) {
  return (
    <R i={i} as="p" className="zd-kicker">
      {children}
    </R>
  );
}

function Daily() {
  const max = 3000;
  const peak = Math.max(...DAILY.map(([, v]) => v));
  return (
    <figure className="zc-daily">
      <figcaption className="zc-cap">Visits from Google each day, 22–31 October 2026</figcaption>
      <div className="zc-plot">
        {[1000, 2000, 3000].map((g) => (
          <span key={g} className="zc-grid" style={pct(g, max)}>
            <span>{g / 1000}K</span>
          </span>
        ))}
        <div className="zc-cols">
          {DAILY.map(([d, v]) => (
            <div key={d} className="zc-col" tabIndex={0} aria-label={`${d} October: ${fmt(v)} visits`}>
              <span className="zc-bar" style={pct(v, max)}>
                {v === peak && <span className="zc-cap-val">{fmt(v)}</span>}
              </span>
              <span className="zc-tip" aria-hidden>
                <strong>{fmt(v)}</strong> {d} Oct
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="zc-axis" aria-hidden>
        {DAILY.map(([d]) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      {/* a table can't be clipped by sr-only itself (its rows ignore the 1px box), so it sits in one */}
      <div className="sr-only">
        <table>
          <caption>Visits from Google each day</caption>
          <tbody>
            {DAILY.map(([d, v]) => (
              <tr key={d}>
                <th scope="row">{d} October 2026</th>
                <td>{fmt(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function HBars({ rows, unit, caption }: { rows: { label: string; v: number; hot?: boolean; extra?: boolean }[]; unit: string; caption: string }) {
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <figure className="zc-hbars">
      <figcaption className="zc-cap">{caption}</figcaption>
      <ul>
        {rows.map((r) => (
          <li key={r.label} className="zc-hrow" data-hot={r.hot ? "" : undefined} data-extra={r.extra ? "" : undefined}>
            <span className="zc-hlabel">{r.label}</span>
            <span className="zc-htrack">
              <span className="zc-hbar" style={pct(r.v, max)} />
              <span className="zc-hval">
                {fmt(r.v)}
                <span className="sr-only"> {unit}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* ---------- the slides ---------- */

export function slides(downloads: DeckDownload[]): DeckSlide[] {
  const s = (id: string, title: string, theme: SlideTheme, content: ReactNode): DeckSlide => ({ id, title, theme, content });

  return [
    s(
      "cover",
      "SEO page plan for zajel.com",
      "green",
      <div className="zd-cover">
        <Kicker i={0}>SEO page plan · zajel.com</Kicker>
        <R i={1} as="h1" className="zd-h zd-h-xl">
          117 new pages to win the UAE’s courier searches.
        </R>
        <R i={2} as="p" className="zd-lead">
          What’s broken today, what people in the UAE search for, and the <span className="zd-nw">26-week</span> plan that turns zajel.com from a
          tracking site into the courier site people find.
        </R>
        <R i={3} as="dl" className="zd-meta">
          <div>
            <dt>Prepared for</dt>
            <dd>ZAJEL, Dubai</dd>
          </div>
          <div>
            <dt>Prepared by</dt>
            <dd>Althameem, Marketlube</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>3 November 2026</dd>
          </div>
        </R>
        <R i={4} as="p" className="zd-hint">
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
        <R i={1} as="h2" className="zd-h">
          People find Zajel by name. Few find Zajel by need.
        </R>
        <ol className="zd-steps">
          <R i={2} as="li">
            <span className="zd-step-n">01</span>
            <h3>Fix what’s broken</h3>
            <p>Weeks 1–3. Google gets mixed signals today: two main addresses, test sites in search, dead links.</p>
          </R>
          <R i={3} as="li">
            <span className="zd-step-n">02</span>
            <h3>Build 117 pages</h3>
            <p>One page for each service people search for: courier in each emirate, India and other countries, cargo, freight, Emirates ID.</p>
          </R>
          <R i={4} as="li">
            <span className="zd-step-n">03</span>
            <h3>Triple new-customer visits</h3>
            <p>From about 600 to 1,900+ visits a month from people who didn’t search for Zajel by name.</p>
          </R>
        </ol>
      </>,
    ),

    s(
      "today",
      "Traffic today",
      "light",
      <div className="zd-split">
        <div>
          <Kicker i={0}>Traffic today</Kicker>
          <R i={1} as="p" className="zd-big">
            68,700
          </R>
          <R i={2} as="p" className="zd-h zd-h-md">
            visits a month from Google.
          </R>
          <R i={3} as="p" className="zd-lead">
            That’s 2.3× the 30,000 we estimated in our 19 October proposal. Every forecast now starts from the real
            number.
          </R>
        </div>
        <R i={4}>
          <Daily />
          <p className="zd-note">
            Search Console holds only these 10 days so far: 22,603 visits, about 68,700 a month.
          </p>
        </R>
      </div>,
    ),

    s(
      "brand",
      "Almost all of it is brand",
      "ink",
      <>
        <Kicker i={0}>Where the visits come from</Kicker>
        <R i={1} as="h2" className="zd-h">
          99 of every 100 visitors searched for “zajel”.
        </R>
        <R i={2} as="figure" className="zc-share">
          <div
            className="zc-seg"
            role="img"
            aria-label="99% searched for Zajel by name, 1% searched for a service"
          >
            <span className="zc-seg-part" data-part="brand" style={{ flexGrow: 99 }}>
              99%
            </span>
            <span className="zc-seg-part" data-part="service" style={{ flexGrow: 1 }} />
          </div>
          <figcaption className="zc-legend">
            <span>
              <i data-part="brand" aria-hidden />
              Searched for Zajel by name, misspellings and <span lang="ar">زاجل</span> included
            </span>
            <span>
              <i data-part="service" aria-hidden />
              Searched for a service, like “courier service dubai”: 1%
            </span>
          </figcaption>
        </R>
        <R i={3} as="p" className="zd-lead">
          Those are people who already know Zajel, most of them tracking a parcel. Only about 600 visits a month come
          from people looking for a courier. They are the new customers, and this plan is about them.
        </R>
      </>,
    ),

    s(
      "track",
      "Where visitors land",
      "light",
      <div className="zd-split">
        <div>
          <Kicker i={0}>Where they land</Kicker>
          <R i={1} as="p" className="zd-big">
            59%
          </R>
          <R i={2} as="p" className="zd-h zd-h-md">
            of all visits go to one page: zajel.com/track.
          </R>
          <R i={3} as="p" className="zd-lead">
            5,768 links on merchant sites point to it. We protect it: the address never changes, and every old
            tracking link keeps working.
          </R>
        </div>
        <R i={4}>
          <HBars rows={PAGES_BY_VISITS} unit="visits" caption="Visits by page, 22–31 October 2026" />
        </R>
      </div>,
    ),

    s(
      "unclicked",
      "Seen, but not clicked",
      "light",
      <>
        <Kicker i={0}>Seen, but not clicked</Kicker>
        <R i={1} as="h2" className="zd-h zd-h-wide">
          Google already shows Zajel’s service pages. Almost nobody clicks.
        </R>
        <R i={2} as="table" className="zd-table">
          <thead>
            <tr>
              <th scope="col">Page</th>
              <th scope="col">Shown in Google</th>
              <th scope="col">Clicks</th>
              <th scope="col">Click rate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">/domestic-courier</th>
              <td>13,415</td>
              <td>58</td>
              <td className="zd-em">0.4%</td>
            </tr>
            <tr>
              <th scope="row">/about</th>
              <td>12,383</td>
              <td>29</td>
              <td className="zd-em">0.2%</td>
            </tr>
            <tr>
              <th scope="row">/international-courier</th>
              <td>6,549</td>
              <td>5</td>
              <td className="zd-em">0.1%</td>
            </tr>
          </tbody>
        </R>
        <R i={3} as="p" className="zd-lead">
          Clearer titles and descriptions in Google are the fastest win. They change in weeks 2–3.
        </R>
      </>,
    ),

    s(
      "demand",
      "The demand",
      "green",
      <>
        <Kicker i={0}>The demand</Kicker>
        <R i={1} as="p" className="zd-big">
          77,900
        </R>
        <R i={2} as="p" className="zd-h zd-h-md">
          searches a month in the UAE for courier, cargo and freight services Zajel already sells.
        </R>
        <R i={3} as="p" className="zd-lead">
          Zajel gets almost none of them today. Another 49,400 a month search for moving and storage, if Zajel offers
          them.
        </R>
        <R i={4} as="p" className="zd-note">
          Google Keyword Planner, UAE, October 2025 to September 2026. 597 searches, each matched to one page.
        </R>
      </>,
    ),

    s(
      "where",
      "Where the searches are",
      "light",
      <div className="zd-split zd-split-wide">
        <div>
          <Kicker i={0}>Where the searches are</Kicker>
          <R i={1} as="h2" className="zd-h zd-h-md">
            Monthly searches, by the kind of page that answers them.
          </R>
          <R i={2} as="p" className="zd-lead">
            Emirates ID and business logistics lead what Zajel sells today. Moving and storage is bigger than all of
            them together, but only if Zajel offers it.
          </R>
        </div>
        <R i={3}>
          <HBars rows={DEMAND} unit="searches a month" caption="Searches a month in the UAE" />
        </R>
      </div>,
    ),

    s(
      "emirates-id",
      "The quickest win: Emirates ID",
      "deep",
      <div className="zd-split">
        <div>
          <Kicker i={0}>The quickest win</Kicker>
          <R i={1} as="h2" className="zd-h">
            Emirates ID delivery.
          </R>
          <R i={2} as="p" className="zd-lead">
            Zajel delivers the cards, and these people already reach zajel.com without a page made for them. One clear
            page can own the delivery step, so it goes live first.
          </R>
          <R i={3} as="p" className="zd-note">
            It links to ICP’s official status service and says only what ICP has approved.
          </R>
        </div>
        <div>
          <R i={4} as="p" className="zd-big">
            26,300
          </R>
          <R i={5} as="p" className="zd-h zd-h-sm">
            searches a month, like “emirates id status” and “emirates id tracking”.
          </R>
        </div>
      </div>,
    ),

    s(
      "leaks",
      "Six leaks to fix first",
      "light",
      <>
        <Kicker i={0}>Fix first · Weeks 1–3</Kicker>
        <R i={1} as="h2" className="zd-h">
          Six leaks to close before we build.
        </R>
        <ol className="zd-grid3">
          {[
            ["Two main addresses", "Zajel’s pages name www.zajel.com, but Google picked zajel.com. We point everything at zajel.com."],
            ["Test and app sites in Google", "A staging site and app logins show up in search. We hide them."],
            ["No sitemap", "Google has no list of Zajel’s pages. We add one and submit it."],
            ["31 dead addresses", "Links to the old site lead nowhere. Each one moves to its new page."],
            ["5 broken site links", "Addresses like /faqFAQ. We fix them and check every link on each release."],
            ["Pages that jump on phones", "29 mobile pages shift while they load. We stop the shift."],
          ].map(([t, d], n) => (
            <R key={t} i={2 + n} as="li" className="zd-cell">
              <span className="zd-step-n">{String(n + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </R>
          ))}
        </ol>
      </>,
    ),

    s(
      "address",
      "One site, one address",
      "ink",
      <>
        <Kicker i={0}>One site, one address</Kicker>
        <R i={1} as="h2" className="zd-h">
          Google sees Zajel at ten addresses. It should see one.
        </R>
        <R i={2} as="ul" className="zd-hosts">
          <li data-keep="">
            <span className="zd-chips">
              <span className="zd-chip">zajel.com</span>
            </span>
            <span>Keep. The one address Google lists</span>
          </li>
          <li>
            <span className="zd-chips">
              <span className="zd-chip">www.</span>
              <span className="zd-chip">dashboard.</span>
              <span className="zd-chip">mcentral.</span>
            </span>
            <span>Send every page to the same page on zajel.com</span>
          </li>
          <li>
            <span className="zd-chips">
              <span className="zd-chip">stg-book.</span>
            </span>
            <span>Test site: password, then out of Google</span>
          </li>
          <li>
            <span className="zd-chips">
              <span className="zd-chip">zfze.</span>
              <span className="zd-chip">zlite.</span>
              <span className="zd-chip">book.</span>
              <span className="zd-chip">bk.</span>
              <span className="zd-chip">shipper.</span>
            </span>
            <span>Apps and logins: hidden from Google</span>
          </li>
        </R>
        <R i={3} as="p" className="zd-lead">
          Why zajel.com: Google already prefers it, 90% of visits land there, and www already sends people to it.
          Switching to www now would be a second move.
        </R>
      </>,
    ),

    s(
      "pages",
      "The pages we’ll add",
      "light",
      <>
        <Kicker i={0}>The pages we’ll add</Kicker>
        <R i={1} as="h2" className="zd-h">
          117 pages in eight families.
        </R>
        <ul className="zd-families">
          {FAMILIES.map((f, n) => (
            <R key={f.name} i={2 + n} as="li" className="zd-family">
              <span className="zd-family-n">{f.n}</span>
              <span className="zd-family-name">
                {f.name}
                {f.extra && <span className="zd-tag">If approved</span>}
              </span>
              <span className="zd-family-eg">{f.eg}</span>
            </R>
          ))}
        </ul>
        <R i={10} as="p" className="zd-note">
          Each family shares one template and one data file, so pages are quick to build and stay consistent.
        </R>
      </>,
    ),

    s(
      "why",
      "Why we do it",
      "green",
      <>
        <Kicker i={0}>Why we do it</Kicker>
        <R i={1} as="h2" className="zd-h">
          Every search wants its own answer.
        </R>
        <R i={2} as="p" className="zd-lead zd-lead-wide">
          Someone searching “courier to india from dubai” wants India prices, India delivery times and India’s rules.
          A general international page can’t win that search. A page made for India can.
        </R>
        <ul className="zd-steps">
          <R i={3} as="li">
            <h3>One search, one page</h3>
            <p>Each page targets one search that no other page competes for.</p>
          </R>
          <R i={4} as="li">
            <h3>Built from Zajel’s facts</h3>
            <p>Rate cards, branches and delivery times go in once. Change a price once and every page shows it.</p>
          </R>
          <R i={5} as="li">
            <h3>One connected site</h3>
            <p>Hub pages link to every country, emirate and route, so Google reads one organised courier site.</p>
          </R>
        </ul>
      </>,
    ),

    s(
      "inside",
      "Inside one page",
      "light",
      <div className="zd-split">
        <div>
          <Kicker i={0}>Inside one page</Kicker>
          <R i={1} as="h2" className="zd-h zd-h-md">
            Everything one search needs, on one page.
          </R>
          <R i={2} as="div" className="zd-journey">
            <p>
              <span>Someone searches</span>
              <strong>“courier to india from dubai”</strong>
            </p>
            <p>
              <span>They land on</span>
              <strong>zajel.com/international-courier/india</strong>
            </p>
          </R>
          <R i={3} as="p" className="zd-note">
            900 to 1,300 words, real prices with a visible “last updated” date, and the details Google needs to show it
            well.
          </R>
        </div>
        <R i={4} as="ol" className="zd-wire" aria-label="What the page holds">
          <li>Prices by weight, 0.5 to 20 kg</li>
          <li>Delivery time to each Indian city</li>
          <li>Documents you need</li>
          <li>Customs and duty in India</li>
          <li>What you can’t send</li>
          <li>Packing and volumetric weight</li>
          <li>Pickup, drop-off and tracking</li>
          <li>Answers to 6 to 8 common questions</li>
          <li data-cta="">Book a pickup · Get a quote</li>
        </R>
      </div>,
    ),

    s(
      "plan",
      "26 weeks, three waves",
      "light",
      <>
        <Kicker i={0}>The plan</Kicker>
        <R i={1} as="h2" className="zd-h">
          26 weeks, three waves.
        </R>
        <R i={2} as="figure" className="zg">
          <div className="zg-head" aria-hidden>
            <span />
            <span className="zg-weeks">
              {Array.from({ length: 26 }, (_, w) => (
                <span key={w} data-mark={[0, 3, 10, 18, 25].includes(w) ? "" : undefined}>
                  {w + 1}
                </span>
              ))}
            </span>
          </div>
          {GANTT.map((g) => (
            <div key={g.label} className="zg-row">
              <span className="zg-label">
                {g.label}
                <span className="sr-only">
                  {`: weeks ${g.from} to ${g.to}`}
                </span>
              </span>
              <span className="zg-track" aria-hidden>
                <span className="zg-bar" data-kind={g.kind} style={{ gridColumn: `${g.from} / ${g.to + 1}` }} />
              </span>
            </div>
          ))}
          <figcaption className="zc-cap">Week</figcaption>
        </R>
        <R i={3} as="p" className="zd-note">
          About 5 pages a week. That pace holds if Zajel’s rate cards and branch details arrive by week 2 and reviews
          come back within 3 working days.
        </R>
      </>,
    ),

    s(
      "wave1",
      "Wave 1: the first 34 pages",
      "green",
      <>
        <Kicker i={0}>Wave 1 · Weeks 4–10</Kicker>
        <R i={1} as="h2" className="zd-h zd-h-md">
          The 34 pages that matter most go first.
        </R>
        <ol className="zd-wave">
          {WAVE1.map((w, n) => (
            <R key={w.group} i={2 + n} as="li">
              <span className="zd-wave-n">{w.n}</span>
              <span className="zd-wave-g">{w.group}</span>
              <span className="zd-wave-i">{w.items}</span>
            </R>
          ))}
        </ol>
      </>,
    ),

    s(
      "goal",
      "The traffic we aim for",
      "deep",
      <div className="zd-split">
        <div>
          <Kicker i={0}>The goal</Kicker>
          <R i={1} as="h2" className="zd-h">
            Three times the visits from people who don’t know Zajel yet.
          </R>
          <R i={2} as="p" className="zd-lead">
            Each of them is looking for a courier, not for Zajel: new customers, on top of the brand visits Zajel
            already gets.
          </R>
        </div>
        <R i={3} as="figure" className="zc-goal">
          <figcaption className="zc-cap">Visits a month from service searches</figcaption>
          <div className="zc-goal-plot">
            <div className="zc-goal-col" data-part="today">
              <span className="zc-goal-val">≈ 600</span>
              <span className="zc-goal-bar" style={pct(600, 1900)} />
              <span className="zc-goal-label">Today</span>
            </div>
            <div className="zc-goal-col" data-part="goal">
              <span className="zc-goal-val">1,900+</span>
              <span className="zc-goal-bar" style={pct(1900, 1900)} />
              <span className="zc-goal-label">With the new pages</span>
            </div>
          </div>
          <p className="zd-note">
            Expected case: 2.4% of the searches each page targets, once it ranks. Low case 1,100, high case 3,000.
            With moving and storage added, the expected figure is about 3,100.
          </p>
        </R>
      </div>,
    ),

    s(
      "moving",
      "A decision for Zajel: moving & storage",
      "ink",
      <div className="zd-split">
        <div>
          <Kicker i={0}>A decision for Zajel</Kicker>
          <R i={1} as="h2" className="zd-h zd-h-md">
            Moving and storage: the biggest prize, if Zajel offers it.
          </R>
          <R i={2} as="ul" className="zd-chips zd-chips-lg">
            {["Home moving", "Office moving", "International moving", "Self storage", "Car shipping", "Pet relocation", "Excess baggage", "Pharmacy delivery"].map(
              (c) => (
                <li key={c} className="zd-chip">
                  {c}
                </li>
              ),
            )}
          </R>
          <R i={3} as="p" className="zd-lead">
            We only build pages for services Zajel delivers itself or through a named partner. We need a yes or no by
            week 2.
          </R>
        </div>
        <div>
          <R i={4} as="p" className="zd-big">
            49,400
          </R>
          <R i={5} as="p" className="zd-h zd-h-sm">
            searches a month. “Moving company dubai” alone: 10,000 to 100,000.
          </R>
        </div>
      </div>,
    ),

    s(
      "measure",
      "How you’ll know it’s working",
      "light",
      <>
        <Kicker i={0}>Measuring it</Kicker>
        <R i={1} as="h2" className="zd-h">
          How you’ll know it’s working.
        </R>
        <R i={2} as="table" className="zd-table zd-table-measure">
          <thead>
            <tr>
              <th scope="col">What we track</th>
              <th scope="col">Today</th>
              <th scope="col">Goal</th>
            </tr>
          </thead>
          <tbody>
            {MEASURES.map((m) => (
              <tr key={m.what}>
                <th scope="row">{m.what}</th>
                <td>{m.today}</td>
                <td className="zd-em">{m.goal}</td>
              </tr>
            ))}
          </tbody>
        </R>
        <R i={3} as="p" className="zd-note">
          A report every month, from Search Console, Analytics and a rank tracker.
        </R>
      </>,
    ),

    s(
      "needs",
      "What we need from Zajel",
      "light",
      <>
        <Kicker i={0}>What we need from Zajel</Kicker>
        <R i={1} as="h2" className="zd-h">
          Work starts the day these arrive.
        </R>
        <div className="zd-needs">
          <R i={2} as="section">
            <h3>This week</h3>
            <ul>
              <li>Confirm zajel.com as the main address</li>
              <li>Name someone to renew the security certificate. It expires on 28 November</li>
              <li>Let the live site deploy from the code repository, with preview links</li>
            </ul>
          </R>
          <R i={3} as="section">
            <h3>By week 2</h3>
            <ul>
              <li>Courier and cargo rate cards, per kg, with surcharges</li>
              <li>Domestic prices, cut-off times and delivery promises</li>
              <li>Branches: addresses, hours, phones, photos and Google Business Profile access</li>
              <li>Licences, customs codes, certificates and two case studies</li>
              <li>Approved wording for the Emirates ID page</li>
              <li>A yes or no on moving, storage and the other extra services</li>
              <li>One reviewer who replies within 3 working days</li>
            </ul>
          </R>
        </div>
      </>,
    ),

    s(
      "next",
      "Let’s start",
      "green",
      <>
        <Kicker i={0}>Next</Kicker>
        <R i={1} as="h2" className="zd-h zd-h-xl">
          Let’s make zajel.com the courier site people find.
        </R>
        <R i={2} as="ul" className="zd-downloads" aria-label="Downloads">
          {downloads.map((d) => (
            <li key={d.href}>
              <a href={`https://${CANONICAL_HOST}${d.href}`} download>
                <span className="zd-dl-label">{d.label}</span>
                <span className="zd-dl-meta">{d.meta}</span>
                <span className="zd-dl-go" aria-hidden>
                  ↓
                </span>
              </a>
            </li>
          ))}
        </R>
        <R i={3} as="p" className="zd-contact">
          Althameem · Marketlube ·{" "}
          <a href="mailto:hello@marketlube.in">hello@marketlube.in</a> · marketlube.in
        </R>
      </>,
    ),
  ];
}
