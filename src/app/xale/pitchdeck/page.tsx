/**
 * /xale/pitchdeck: the private Xale investor deck (trial, 11 Oct 2026). Behind a password (gate.ts), never indexed,
 * never in a sitemap, never linked from the site. Rendered on each request, so the build writes no HTML for it.
 *
 * Sources: the founders' own figures (11 Oct 2026: users by customer, price, history, switches, the AI calling agent
 * in production); Xale facts marketlube.in already publishes (docs/CONSENT-REGISTER.md, the Xale case study);
 * market figures with their source and date. Plans and targets are marked "draft" for the founders to confirm, and
 * anything only they can give shows as an amber slot (<Fill>).
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { cookies } from "next/headers";
import { unlock } from "./actions";
import { Motion } from "./Motion";
import { COOKIE, tokenOf } from "./gate";
import s from "./deck.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Xale: investor deck (private)" },
  description: "Private.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const IMG = "/case-studies/xale";

/* ———————— the founders' figures (11 Oct 2026) ———————— */

const PRICE = 1000; // ₹ per user a month
const CUSTOMERS = [
  { name: "Skymark Education", users: 80 },
  { name: "Sterling Study Abroad", users: 50 },
  { name: "Adi Group of Institutions", users: 50 },
  { name: "JAIN University, SOF", users: 20 },
] as const;
const USERS = 200; // "200+ users"
const NAMED = CUSTOMERS.reduce((n, c) => n + c.users, 0); // 200
const MRR = USERS * PRICE; // ₹2,00,000 at list price
const ARR = MRR * 12; // ₹24,00,000

/** Draft plan for the ₹10 Cr (for the founders to confirm) */
const FUNDS = [
  { label: "Sales and onboarding teams: Kerala, Tamil Nadu, Karnataka, then the rest of India", cr: 3.0 },
  { label: "Marketing: search and AI answers, Meta ads, video, events, a partner programme", cr: 3.0 },
  { label: "AI voice agents: Tamil, Kannada and more languages, telephony and model costs at scale", cr: 2.0 },
  { label: "Product and engineering hires: mobile, integrations, security", cr: 1.5 },
  { label: "Reserve and compliance", cr: 0.5 },
] as const;

/** Draft seat targets at the list price (seats alone; AI agents come on top) */
const TARGETS = [
  { when: "Today", seats: USERS },
  { when: "Month 12", seats: 1500 },
  { when: "Month 24", seats: 5000 },
] as const;

/** The partners (names and roles as xale.in and marketlube.in print them; the fourth to come from the founders) */
const TEAM = [
  { name: "Althameem Ali", initials: "AA", role: "Co-founder, Sales Head and Director. AI consultant and SEO expert" },
  { name: "Fidal P", initials: "FP", role: "Co-founder, Sales Head and Director. Digital marketing consultant" },
  { name: "Arjun CV", initials: "AC", role: "Co-founder and Director" },
] as const;

const USE_CASES = [
  { title: "Academic counsellor", text: "Calls every new study abroad or admission enquiry within a minute, day or night, qualifies it and books a counselling slot." },
  { title: "Used car showroom", text: "Answers ad enquiries, asks budget and model, and books a test drive or a showroom visit." },
  { title: "Real estate", text: "Qualifies buyers from portals and ads, and books site visits for the sales team." },
  { title: "Clinics and hospitals", text: "Books and confirms appointments, and calls patients the day before." },
  { title: "Coaching and academies", text: "Follows up demo-class leads and reminds students about fees and batches." },
  { title: "Insurance renewals", text: "Calls policy holders before renewal and passes interested ones to an agent." },
  { title: "Payment reminders", text: "Polite reminders for EMIs, fees and bills, with a link to pay." },
  { title: "Hotels and resorts", text: "Handles booking enquiries after the front desk closes." },
  { title: "Vehicle service centres", text: "Reminds owners when service is due and books the slot." },
  { title: "Online stores", text: "Confirms cash-on-delivery orders before dispatch, cutting returns." },
] as const;

