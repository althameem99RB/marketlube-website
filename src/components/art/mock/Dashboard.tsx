/**
 * Concepts for CRM builds and ad campaigns.
 *
 * DashboardMock — the product itself on a laptop: a calm back-office
 * screen (sidebar, three plain figures, one flat bar chart and a table of
 * real-looking rows) with the mobile app beside it. No glow, no widgets
 * for decoration: it reads like a screenshot of software people use.
 *
 * AdsMock — the ads, not a results board: a search ad as it appears in
 * results and a sponsored post in a phone feed, with the brand's photo.
 */
import s from "./classes";
import { Icon, LaptopFrame, Logo, PhoneFrame, Photo, type IconName } from "./parts";
import { AppScreen } from "./Phone";
import { PEOPLE, cx, type MockCtx } from "./util";

/* ———————————————— CRM table content by what the screen is about ———————————————— */

interface Sheet {
  nav: [string, IconName][];
  kpis: [string, string][];
  cols: [string, string, string, string];
  row: (i: number) => [string, string, string];
  pills: string[];
  action: string;
}

const STAGES = ["New", "Contacted", "Visit booked", "Negotiation", "Won"];

function sheetFor(c: MockCtx): Sheet {
  const h = c.headline.toLowerCase();
  const who = (i: number) => PEOPLE[(c.seed + i * 3) % PEOPLE.length];
  const src = ["Meta ads", "Google search", "Website", "WhatsApp", "Walk-in"];
  const pick = (list: readonly string[], i: number) => list[(c.seed + i) % list.length];

  if (/queue|token/.test(h))
    return {
      nav: [["Queue", "users"], ["Doctors", "user"], ["Appointments", "calendar"], ["Reports", "chart"]],
      kpis: [["Waiting", "14"], ["Avg. wait (minutes)", "11"], ["Seen today", "62"]],
      cols: ["Token", "Patient", "Doctor", "Status"],
      row: (i) => [`#${21 + i}`, who(i), pick(["Dr. Ahmed", "Dr. Nair", "Dr. Iqbal"], i)],
      pills: ["In room", "Next", "Waiting", "Waiting", "Checked in"],
      action: "Call next",
    };
  if (/booking|appointment/.test(h))
    return {
      nav: [["Bookings", "calendar"], ["Patients", "users"], ["Doctors", "user"], ["Reports", "chart"]],
      kpis: [["Today", "38"], ["This week", "214"], ["No-shows", "3"]],
      cols: ["Patient", "Treatment", "Time", "Status"],
      row: (i) => [who(i), pick(["Consultation", "Laser session", "Follow-up", "Skin check", "Peel"], i), ["9:30", "10:15", "11:00", "12:30", "2:00"][i]],
      pills: ["Confirmed", "Checked in", "Confirmed", "Rescheduled", "New"],
      action: "New booking",
    };
  if (/propert|rent/.test(h))
    return {
      nav: [["Properties", "home"], ["Tenants", "users"], ["Payments", "chart"], ["Requests", "bell"]],
      kpis: [["Units", "126"], ["Occupied", "118"], ["Rent due", "9"]],
      cols: ["Property", "Tenant", "Rent", "Status"],
      row: (i) => [pick(["Marine Drive 4B", "Palm Court 12", "Lake View 2A", "Hilltop 7", "Canal Road 3C"], i), who(i), pick(["₹18,000", "₹24,500", "₹15,000", "₹32,000"], i)],
      pills: ["Paid", "Due", "Paid", "Repair", "Paid"],
      action: "Add property",
    };
  if (/order|dealer|stock/.test(h))
    return {
      nav: [["Orders", "bag"], ["Dealers", "users"], ["Catalogue", "grid"], ["Reports", "chart"]],
      kpis: [["Open orders", "42"], ["To dispatch", "17"], ["Dealers", "86"]],
      cols: ["Order", "Dealer", "Items", "Status"],
      row: (i) => [`SO-${4812 - i * 7}`, pick(["Al Noor Trading", "Muscat Build Co.", "Seeb Interiors", "Gulf Home", "Ruwi Tiles"], i), `${[24, 8, 60, 12, 36][i]} boxes`],
      pills: ["Packed", "New", "Dispatched", "On hold", "Delivered"],
      action: "New order",
    };
  if (/admission|student|course/.test(h))
    return {
      nav: [["Enquiries", "users"], ["Courses", "grid"], ["Follow-ups", "calendar"], ["Reports", "chart"]],
      kpis: [["New enquiries", "64"], ["Counselled", "31"], ["Admitted", "12"]],
      cols: ["Student", "Course", "Source", "Status"],
      row: (i) => [who(i), pick(["Diploma in Logistics", "Hospital Admin", "Aviation", "Digital Marketing", "Accounting"], i), src[(c.seed + i) % src.length]],
      pills: ["New", "Counselled", "Documents", "Follow-up", "Admitted"],
      action: "Add enquiry",
    };
  if (/showroom|car|drive/.test(h))
    return {
      nav: [["Pipeline", "users"], ["Stock", "grid"], ["Test drives", "calendar"], ["Reports", "chart"]],
      kpis: [["New leads", "48"], ["Test drives", "19"], ["Sold", "7"]],
      cols: ["Customer", "Car", "Source", "Stage"],
      row: (i) => [who(i), pick(["2021 Creta SX", "2020 City ZX", "2022 Seltos", "2019 Fortuner", "2021 XUV700"], i), src[(c.seed + i) % src.length]],
      pills: ["Test drive", "New", "Finance", "Negotiation", "Won"],
      action: "Add lead",
    };
  return {
    nav: [["Leads", "users"], ["Site visits", "calendar"], ["Projects", "home"], ["Reports", "chart"]],
    kpis: [["New leads", "126"], ["Site visits", "34"], ["Bookings", "8"]],
    cols: ["Lead", "Project", "Source", "Stage"],
    row: (i) => [who(i), pick(["2 BHK · Tower A", "3 BHK · Tower B", "Villa plot 14", "2 BHK · Tower C", "Penthouse"], i), src[(c.seed + i) % src.length]],
    pills: STAGES,
    action: "Add lead",
  };
}

