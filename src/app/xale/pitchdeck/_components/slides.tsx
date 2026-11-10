import type { CSSProperties, ElementType, ReactNode } from "react";
import type { DeckSlide } from "@/components/deck/Deck";

/*
 * The Xale investor deck's 15 slides, in the look of Xale's own Instagram (xale-deck.css).
 * Sources: the founders' own figures (clients and users, 10 Nov 2026; price, history, switches, the AI calling
 * agent in production, 11 Oct 2026; three partners, 6 Nov 2026); Xale facts marketlube.in already publishes (the Xale
 * case study, xale.in); market figures with their source and date on the slide. Plans and targets are marked
 * "draft" for the founders to confirm. Server only: the slides reach the browser after the password.
 */

type Theme = "mint" | "ink" | "light";

/* ---------- the founders' figures ---------- */

const PRICE = 1000; // ₹ per user a month (11 Oct 2026)
/** Xale's clients and their users today (the founder's list, 10 Nov 2026), most users first */
const CUSTOMERS = [
  { name: "Skymark Education", users: 75 },
  { name: "Sterling Study Abroad", users: 45 },
  { name: "Adi Group of Institutions", users: 45 },
  { name: "Speakeazy", users: 35 },
  { name: "Growlearn", users: 10 },
  { name: "Broken English", users: 10 },
  { name: "JAIN University", users: 10 },
  { name: "Sterling Travels", users: 5 },
  { name: "VONA School of Design", users: 5 },
] as const;
const USERS = CUSTOMERS.reduce((n, c) => n + c.users, 0); // 240
const CLIENTS = CUSTOMERS.length; // 9
const MRR = USERS * PRICE; // ₹2,40,000 at list price
const ARR = MRR * 12; // ₹28,80,000

/** Draft plan for the ₹10 Cr (for the founders to confirm) */
const FUNDS = [
  { label: "Sales and onboarding: Kerala, Tamil Nadu, Karnataka, then India", cr: 3.0 },
  { label: "Marketing: search, AI answers, Meta ads, video, events, partners", cr: 3.0 },
  { label: "AI voice agents: Tamil, Kannada, telephony and model costs", cr: 2.0 },
  { label: "Product and engineering: mobile, integrations, security", cr: 1.5 },
  { label: "Reserve and compliance", cr: 0.5 },
] as const;

/** Draft seat targets at the list price (seats alone; AI agents come on top) */
const TARGETS = [
  { when: "Today", seats: USERS },
  { when: "Month 12", seats: 1500 },
  { when: "Month 24", seats: 5000 },
] as const;

/** The three partners (founder, 6 Nov 2026: "three partners, not four") */
const TEAM = [
  { name: "Althameem Ali", initials: "AA", role: "Co-founder, Product Management, Sales Head and Director. AI consultant and SEO expert" },
  { name: "Fidal P", initials: "FP", role: "Co-founder, Sales Head and Director. Digital marketing consultant" },
  { name: "Arjun CV", initials: "AC", role: "Co-founder and Director" },
] as const;

const USE_CASES = [
  { title: "Academic counsellor", text: "Calls every new enquiry within a minute, day or night, and books a counselling slot." },
  { title: "Used car showroom", text: "Answers ad enquiries, asks budget and model, books a test drive." },
  { title: "Real estate", text: "Qualifies buyers from portals and ads, books site visits." },
  { title: "Clinics and hospitals", text: "Books and confirms appointments, calls the day before." },
  { title: "Coaching and academies", text: "Follows up demo-class leads, reminds about fees and batches." },
  { title: "Insurance renewals", text: "Calls before renewal, passes interested holders to an agent." },
  { title: "Payment reminders", text: "Polite reminders for EMIs, fees and bills, with a link to pay." },
  { title: "Hotels and resorts", text: "Handles booking enquiries after the front desk closes." },
  { title: "Vehicle service centres", text: "Reminds owners when service is due and books the slot." },
  { title: "Travel agencies", text: "Calls back holiday and visa enquiries, shares packages, books a consultation." },
] as const;