const inr = (n: number) => n.toLocaleString("en-IN");
/** ₹ in lakh below a crore, in crore from one */
const money = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(1)} Cr` : `₹${inr(n / 1e5)} lakh`);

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

  const maxUsers = Math.max(...CUSTOMERS.map((c) => c.users));
  const totalCr = FUNDS.reduce((n, f) => n + f.cr, 0);

  return (
    <main className={s.deck} data-deck>
      <Motion />
      <p className={s.draft}>Confidential · trial draft of 11 Oct 2026 · amber slots are for the founders to fill</p>

      {/* 1. Cover */}
      <section className={`${s.slide} ${s.cover}`} aria-labelledby="t1">
        <div className={s.inner}>
          <div className={s.coverGrid}>
            <div>
              <Image src={`${IMG}/xale-logo-mark.webp`} alt="Xale" width={72} height={72} className={s.logo} priority />
              <h1 className={s.coverTitle} id="t1">
                <span className={s.grad}>Xale</span>
              </h1>
              <p className={s.coverLine}>The AI CRM and voice agents for Indian businesses that sell on calls and WhatsApp. Built for education first, in Malayalam and English.</p>
              <p className={s.coverAsk}>
                Raising <strong>₹10 Cr</strong> to scale a product that enterprise teams already pay for and switch to
              </p>
              <p className={s.coverMeta}>Xale Private Limited · Kozhikode, Kerala · building since 2024</p>
            </div>
            <div className={s.coverShot}>
              <Image src={`${IMG}/xale-home-hero-desktop.webp`} alt="Xale CRM's home page, October 2026" width={1440} height={900} sizes="(min-width: 1024px) 50vw, 100vw" priority />
            </div>
          </div>
        </div>
      </section>

      <Slide n={2} eyebrow="In one minute" title="Four people built a CRM that big education brands pay for, and moved them off LeadSquared, Meritto and Zoho. Now we scale it." dark>
        <div className={s.stats}>
          <div className={s.stat}>
            <b data-count={USERS} data-suffix="+">{USERS}+</b>
            <span>paying users today</span>
          </div>
          <div className={s.stat}>
            <b data-count={PRICE} data-prefix="₹">₹{inr(PRICE)}</b>
            <span>per user a month</span>
          </div>
          <div className={s.stat}>
            <b>Same day</b>
            <span>onboarding (up to a week for complex setups); others take 2 to 3 months</span>
          </div>
          <div className={s.stat}>
            <b>Live</b>
            <span>AI calling agent in Malayalam and English, in production with clients</span>
          </div>
        </div>
      </Slide>

      <Slide n={3} eyebrow="The problem" title="Leads come in all day and all night. Teams work office hours, juggle generic CRMs and lose students and sales at every hand-off.">
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>Leads go cold after hours</h3>
            <p>Ads and WhatsApp bring enquiries at night and on Sundays. By the time a person calls back, the lead has talked to someone else.</p>
          </div>
          <div className={s.card}>
            <h3>Generic CRMs do not fit</h3>
            <p>A study abroad student is one person, four applications and three teams. Most CRMs see one deal, so teams fall back to sheets and WhatsApp groups.</p>
          </div>
          <div className={s.card}>
            <h3>Slow to set up, slow to change</h3>
            <p>Big CRMs take 2 to 3 months to set up, and every change waits on a partner or a ticket.</p>
          </div>
        </div>
      </Slide>

      <Slide n={4} eyebrow="The product" title="One CRM, a mobile app and AI that answers, reports and calls." dark>
        <div className={s.split}>
          <ul className={s.list}>
            <li>
              <strong>Built for the industry:</strong>{" "}one deal per university application, stage rules, parallel tracks for loans and visas, six industry templates
            </li>
            <li>
              <strong>Leads at the source:</strong>{" "}Meta lead ads, website forms and WhatsApp, captured and assigned automatically
            </li>
            <li>
              <strong>Mobile app used by enterprise teams:</strong>{" "}every call from the counsellor&apos;s own phone synced to the right lead, with its recording
            </li>
            <li>
              <strong>Ask Xale:</strong>{" "}&quot;Who made the most calls today?&quot; &quot;Who had the best conversion?&quot; &quot;Who brought the most revenue?&quot; Answers on the go, from the team&apos;s own data
            </li>
            <li>
              <strong>Automation builder:</strong>{" "}teams build their own automations in a dedicated module, without waiting on us
            </li>
            <li>
              <strong>Languages:</strong>{" "}Malayalam and English today; Tamil and Kannada next
            </li>
          </ul>
          <div className={s.shot}>
            <Image src={`${IMG}/xale-feature-grid.webp`} alt="Xale's feature grid on xale.in" width={1240} height={1625} sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </Slide>

      <Slide n={5} eyebrow="The AI calling agent" title="A Malayalam and English voice agent, live in production, that works when your staff do not.">
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>The gap</h3>
            <p>We found no native Malayalam calling agent being marketed or positioned well. Malayalam-speaking businesses in Kerala and the Gulf have had no real option.</p>
          </div>
          <div className={s.card}>
            <h3>The offer</h3>
            <p>
              An agent that calls, qualifies and books, round the clock. A Kerala telecaller costs about ₹15,000 to ₹25,000 a month for office hours; voice AI in India runs about ₹3 to ₹6 a minute (2026 price lists).
            </p>
          </div>
          <div className={s.card}>
            <h3>The proof</h3>
            <p>Already rolled out to Xale&apos;s clients in production, alongside the CRM they use every day. No other team has to switch tools to use it.</p>
          </div>
        </div>
        <h3 className={s.h3}>Ten places it fits, beyond education</h3>
        <div className={s.uses}>
          {USE_CASES.map((u, i) => (
            <div key={u.title} className={s.use}>
              <span className={s.useNum}>{String(i + 1).padStart(2, "0")}</span>
              <h4>{u.title}</h4>
              <p>{u.text}</p>
            </div>
          ))}
        </div>
      </Slide>

      <Slide n={6} eyebrow="Traction" title={`${USERS}+ paying users at ₹${inr(PRICE)} a user a month, from brands that switched to us.`} dark>
        <div className={s.split}>
          <div>
            <h3 className={s.h3}>Users by customer (the founders&apos; figures, Oct 2026)</h3>
            <div className={s.bars}>
              {CUSTOMERS.map((c) => (
                <div key={c.name} className={s.bar}>
                  <span>{c.name}</span>
                  <i style={{ width: `${(c.users / maxUsers) * 100}%` }} />
                  <b>{c.users}+</b>
                </div>
              ))}
              <div className={s.bar}>
                <span>Smaller teams in the industry</span>
                <i style={{ width: "8%", opacity: 0.5 }} />
                <b>the rest</b>
              </div>
            </div>
            <p className={s.note}>
              The four named customers alone are {NAMED}+ users. At the list price, {USERS} users is about ₹{inr(MRR)} a month, ₹{inr(ARR)} a year, before the AI agents.
            </p>
          </div>
          <ul className={s.list}>
            <li>Building and testing with big brands since 2024; ready to scale now</li>
            <li>Teams switched to Xale from LeadSquared, Meritto and Zoho at a similar price</li>
            <li>5 lakh+ leads handled in Xale (Xale&apos;s own figure, Oct 2026)</li>
            <li>On Google&apos;s first page for &quot;best academy crm&quot; (7 Oct 2026) and #1 on Bing India for &quot;xale crm&quot; (28 Sep 2026)</li>
          </ul>
        </div>
      </Slide>

      <Slide n={7} eyebrow="Why teams switch" title="Same price as the big names. Faster to set up, faster to change, faster to answer.">
        <div className={s.table}>
          <div className={s.row}>
            <span />
            <b>LeadSquared, Meritto, Zoho</b>
            <b>Xale</b>
          </div>
          <div className={s.row}>
            <span>Onboarding</span>
            <span>2 to 3 months (what customers told us)</span>
            <span>Same day; up to a week for complex setups</span>
          </div>
          <div className={s.row}>
            <span>Customisation</span>
            <span>Through partners and tickets</span>
            <span>Done by our team, fast</span>
          </div>
          <div className={s.row}>
            <span>Automations</span>
            <span>Workflow tools for admins</span>
            <span>A dedicated module the team uses itself</span>
          </div>
          <div className={s.row}>
            <span>Support</span>
            <span>Queues and tiers</span>
            <span>Direct and same day</span>
          </div>
          <div className={s.row}>
            <span>AI calling in Malayalam</span>
            <span>Not marketed in Malayalam (our read, Oct 2026)</span>
            <span>Live in production</span>
          </div>
          <div className={s.row}>
            <span>Price</span>
            <span>Similar</span>
            <span>₹{inr(PRICE)} a user a month</span>
          </div>
        </div>
        <p className={s.note}>Competitor rows are our customers&apos; experience; check each on the competitor&apos;s own pages before sharing this deck widely.</p>
      </Slide>

      <Slide n={8} eyebrow="The market" title="Start with education, where we already win. Then every South Indian business that sells on calls." dark>
        <div className={s.stats}>
          <div className={s.stat}>
            <b data-count="12.5" data-decimals="1" data-suffix=" lakh">12.5 lakh</b>
            <span>Indian students in higher education abroad (MEA, as of 1 Jan 2025, tabled Dec 2025)</span>
          </div>
          <div className={s.stat}>
            <b>USD 2.5 to 2.8 bn</b>
            <span>global education CRM market, 2025; about USD 7 bn by 2034 (Dataintelo, MarketIntelo)</span>
          </div>
          <div className={s.stat}>
            <b data-count="2.3" data-decimals="1" data-prefix="USD " data-suffix=" bn">USD 2.3 bn</b>
            <span>India CRM market, 2024; USD 5.2 bn by 2033, 9.4% a year (IMARC)</span>
          </div>
        </div>
        <div className={s.cols3}>
          <div className={s.card}>
            <h3>1. Education, India</h3>
            <p>Study abroad consultancies, universities, colleges and academies: the market we already sell to.</p>
          </div>
          <div className={s.card}>
            <h3>2. South India by language</h3>
            <p>Tamil and Kannada next: the same product for Tamil Nadu and Karnataka, where English-only tools fall short.</p>
          </div>
          <div className={s.card}>
            <h3>3. Voice agents across industries</h3>
            <p>Car showrooms, real estate, clinics, insurance and more: any business that loses leads after office hours.</p>
          </div>
        </div>
        <p className={s.note}>
          How big seats alone can get: 1,000 teams × 20 users × ₹{inr(PRICE)} × 12 months = ₹24 Cr a year. Higher education enrolments abroad fell 5.7% in 2025 (MEA data via ICEF Monitor); a tighter market makes every lead count, which is what Xale is for.
        </p>
      </Slide>

      <Slide n={9} eyebrow="Why ₹10 Cr, why now" title="The product is built and proven. The money goes into selling it, not finding it.">
        <div className={s.why}>
          {[
            ["Built lean", "Four people built the CRM, the mobile app and the AI agents. Every rupee raised goes to growth."],
            ["Proven with big brands", "Tested since 2024 with Skymark, Sterling, Adi Group and JAIN, who pay for 200+ users."],
            ["Wins against incumbents", "Teams left LeadSquared, Meritto and Zoho for Xale at a similar price."],
            ["A window in voice AI", "A live Malayalam calling agent, before others localise. Speed now decides who owns the category."],
            ["Languages open South India", "Tamil and Kannada turn one state into three, with the same product."],
            ["A growth engine in-house", "Marketlube runs Xale's search, ads and video, so customers cost less to win."],
          ].map(([h, p]) => (
            <div key={h} className={s.card}>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </Slide>

      <Slide n={10} eyebrow="Use of funds (draft)" title="₹10 Cr over 24 months: teams on the ground, demand, and voice AI in more languages." dark>
        <div className={s.split}>
          <div className={s.bars}>
            {FUNDS.map((f) => (
              <div key={f.label} className={s.bar}>
                <span>{f.label}</span>
                <i style={{ width: `${(f.cr / 3) * 100}%` }} />
                <b>₹{f.cr.toFixed(1)} Cr</b>
              </div>
            ))}
            <div className={s.bar}>
              <span>
                <strong>Total</strong>
              </span>
              <b>₹{totalCr.toFixed(1)} Cr</b>
            </div>
          </div>
          <div>
            <h3 className={s.h3}>Targets (draft, at ₹{inr(PRICE)} a user a month)</h3>
            <div className={s.table}>
              <div className={s.row3}>
                <b>When</b>
                <b>Paid users</b>
                <b>Yearly revenue from seats</b>
              </div>
              {TARGETS.map((t) => (
                <div key={t.when} className={s.row3}>
                  <span>{t.when}</span>
                  <span>{inr(t.seats)}</span>
                  <span>{money(t.seats * PRICE * 12)}</span>
                </div>
              ))}
            </div>
            <p className={s.note}>
              Plus the AI agents: 100 businesses × 2,000 minutes a month × ₹5 a minute is about ₹1.2 Cr a year by month 24 (draft). Seats at the list price; the founders set the final targets.
            </p>
          </div>
        </div>
      </Slide>

      <Slide n={11} eyebrow="The team" title="Four partners. One product. Built in Kerala since 2024.">
        <div className={s.team}>
          {TEAM.map((m) => (
            <div key={m.name} className={s.person}>
              <span className={s.avatar} aria-hidden>
                {m.initials}
              </span>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
          <div className={s.person}>
            <span className={s.avatar} aria-hidden>
              4
            </span>
            <h3>
              <Fill>[Partner 4: name]</Fill>
            </h3>
            <p>
              <Fill>[role and what they own]</Fill>
            </p>
          </div>
        </div>
        <p className={s.lead}>Four partners, 25% each today. Behind Xale&apos;s growth: Marketlube, the growth partner in Calicut, runs its search, ads and video.</p>
      </Slide>

      <Slide n={12} eyebrow="The ask" title="₹10 Cr to make Xale the CRM and voice agent South India runs on." dark>
        <div className={s.askGrid}>
          <div className={s.askCard}>
            <span>The round</span>
            <b data-count="10" data-prefix="₹" data-suffix=" Cr">₹10 Cr</b>
            <p>Proposed: up to 20% equity (about ₹40 Cr before the money), as compulsorily convertible preference shares. Open to discuss.</p>
          </div>
          <div className={s.askCard}>
            <span>Talk to us</span>
            <b className={s.askName}>Althameem Ali</b>
            <p>Co-founder, Xale · hello@marketlube.in · +91 90616 63675 · Kozhikode, Kerala</p>
          </div>
        </div>
        <h3 className={s.h3}>Sources (read 11 Oct 2026)</h3>
        <ul className={s.sources}>
          <li>Users by customer, price, history, switches and the AI agent: Xale&apos;s founders, 11 Oct 2026</li>
          <li>Ministry of External Affairs, Indian students abroad, tabled in Parliament, December 2025 (mea.gov.in)</li>
          <li>ICEF Monitor, &quot;The number of Indian students abroad fell in 2025&quot;, December 2025</li>
          <li>Dataintelo and MarketIntelo, education CRM market reports, 2025 estimates</li>
          <li>IMARC Group, India customer relationship management market, 2024 to 2033</li>
          <li>Leads handled, features and rankings: xale.in and marketlube.in&apos;s Xale case study, October 2026</li>
        </ul>
      </Slide>
    </main>
  );
}