function initials(name: string) {
  return name
    .replace(/[^\p{L}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function DashboardMock({ c }: { c: MockCtx }) {
  const sh = sheetFor(c);
  const bars = Array.from({ length: 12 }, (_, i) => 34 + Math.round(((c.seed >> (i % 16)) & 31) * 1.6 + i * 2.2));
  const peak = bars.indexOf(Math.max(...bars));
  const me = PEOPLE[(c.seed + 5) % PEOPLE.length];

  return (
    <div className={cx(s.board, s.bDash)}>
      <div className={s.slotLaptop}>
        <LaptopFrame>
          <div className={cx(s.crm, c.theme === "dark" ? s.themeDark : s.themeLight)}>
            <aside className={s.crmSide}>
              <Logo c={c} className={s.crmLogo} />
              <span className={s.crmSearch}>
                <Icon name="search" className={s.crmIcon} /> Search
              </span>
              {sh.nav.map(([label, icon], i) => (
                <span key={label} className={cx(s.crmNav, i === 0 && s.crmNavOn)}>
                  <Icon name={icon} className={s.crmIcon} />
                  {label}
                </span>
              ))}
              <span className={s.crmMe}>
                <span className={s.crmAv}>{initials(me)}</span>
                {me.split(" ")[0]}
              </span>
            </aside>
            <main className={s.crmMain}>
              <div className={s.crmTop}>
                <p className={s.crmTitle}>{c.headline}</p>
                <span className={s.crmRange}>
                  <Icon name="calendar" className={s.crmIcon} /> This month
                </span>
                <span className={s.crmBtn}>
                  <Icon name="plus" className={s.crmIcon} /> {sh.action}
                </span>
              </div>
              <div className={s.crmKpis}>
                {sh.kpis.map(([k, v]) => (
                  <div key={k} className={s.crmKpi}>
                    <small>{k}</small>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div className={s.crmChart}>
                <p className={s.crmLabel}>Last 12 weeks</p>
                <div className={s.crmBars}>
                  {bars.map((b, i) => (
                    <i key={i} className={cx(i === peak && s.crmBarOn)} style={{ height: `${Math.min(100, b)}%` }} />
                  ))}
                </div>
              </div>
              <div className={s.crmTable}>
                <div className={cx(s.crmTr, s.crmTh)}>
                  {sh.cols.map((col) => (
                    <span key={col}>{col}</span>
                  ))}
                </div>
                {[0, 1, 2, 3, 4].map((i) => {
                  const [a, b, d] = sh.row(i);
                  return (
                    <div key={i} className={s.crmTr}>
                      <span className={s.crmWho}>
                        {/^\p{L}/u.test(a) && <i className={s.crmDot}>{initials(a)}</i>}
                        {a}
                      </span>
                      <span>{b}</span>
                      <span>{d}</span>
                      <span>
                        <em className={cx(s.crmPill, i === 0 && s.crmPillOn)}>{sh.pills[i % sh.pills.length]}</em>
                      </span>
                    </div>
                  );
                })}
              </div>
            </main>
          </div>
        </LaptopFrame>
      </div>
      <div className={s.slotPhone}>
        <PhoneFrame tone={c.theme}>
          <AppScreen c={c} kind="list" />
        </PhoneFrame>
      </div>
    </div>
  );
}

/* ———————————————— Ads ———————————————— */

/** Dashboard-style labels ("Estimate requests") make poor ad copy */
const LABEL = /(bookings|requests|orders|visits|leads)$/i;

export function AdsMock({ c }: { c: MockCtx }) {
  const label = LABEL.test(c.headline);
  const line = label ? c.info.sub : c.headline;
  const title = `${label ? c.info.cta : c.headline} | ${c.brand}`;
  const query = `${c.brand.toLowerCase()} ${c.info.nav[0].toLowerCase()}`;

  return (
    <div className={cx(s.board, s.bAds)}>
      <div className={s.slotSerp}>
        <div className={s.serp}>
          <div className={s.serpBar}>
            <span className={s.serpField}>
              {query}
              <Icon name="search" className={s.serpIcon} />
            </span>
          </div>
          <div className={s.serpTabs}>
            <span className={s.serpTabOn}>All</span>
            <span>Images</span>
            <span>Maps</span>
            <span>News</span>
          </div>
          <div className={s.serpAd}>
            <p className={s.serpSp}>Sponsored</p>
            <p className={s.serpSite}>
              <span className={s.serpFav}>{c.mark}</span>
              <span>
                <b>{c.brand}</b>
                <small>https://www.{c.domain}</small>
              </span>
            </p>
            <p className={s.serpTitle}>{title}</p>
            <p className={s.serpDesc}>
              {c.info.sub} {c.info.cta} online in under a minute.
            </p>
            <p className={s.serpLinks}>
              {c.info.nav.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </p>
          </div>
          <div className={s.serpOrg}>
            <p className={s.serpSite}>
              <span className={cx(s.serpFav, s.serpFavOrg)}>{c.mark}</span>
              <span>
                <b>{c.brand}</b>
                <small>https://www.{c.domain} › about</small>
              </span>
            </p>
            <p className={s.serpTitle}>About {c.brand}</p>
          </div>
        </div>
      </div>
      <div className={s.slotPhone}>
        <PhoneFrame tone="light">
          <div className={cx(s.app, s.feed, s.themeLight)}>
            <div className={s.feedTop}>
              <span className={s.feedAv}>{c.mark}</span>
              <span className={s.feedWho}>
                <b>{c.handle}</b>
                <small>Sponsored</small>
              </span>
              <Icon name="more" className={s.feedMore} />
            </div>
            <Photo c={c} k={0} w={0.45} className={s.feedMedia}>
              <span className={s.feedBand}>{line}</span>
            </Photo>
            <span className={s.feedCta}>
              {c.info.cta}
              <Icon name="chevron" className={s.feedCtaIcon} />
            </span>
            <div className={s.feedActions}>
              <Icon name="heart" />
              <Icon name="chat" />
              <Icon name="send" />
              <Icon name="bookmark" className={s.feedSave} />
            </div>
            <p className={s.feedCap}>
              <b>{c.handle}</b> {c.info.sub}
            </p>
            <Photo c={c} k={1} w={0.45} className={s.feedNext} />
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