/** Xale's own videos on Instagram (founder, 6 Nov 2026) */
const VIDEOS = [
  { href: "https://www.instagram.com/p/DfX2xzpp0UT/", title: "Product tour", note: "Watch on Instagram · @xalecrm" },
  { href: "https://www.instagram.com/p/DfX1VvHEQCV/", title: "Xale at work", note: "Watch on Instagram · @xalecrm" },
] as const;

const inr = (n: number) => n.toLocaleString("en-IN");
/** ₹ in lakh below a crore, in crore from one */
const money = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(1)} Cr` : `₹${inr(n / 1e5)} lakh`);
const two = (n: number) => String(n).padStart(2, "0");

/** An element that rises in when its slide opens; i orders the stagger */
function R({ i, as: Tag = "div", className, style, children }: { i: number; as?: ElementType; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <Tag className={className ? `zr ${className}` : "zr"} style={{ ...style, "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

function Pill({ i, children }: { i: number; children: ReactNode }) {
  return (
    <R i={i} as="p" className="xd-pill">
      {children}
    </R>
  );
}

function Play() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden>
      <path d="M5 3.5v13l11-6.5z" fill="currentColor" />
    </svg>
  );
}

export function slides(): DeckSlide[] {
  const s = (id: string, title: string, theme: Theme, content: ReactNode): DeckSlide => ({ id, title, theme, content });
  const maxUsers = Math.max(...CUSTOMERS.map((c) => c.users));
  const maxFund = Math.max(...FUNDS.map((f) => f.cr));
  const totalCr = FUNDS.reduce((n, f) => n + f.cr, 0);

  return [
    s(
      "cover",
      "Xale: investor deck",
      "mint",
      <div className="xd-split xd-split-wide xd-cover">
        <div>
          <Pill i={0}>Investor deck · confidential</Pill>
          <R i={1} as="h1" className="xd-h xd-h-xl">
            The AI CRM for teams that sell on <span className="xd-hl-box xd-hl-wrap">calls & WhatsApp.</span>
          </R>
          <R i={2} as="p" className="xd-lead">
            Built for education first, in Malayalam and English.
          </R>
          <R i={3} as="p" className="xd-ask">
            Raising <strong>₹10 Cr</strong>
          </R>
          <R i={4} as="p" className="xd-meta">
            Xale Private Limited · Kozhikode, Kerala · building since 2024
          </R>
        </div>
        <R i={5} className="xd-card xd-clients">
          <p className="xd-label">Running on Xale today</p>
          <p className="xd-clients-total">
            <b>{USERS}</b> users · <b>{CLIENTS}</b> clients
          </p>
          <ul>
            {CUSTOMERS.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <b>{c.users} users</b>
              </li>
            ))}
          </ul>
        </R>
      </div>,
    ),

    s(
      "minute",
      "In one minute",
      "ink",
      <>
        <Pill i={0}>In one minute</Pill>
        <R i={1} as="h2" className="xd-h">
          Big education brands pay for Xale. Now we <span className="xd-hl-lime">scale it.</span>
        </R>
        <R i={2} as="p" className="xd-lead">
          They moved to it from LeadSquared, Meritto and Zoho.
        </R>
        <div className="xd-grid4">
          <R i={2} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>{USERS}</b>
            <span>users today, across {CLIENTS} clients</span>
          </R>
          <R i={3} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>₹{inr(PRICE)}</b>
            <span>per user a month</span>
          </R>
          <R i={4} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>Same day</b>
            <span>onboarding (up to a week for complex setups). Others take 2 to 3 months</span>
          </R>
          <R i={5} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>Live</b>
            <span>AI calling agent in Malayalam and English, in production with clients</span>
          </R>
        </div>
      </>,
    ),

    s(
      "problem",
      "The problem",
      "light",
      <>
        <Pill i={0}>The problem</Pill>
        <R i={1} as="h2" className="xd-h">
          Leads come in all night. Teams <span className="xd-hl-coral">go home.</span>
        </R>
        <R i={2} as="p" className="xd-lead">
          Teams juggle generic CRMs and lose students and sales at every hand-off.
        </R>
        <div className="xd-grid3">
          <R i={3} className="xd-card">
            <span className="xd-n">01</span>
            <h3>Leads go cold after hours</h3>
            <p>Ads and WhatsApp bring enquiries at night and on Sundays. By the time someone calls back, the lead has talked to someone else.</p>
          </R>
          <R i={4} className="xd-card">
            <span className="xd-n">02</span>
            <h3>Generic CRMs don’t fit</h3>
            <p>A study abroad student is one person, four applications and three teams. Most CRMs see one deal, so teams fall back to sheets.</p>
          </R>
          <R i={5} className="xd-card">
            <span className="xd-n">03</span>
            <h3>Slow to set up and change</h3>
            <p>Big CRMs take 2 to 3 months to set up, and every change waits on a partner or a ticket.</p>
          </R>
        </div>
      </>,
    ),

    s(
      "product",
      "The product",
      "mint",
      <div className="xd-split">
        <div>
          <Pill i={0}>The product</Pill>
          <R i={1} as="h2" className="xd-h xd-h-md">
            One CRM. A mobile app. AI that <span className="xd-hl-ink xd-hl-wrap">answers, reports & calls.</span>
          </R>
          <R i={2} as="p" className="xd-meta">
            Malayalam and English today. Tamil and Kannada next.
          </R>
        </div>
        <R i={3} as="ul" className="xd-feats">
          <li>
            <span>
              <strong>Built for the industry:</strong> one deal per university application, stage rules, parallel tracks for loans and visas, six industry templates
            </span>
          </li>
          <li>
            <span>
              <strong>Leads at the source:</strong> Meta lead ads, website forms and WhatsApp, captured and assigned automatically
            </span>
          </li>
          <li>
            <span>
              <strong>A mobile app enterprise teams use:</strong> every call from the counsellor’s own phone synced to the right lead, with its recording
            </span>
          </li>
          <li>
            <span>
              <strong>Ask Xale:</strong> “Who made the most calls today?” “Who brought the most revenue?” Answers from the team’s own data
            </span>
          </li>
          <li>
            <span>
              <strong>Automation builder:</strong> teams build their own automations, without waiting on us
            </span>
          </li>
        </R>
      </div>,
    ),

    s(
      "agent",
      "The AI calling agent",
      "ink",
      <>
        <Pill i={0}>The AI calling agent</Pill>
        <R i={1} as="h2" className="xd-h">
          A voice agent that calls in <span className="xd-hl-lime">Malayalam.</span> Live in production.
        </R>
        <div className="xd-grid3">
          <R i={2} className="xd-card xd-card-soft">
            <span className="xd-n">01</span>
            <h3>The gap</h3>
            <p>We found no native Malayalam calling agent marketed well. Malayalam-speaking businesses in Kerala and the Gulf have had no real option.</p>
          </R>
          <R i={3} className="xd-card xd-card-soft">
            <span className="xd-n">02</span>
            <h3>The offer</h3>
            <p>It calls, qualifies and books, round the clock. A Kerala telecaller costs about ₹15,000 to ₹25,000 a month for office hours; voice AI in India runs about ₹3 to ₹6 a minute (2026 price lists).</p>
          </R>
          <R i={4} className="xd-card xd-card-soft">
            <span className="xd-n">03</span>
            <h3>The proof</h3>
            <p>Already rolled out to Xale’s clients, alongside the CRM they use every day. Nobody switches tools to use it.</p>
          </R>
        </div>
      </>,
    ),

    s(
      "use-cases",
      "Ten places it fits",
      "light",
      <>
        <Pill i={0}>Beyond education</Pill>
        <R i={1} as="h2" className="xd-h xd-h-md">
          Ten places the agent <span className="xd-hl-mint">already fits.</span>
        </R>
        <R i={2} as="ul" className="xd-grid5">
          {USE_CASES.map((u, n) => (
            <li key={u.title} className="xd-card xd-use">
              <span className="xd-n">{two(n + 1)}</span>
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </li>
          ))}
        </R>
      </>,
    ),

    s(
      "traction",
      "Traction",
      "mint",
      <div className="xd-split">
        <div>
          <Pill i={0}>Traction</Pill>
          <R i={1} as="h2" className="xd-h xd-h-md">
            {USERS} users. {CLIENTS} clients. <span className="xd-hl-box">And growing.</span>
          </R>
          <R i={2} as="ul" className="xd-feats">
            <li>
              <span>
                <strong>About ₹{inr(MRR)} a month</strong> at the list price, ₹{inr(ARR)} a year, before the AI agents
              </span>
            </li>
            <li>
              <span>Teams switched from LeadSquared, Meritto and Zoho at a similar price</span>
            </li>
            <li>
              <span>Google’s first page for “best academy crm” (7 Oct 2026); #1 on Bing India for “xale crm” (28 Sep 2026)</span>
            </li>
          </R>
        </div>
        <R i={3} as="figure" className="xd-card">
          <figcaption className="xd-label">Users by client, Nov 2026</figcaption>
          <div className="xd-bars" style={{ marginTop: "1rem" }}>
            {CUSTOMERS.map((c) => (
              <div key={c.name} className="xd-bar">
                <span>{c.name}</span>
                <span className="xd-bar-track">
                  <i style={{ "--v": c.users / maxUsers } as CSSProperties} />
                  <b>{c.users}</b>
                </span>
              </div>
            ))}
          </div>
          <p className="xd-note" style={{ color: "#5c6b64" }}>
            Building and testing with big brands since 2024. Clients and users: Xale’s founders, 10 Nov 2026.
          </p>
        </R>
      </div>,
    ),

    s(
      "switch",
      "Why teams switch",
      "light",
      <>
        <Pill i={0}>Why teams switch</Pill>
        <R i={1} as="h2" className="xd-h xd-h-md">
          Same price as the big names. <span className="xd-hl-mint">Faster</span> at everything else.
        </R>
        <R i={2} className="xd-card" style={{ marginTop: "clamp(1.25rem, calc(var(--u) * 2.4), 3rem)", padding: "clamp(0.5rem, calc(var(--u) * 1), 1.25rem)" }}>
          <table className="xd-compare">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">What</span>
                </th>
                <th scope="col">LeadSquared, Meritto, Zoho</th>
                <th scope="col" className="xd-us">
                  Xale
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Onboarding", "2 to 3 months (what customers told us)", "Same day; up to a week for complex setups"],
                ["Customisation", "Through partners and tickets", "Done by our team, fast"],
                ["Automations", "Workflow tools for admins", "A module the team uses itself"],
                ["Support", "Queues and tiers", "Direct and same day"],
                ["AI calling in Malayalam", "Not marketed in Malayalam (our read, Oct 2026)", "Live in production"],
                ["Price", "Similar", `₹${inr(PRICE)} a user a month`],
              ].map(([k, them, us]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{them}</td>
                  <td className="xd-us">{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </R>
        <R i={3} as="p" className="xd-note">
          Competitor rows are our customers’ experience; check each on the competitor’s own pages before sharing this deck widely.
        </R>
      </>,
    ),

    s(
      "market",
      "The market",
      "ink",
      <>
        <Pill i={0}>The market</Pill>
        <R i={1} as="h2" className="xd-h xd-h-md">
          Education first. Then every business that <span className="xd-hl-lime">sells on calls.</span>
        </R>
        <div className="xd-grid3">
          <R i={2} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>12.5 lakh</b>
            <span>Indian students in higher education abroad (MEA, as of 1 Jan 2025, tabled Dec 2025)</span>
          </R>
          <R i={3} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>$2.5–2.8 bn</b>
            <span>global education CRM market, 2025; about $7 bn by 2034 (Dataintelo, MarketIntelo)</span>
          </R>
          <R i={4} className="xd-card xd-card-soft xd-stat xd-stat-lime">
            <b>$2.3 bn</b>
            <span>India CRM market, 2024; $5.2 bn by 2033, 9.4% a year (IMARC)</span>
          </R>
        </div>
        <div className="xd-grid3">
          <R i={5} className="xd-card xd-card-soft">
            <span className="xd-n">01</span>
            <h3>Education, India</h3>
            <p>Study abroad consultancies, universities, colleges and academies: the market we already sell to.</p>
          </R>
          <R i={6} className="xd-card xd-card-soft">
            <span className="xd-n">02</span>
            <h3>South India by language</h3>
            <p>Tamil and Kannada next: the same product for Tamil Nadu and Karnataka.</p>
          </R>
          <R i={7} className="xd-card xd-card-soft">
            <span className="xd-n">03</span>
            <h3>Voice agents everywhere</h3>
            <p>Showrooms, real estate, clinics, insurance: any business that loses leads after hours.</p>
          </R>
        </div>
        <R i={8} as="p" className="xd-note">
          Seats alone: 1,000 teams × 20 users × ₹{inr(PRICE)} × 12 months = ₹24 Cr a year. With enrolments abroad down 5.7% in 2025, every lead counts.
        </R>
      </>,
    ),

    s(
      "why-now",
      "Why ₹10 Cr, why now",
      "mint",
      <>
        <Pill i={0}>Why ₹10 Cr, why now</Pill>
        <R i={1} as="h2" className="xd-h xd-h-md">
          The product is built and proven. The money goes into <span className="xd-hl-box">selling it.</span>
        </R>
        <div className="xd-grid3">
          {[
            ["Built lean", "A small team built the CRM, the mobile app and the AI agents. Every rupee raised goes to growth."],
            ["Proven with big brands", `Skymark, Sterling, Adi Group, Speakeazy, JAIN and more: ${USERS} users across ${CLIENTS} clients.`],
            ["Wins against incumbents", "Teams left LeadSquared, Meritto and Zoho for Xale at a similar price."],
            ["A window in voice AI", "A live Malayalam calling agent, before others localise. Speed decides who owns the category."],
            ["Languages open South India", "Tamil and Kannada turn one state into three, with the same product."],
            ["Growth engine in-house", "Marketlube runs Xale’s search, ads and video, so customers cost less to win."],
          ].map(([h, p], n) => (
            <R key={h} i={2 + n} className="xd-card">
              <span className="xd-n">{two(n + 1)}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </R>
          ))}
        </div>
      </>,
    ),

    s(
      "funds",
      "Use of funds (draft)",
      "light",
      <div className="xd-split xd-split-wide">
        <div>
          <Pill i={0}>Use of funds · draft</Pill>
          <R i={1} as="h2" className="xd-h xd-h-md">
            Where the <span className="xd-hl-coral">₹10 Cr</span> goes.
          </R>
          <R i={2} as="p" className="xd-lead">
            Over 24 months: teams on the ground, demand, and voice AI in more languages.
          </R>
          <R i={3} as="p" className="xd-note">
            Plus the AI agents: 100 businesses × 2,000 minutes a month × ₹5 a minute is about ₹1.2 Cr a year by month 24 (draft). Seats at the list price; the
            founders set the final targets.
          </R>
        </div>
        <R i={4} className="xd-card">
          <p className="xd-label">Use of funds (draft), ₹{totalCr.toFixed(0)} Cr</p>
          <div className="xd-bars" style={{ marginTop: "0.9rem" }}>
            {FUNDS.map((f) => (
              <div key={f.label} className="xd-bar">
                <span>{f.label}</span>
                <span className="xd-bar-track">
                  <i style={{ "--v": f.cr / maxFund } as CSSProperties} />
                  <b>₹{f.cr.toFixed(1)} Cr</b>
                </span>
              </div>
            ))}
          </div>
          <p className="xd-label" style={{ marginTop: "1.4rem" }}>
            Targets (draft, at ₹{inr(PRICE)} a user a month)
          </p>
          <div className="xd-targets">
            {TARGETS.map((t, n) => (
              <div key={t.when} className="xd-target" data-now={n === 0 ? "" : undefined}>
                <span className="xd-label">{t.when}</span>
                <b>{inr(t.seats)} users</b>
                <span>{money(t.seats * PRICE * 12)} a year</span>
              </div>
            ))}
          </div>
        </R>
      </div>,
    ),

    s(
      "team",
      "The team",
      "ink",
      <>
        <Pill i={0}>The team</Pill>
        <R i={1} as="h2" className="xd-h">
          Three partners. One product. Built in <span className="xd-hl-lime">Kerala.</span>
        </R>
        <div className="xd-grid3">
          {TEAM.map((m, n) => (
            <R key={m.name} i={2 + n} className="xd-card xd-card-soft xd-person">
              <span className="xd-avatar" aria-hidden>
                {m.initials}
              </span>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </R>
          ))}
        </div>
        <R i={5} as="p" className="xd-lead">
          Building since 2024. Behind Xale’s growth: Marketlube, the growth partner in Calicut, runs its search, ads and video.
        </R>
      </>,
    ),

    s(
      "ask",
      "The ask",
      "ink",
      <div className="xd-split">
        <div>
          <Pill i={0}>The ask</Pill>
          <R i={1} as="h2" className="xd-h">
            Make Xale the CRM South India <span className="xd-hl-lime">runs on.</span>
          </R>
        </div>
        <div className="xd-grid2" style={{ marginTop: 0 }}>
          <R i={2} className="xd-card xd-card-soft xd-round">
            <span className="xd-label">The round</span>
            <b>₹10 Cr</b>
            <p>Proposed: up to 20% equity (about ₹40 Cr before the money), as compulsorily convertible preference shares. Open to discuss.</p>
          </R>
          <R i={3} className="xd-card">
            <span className="xd-label" style={{ color: "#5c6b64" }}>
              Talk to us
            </span>
            <h3 style={{ marginTop: "0.6rem" }}>Althameem Ali</h3>
            <p>Co-founder, Xale</p>
            <p>
              <a href="mailto:hello@marketlube.in">hello@marketlube.in</a>
              <br />
              +91 90616 63675
              <br />
              Kozhikode, Kerala
            </p>
          </R>
        </div>
      </div>,
    ),

    s(
      "watch",
      "See Xale in action",
      "mint",
      <>
        <Pill i={0}>Product tour</Pill>
        <R i={1} as="h2" className="xd-h">
          See Xale <span className="xd-hl-box">in action.</span>
        </R>
        <R i={2} as="p" className="xd-lead" style={{ color: "var(--x-ink)" }}>
          Two short videos from Xale’s Instagram. Each opens in a new tab.
        </R>
        <R i={3} as="ul" className="xd-videos">
          {VIDEOS.map((v) => (
            <li key={v.href}>
              <a className="xd-video" href={v.href} target="_blank" rel="noopener noreferrer">
                <span className="xd-play">
                  <Play />
                </span>
                <span>
                  <strong>{v.title}</strong>
                  <span>{v.note}</span>
                </span>
              </a>
            </li>
          ))}
        </R>
      </>,
    ),

    s(
      "sources",
      "Sources",
      "light",
      <>
        <Pill i={0}>Appendix · sources</Pill>
        <R i={1} as="h2" className="xd-h xd-h-md">
          Where the numbers <span className="xd-hl-mint">come from.</span>
        </R>
        <R i={2} as="ul" className="xd-feats" style={{ maxWidth: "60rem" }}>
          <li>
            <span>Clients and users: Xale’s founders, 10 Nov 2026. Price, history, switches and the AI agent: Xale’s founders, 11 Oct 2026</span>
          </li>
          <li>
            <span>Ministry of External Affairs, Indian students abroad, tabled in Parliament, December 2025 (mea.gov.in)</span>
          </li>
          <li>
            <span>ICEF Monitor, “The number of Indian students abroad fell in 2025”, December 2025</span>
          </li>
          <li>
            <span>Dataintelo and MarketIntelo, education CRM market reports, 2025 estimates; IMARC Group, India CRM market, 2024 to 2033</span>
          </li>
          <li>
            <span>Features and rankings: xale.in and marketlube.in’s Xale case study, October 2026</span>
          </li>
        </R>
      </>,
    ),
  ];
}
