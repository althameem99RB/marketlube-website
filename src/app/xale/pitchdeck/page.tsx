/**
 * /xale/pitchdeck: the private Xale investor deck (trial, 11 Oct 2026). Behind a password (gate.ts), never indexed,
 * never in a sitemap, never linked from the site. Rendered on each request, so the build writes no HTML for it.
 *
 * Every Xale fact here is one marketlube.in already publishes (docs/CONSENT-REGISTER.md, the Xale rows; the case
 * study in src/content/case-studies.ts), and every market figure names its source and date. Anything only the
 * founders know (revenue, paying customers, pricing, team, terms) shows as a marked slot to fill: <Fill>.
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { cookies } from "next/headers";
import { unlock } from "./actions";
import { COOKIE, tokenOf } from "./gate";
import s from "./deck.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Xale: investor deck (private)" },
  description: "Private.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const IMG = "/case-studies/xale";

/** A slot only the founders can fill (shown in amber, so nothing unfilled can pass for a fact) */
function Fill({ children }: { children: ReactNode }) {
  return <span className={s.fill}>{children}</span>;
}

function Slide({ n, eyebrow, title, dark, children }: { n: number; eyebrow: string; title: ReactNode; dark?: boolean; children?: ReactNode }) {
  return (
    <section className={`${s.slide} ${dark ? s.dark : ""}`} id={`s${n}`} aria-labelledby={`t${n}`}>
      <div className={s.inner}>
        <p className={s.eyebrow}>
          <span className={s.num}>{String(n).padStart(2, "0")}</span>
          {eyebrow}
        </p>
        <h2 className={s.title} id={`t${n}`}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Gate({ wrong }: { wrong: boolean }) {
  return (
    <div className={s.gate}>
      <form action={unlock} className={s.gateCard}>
        <Image src={`${IMG}/xale-logo-mark.webp`} alt="" width={56} height={56} className={s.gateLogo} />
        <h1 className={s.gateTitle}>Xale: investor deck</h1>
        <p className={s.gateText}>This page is private. Enter the password you were given.</p>
        <label className={s.srOnly} htmlFor="password">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={s.gateInput} placeholder="Password" autoFocus />
        {wrong && <p className={s.gateWrong}>That password is not right. Try again.</p>}
        <button type="submit" className={s.gateBtn}>
          Open the deck
        </button>
      </form>
    </div>
  );
}

export default async function XalePitchDeck({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const ok = (await cookies()).get(COOKIE)?.value === tokenOf();
  if (!ok) return <Gate wrong={(await searchParams).wrong === "1"} />;

  return (
    <main className={s.deck}>
      <p className={s.draft}>Confidential · trial draft of 11 Oct 2026 · amber slots are for the founders to fill</p>

      {/* 1. Cover */}
      <section className={`${s.slide} ${s.cover}`} aria-labelledby="t1">
        <div className={s.inner}>
          <div className={s.coverGrid}>
            <div>
              <Image src={`${IMG}/xale-logo-mark.webp`} alt="Xale" width={72} height={72} className={s.logo} priority />
              <h1 className={s.coverTitle} id="t1">
                Xale CRM
              </h1>
              <p className={s.coverLine}>The CRM for study abroad consultancies and academies, built in Kerala with AI that speaks Malayalam and English.</p>
              <p className={s.coverAsk}>
                Raising <strong>₹10 Cr</strong>{" "}to take Xale to every study abroad and education team in India and beyond
              </p>
              <p className={s.coverMeta}>Xale Private Limited · Kozhikode, Kerala · from the house of Marketlube</p>
            </div>
            <div className={s.coverShot}>
              <Image src={`${IMG}/xale-home-hero-desktop.webp`} alt="Xale CRM's home page, October 2026" width={1440} height={900} sizes="(min-width: 1024px) 50vw, 100vw" priority />
            </div>
          </div>
        </div>
      </section>

      <Slide n={2} eyebrow="The problem" title="A study abroad student is one person, four applications and three teams. Most consultancies run that on spreadsheets and WhatsApp groups.">
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>Many decisions per student</h3>
            <p>Four universities, an offer, a deposit, a visa, maybe a loan and a scholarship. Each step has its own papers and deadlines.</p>
          </div>
          <div className={s.card}>
            <h3>Many hands per lead</h3>
            <p>A telecaller, a counsellor and a visa officer each own a piece. Leads leak at every hand-off.</p>
          </div>
          <div className={s.card}>
            <h3>Generic CRMs do not fit</h3>
            <p>One deal per student hides the four applications. Teams fall back to sheets, staff WhatsApp groups and memory.</p>
          </div>
        </div>
      </Slide>

      <Slide n={3} eyebrow="The product" title="One pipeline from first enquiry to enrolled student." dark>
        <div className={s.split}>
          <ul className={s.list}>
            <li>
              <strong>One deal per university application,</strong>{" "}each with its own stage, owner, payments and team chat; the student counts once
            </li>
            <li>
              <strong>Enquiry, qualify, application, deposit, visa, enrolled</strong>{" "}ready on day one; stage rules block a move until the named documents are in
            </li>
            <li>
              <strong>Leads at the source:</strong>{" "}Meta lead ads with campaign and form tags, website forms, WhatsApp through the official Cloud API
            </li>
            <li>
              <strong>Android counsellor app:</strong>{" "}syncs each call from the counsellor&apos;s own phone to the right lead, with its recording
            </li>
            <li>
              <strong>Xale AI:</strong>{" "}answers questions from the team&apos;s own data, by chat or voice, in Malayalam or English; an AI telecaller; automations with plain-English run logs
            </li>
            <li>
              <strong>Six industry templates,</strong>{" "}from study abroad to academies and travel
            </li>
          </ul>
          <div className={s.shot}>
            <Image src={`${IMG}/xale-feature-grid.webp`} alt="Xale's feature grid on xale.in" width={1240} height={1625} sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </Slide>

      <Slide n={4} eyebrow="Traction" title="Live, used by education teams, and found on search and AI answers.">
        <div className={s.stats}>
          <div className={s.stat}>
            <b>1,000+</b>
            <span>users (Xale&apos;s own figure, Oct 2026)</span>
          </div>
          <div className={s.stat}>
            <b>5 lakh+</b>
            <span>leads handled (Xale&apos;s own figure, Oct 2026)</span>
          </div>
          <div className={s.stat}>
            <b>
              <Fill>[paying customers]</Fill>
            </b>
            <span>paying accounts today</span>
          </div>
          <div className={s.stat}>
            <b>
              <Fill>[₹ MRR]</Fill>
            </b>
            <span>
              monthly recurring revenue, growing <Fill>[% a month]</Fill>
            </span>
          </div>
        </div>
        <p className={s.lead}>Used by teams at JAIN, Sterling Study Abroad, Skymark Education, Campusways, Clarix Education, Adi Group of Institutions and Grow Learn (the list xale.in publishes).</p>
        <div className={s.split}>
          <ul className={s.list}>
            <li>On Google&apos;s first page for &quot;best academy crm&quot; (the founder&apos;s own search, 7 Oct 2026)</li>
            <li>&quot;xale crm&quot; #1 on Bing India (checked 28 Sep 2026)</li>
            <li>
              Churn <Fill>[% a month]</Fill> · net revenue retention <Fill>[%]</Fill> · sales cycle <Fill>[days]</Fill>
            </li>
          </ul>
          <div className={s.shot}>
            <Image src={`${IMG}/serp-best-academy-crm-2026-10-07.webp`} alt="Google results for best academy crm, 7 Oct 2026" width={1500} height={923} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </Slide>

      <Slide n={5} eyebrow="The market" title="Over 12 lakh Indian students study abroad, and the software that serves their counsellors is a growing market." dark>
        <div className={s.stats}>
          <div className={s.stat}>
            <b>12.5 lakh</b>
            <span>Indian students in higher education abroad (MEA, as of 1 Jan 2025, tabled in Parliament Dec 2025)</span>
          </div>
          <div className={s.stat}>
            <b>USD 2.5 to 2.8 bn</b>
            <span>global education CRM market, 2025; about USD 7 bn by 2034 (Dataintelo, MarketIntelo)</span>
          </div>
          <div className={s.stat}>
            <b>USD 2.3 bn</b>
            <span>India CRM market, 2024; USD 5.2 bn by 2033, 9.4% a year (IMARC)</span>
          </div>
        </div>
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>Total market</h3>
            <p>
              Education teams in India and abroad that recruit students: <Fill>[count]</Fill> × <Fill>[₹ a year]</Fill> = <Fill>[₹ Cr]</Fill>
            </p>
          </div>
          <div className={s.card}>
            <h3>What we can serve</h3>
            <p>
              Study abroad consultancies and academies in India: <Fill>[count]</Fill> × <Fill>[₹ a year]</Fill> = <Fill>[₹ Cr]</Fill>
            </p>
          </div>
          <div className={s.card}>
            <h3>What we will win in 3 years</h3>
            <p>
              <Fill>[accounts]</Fill> accounts × <Fill>[₹ a year]</Fill> = <Fill>[₹ Cr ARR]</Fill>
            </p>
          </div>
        </div>
        <p className={s.note}>
          Honest note: higher education enrolments abroad fell 5.7% in 2025 after three years of growth (1.33 million in 2024, MEA data via ICEF Monitor), and some Kerala consultancies cut back. A slower market pushes consultancies to work every lead, which is what Xale is for.
        </p>
      </Slide>

      <Slide n={6} eyebrow="Business model" title="Software as a service, priced per team, with add-ons on top.">
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>Plans</h3>
            <p>
              <Fill>[plan names and ₹ per user a month]</Fill>
            </p>
          </div>
          <div className={s.card}>
            <h3>Per account</h3>
            <p>
              Average revenue <Fill>[₹ a year]</Fill> · gross margin <Fill>[%]</Fill>
            </p>
          </div>
          <div className={s.card}>
            <h3>Unit economics</h3>
            <p>
              Cost to win a customer <Fill>[₹]</Fill> · customer lifetime value <Fill>[₹]</Fill> · payback <Fill>[months]</Fill>
            </p>
          </div>
        </div>
        <p className={s.lead}>Add-ons that grow revenue per account: the AI telecaller, WhatsApp, more branches and seats, and the Android app for every counsellor.</p>
      </Slide>

      <Slide n={7} eyebrow="How we grow" title="We already know how to win customers online: Marketlube is our growth team." dark>
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>Search and AI answers</h3>
            <p>Location and industry pages, a public facts page and AI-crawler-ready files. Xale ranks on Google and Bing for its category today.</p>
          </div>
          <div className={s.card}>
            <h3>Ads and video</h3>
            <p>Meta lead ads for education teams, and ten short product videos made in-house.</p>
          </div>
          <div className={s.card}>
            <h3>Sales and partners</h3>
            <p>
              Demos and onboarding by a sales team; partners in <Fill>[cities and countries]</Fill>.
            </p>
          </div>
        </div>
        <p className={s.lead}>
          Order: Kerala first, then <Fill>[Indian cities]</Fill>, then <Fill>[countries]</Fill>.
        </p>
      </Slide>

      <Slide n={8} eyebrow="Competition" title="Generic CRMs are too broad. Big education suites are too heavy. Xale is built for the consultancy itself.">
        <div className={s.table}>
          <div className={s.row}>
            <span />
            <b>Generic CRMs</b>
            <b>Education suites</b>
            <b>Xale</b>
          </div>
          <div className={s.row}>
            <span>Examples</span>
            <span>Salesforce, Zoho, HubSpot</span>
            <span>LeadSquared, Meritto</span>
            <span>Xale CRM</span>
          </div>
          <div className={s.row}>
            <span>One deal per application</span>
            <span>Custom build</span>
            <span>
              <Fill>[check]</Fill>
            </span>
            <span>Ready on day one</span>
          </div>
          <div className={s.row}>
            <span>AI in Malayalam and English</span>
            <span>
              <Fill>[check]</Fill>
            </span>
            <span>
              <Fill>[check]</Fill>
            </span>
            <span>Yes</span>
          </div>
          <div className={s.row}>
            <span>Counsellor&apos;s own phone calls synced</span>
            <span>
              <Fill>[check]</Fill>
            </span>
            <span>
              <Fill>[check]</Fill>
            </span>
            <span>Yes, no per-minute charges</span>
          </div>
          <div className={s.row}>
            <span>Price for a 10-person team</span>
            <span>
              <Fill>[₹]</Fill>
            </span>
            <span>
              <Fill>[₹]</Fill>
            </span>
            <span>
              <Fill>[₹]</Fill>
            </span>
          </div>
        </div>
        <p className={s.note}>Check each competitor cell on their own pages before sharing this deck.</p>
      </Slide>

      <Slide n={9} eyebrow="The ask" title={<>₹10 Cr to make Xale the default CRM for education teams.</>} dark>
        <div className={s.split}>
          <div>
            <h3 className={s.h3}>Use of funds (draft, for the founders to set)</h3>
            <div className={s.bars}>
              {[
                ["Marketing: search, ads, video, events", 35],
                ["Sales and customer success", 30],
                ["Product and AI", 25],
                ["Operations and reserve", 10],
              ].map(([label, pct]) => (
                <div key={label as string} className={s.bar}>
                  <span>{label}</span>
                  <i style={{ width: `${pct}%` }} />
                  <b>
                    {pct}% · ₹{((10 * (pct as number)) / 100).toFixed(1)} Cr
                  </b>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className={s.h3}>What the money buys (18 to 24 months)</h3>
            <ul className={s.list}>
              <li>
                <Fill>[paying accounts]</Fill> paying accounts and <Fill>[₹ ARR]</Fill> a year in revenue
              </li>
              <li>
                Teams in <Fill>[cities and countries]</Fill>
              </li>
              <li>
                <Fill>[product milestones]</Fill>
              </li>
            </ul>
            <p className={s.lead}>
              Round: <Fill>[equity offered]</Fill> at <Fill>[pre-money valuation]</Fill>, as <Fill>[CCPS or a note]</Fill>.
            </p>
          </div>
        </div>
      </Slide>

      <Slide n={10} eyebrow="The team" title="Four partners who have built and grown software and brands from Kerala.">
        <div className={s.team}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={s.card}>
              <h3>
                <Fill>[Partner {i}: name]</Fill>
              </h3>
              <p>
                <Fill>[role, 25% today, what they own]</Fill>
              </p>
            </div>
          ))}
        </div>
        <p className={s.lead}>Behind Xale: Marketlube, the growth partner in Calicut that runs Xale&apos;s search, ads and video.</p>
      </Slide>

      <Slide n={11} eyebrow="Thank you" title="Let us talk." dark>
        <p className={s.lead}>
          <Fill>[name, phone and email for investors]</Fill>
        </p>
        <h3 className={s.h3}>Sources (read 11 Oct 2026)</h3>
        <ul className={s.sources}>
          <li>Ministry of External Affairs, Indian students abroad, tabled in Parliament, December 2025 (mea.gov.in)</li>
          <li>ICEF Monitor, &quot;The number of Indian students abroad fell in 2025&quot;, December 2025</li>
          <li>Dataintelo and MarketIntelo, education CRM market reports, 2025 estimates</li>
          <li>IMARC Group, India customer relationship management market, 2024 to 2033</li>
          <li>Xale&apos;s users, leads, customer list and features: xale.in and marketlube.in&apos;s Xale case study, October 2026</li>
        </ul>
        <p className={s.note}>Market reports differ widely by scope; check each figure in the report itself before an investor meeting.</p>
      </Slide>
    </main>
  );
}
