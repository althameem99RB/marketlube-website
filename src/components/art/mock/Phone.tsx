/**
 * App concepts: an iPhone-style handset (black bezel, island, home bar)
 * with a believable screen — a booking flow, a shop or a list — drawn in
 * the brand's colours with a real photo where the app would have one.
 * Single phone: on wide tiles the launch line sits beside it, poster-style.
 */
import s from "./classes";
import { Icon, Logo, Photo, PhoneFrame, ProductShot, price, shapesFor } from "./parts";
import type { AppKind } from "./brands";
import { PEOPLE, cx, type MockCtx } from "./util";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
const SLOTS = ["10:00", "11:30", "2:00", "3:30", "4:30", "6:00"] as const;

/** Row sublines for list screens, by what the headline is about */
function listLines(c: MockCtx): { title: (i: number) => string; sub: string[]; pills: string[] } {
  const h = c.headline.toLowerCase();
  const people = (i: number) => PEOPLE[(c.seed + i * 3) % PEOPLE.length];
  if (/visit/.test(h))
    return { title: people, sub: ["Site visit · 10:30", "Site visit · 12:00", "Call back · 2:15", "Site visit · 4:30"], pills: ["Confirmed", "New", "Pending", "Confirmed"] };
  if (/follow/.test(h))
    return { title: people, sub: ["Callback · 11:00", "Counselling · 1:30", "Documents · 3:00", "Callback · 5:15"], pills: ["Due", "New", "Done", "Due"] };
  if (/token/.test(h))
    return { title: (i) => `Token ${12 + i}`, sub: ["Dr. Ahmed · General", "Dr. Nair · Paediatrics", "Dr. Ahmed · General", "Dr. Iqbal · ENT"], pills: ["In room", "Next", "Waiting", "Waiting"] };
  if (/build|week/.test(h))
    return { title: (i) => ["Slab poured", "Site inspection", "Plumbing rough-in", "Tiling begins"][i], sub: ["Mon · photos added", "Wed · 10:00", "Thu · on schedule", "Sat · planned"], pills: ["Done", "Today", "On track", "Next"] };
  if (/home|sorted|rent/.test(h))
    return { title: (i) => ["October rent", "Plumber visit", "Lease renewal", "Receipt"][i], sub: ["Paid · 1 Oct", "Tomorrow · 9:00", "Due in 30 days", "Sent to email"], pills: ["Paid", "Booked", "Due", "Sent"] };
  if (/delivery|order|out for/.test(h))
    return { title: (i) => ["Order #4821", "Fresh basket", "Pantry refill", "Order #4790"][i], sub: ["Arriving in 12 minutes", "Tomorrow · 7–9am", "Sunday · 10–12", "Delivered"], pills: ["On the way", "Packed", "Scheduled", "Done"] };
  if (/refill|ships/.test(h))
    return { title: (i) => (c.info.products ?? ["Monthly box"])[i % (c.info.products?.length ?? 1)], sub: ["Ships Friday", "Every 30 days", "Paused", "Every 60 days"], pills: ["Active", "Active", "Paused", "Active"] };
  return { title: people, sub: ["Enquiry · 10:00", "Call back · 12:30", "Visit · 3:00", "Enquiry · 5:00"], pills: ["New", "Due", "Booked", "New"] };
}

function TabBar({ active = 0 }: { active?: number }) {
  return (
    <div className={s.tabbar}>
      {(["home", "search", "calendar", "user"] as const).map((n, i) => (
        <Icon key={n} name={n} className={cx(s.tabIcon, i === active && s.tabOn)} />
      ))}
    </div>
  );
}

export function AppScreen({ c, kind, k = 0 }: { c: MockCtx; kind: AppKind; k?: number }) {
  const theme = c.theme === "dark" ? s.themeDark : s.themeLight;

  if (kind === "book") {
    const active = 1 + (c.seed % 3);
    return (
      <div className={cx(s.app, theme)}>
        <div className={s.appTop}>
          <Logo c={c} />
          <Icon name="bell" className={s.appTopIcon} />
        </div>
        <p className={s.appH}>{c.headline}</p>
        <Photo c={c} k={k} w={0.55} className={s.appHero}>
          <span className={s.appHeroTag}>
            <Icon name="star" fill className={s.tagIcon} /> 4.8 · Open today
          </span>
        </Photo>
        <p className={s.appLabel}>Select a date</p>
        <div className={s.dates}>
          {DAYS.map((d, i) => (
            <span key={d} className={cx(s.date, i === active && s.dateOn)}>
              <small>{d}</small>
              {12 + i}
            </span>
          ))}
        </div>
        <p className={s.appLabel}>Available times</p>
        <div className={s.times}>
          {SLOTS.map((t, i) => (
            <span key={t} className={cx(s.time, i === (c.seed % 4) + 1 && s.timeOn, i === 0 && s.timeOff)}>
              {t}
            </span>
          ))}
        </div>
        <span className={s.appCta}>{c.info.cta}</span>
      </div>
    );
  }

  if (kind === "shop") {
    const names = c.info.products ?? c.info.nav;
    const shapes = shapesFor(c);
    return (
      <div className={cx(s.app, theme)}>
        <div className={s.appTop}>
          <Logo c={c} />
          <span className={s.bag}>
            <Icon name="bag" className={s.appTopIcon} />
            <i>2</i>
          </span>
        </div>
        <p className={s.appH}>{c.headline}</p>
        <div className={s.search}>
          <Icon name="search" className={s.searchIcon} /> Search
        </div>
        <div className={s.chips}>
          {c.info.nav.slice(0, 3).map((n, i) => (
            <span key={n} className={cx(s.chip, i === 0 && s.chipOn)}>
              {n}
            </span>
          ))}
        </div>
        <div className={s.grid2}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={s.tile}>
              <div className={s.tileImg}>
                <ProductShot c={c} i={i + k} shape={shapes[(i + k) % shapes.length]} />
                <Icon name="heart" className={s.tileHeart} />
              </div>
              <p className={s.tileName}>{names[(i + k) % names.length]}</p>
              <p className={s.tilePrice}>{price(c, (c.cur === "₹" ? 480 : c.cur === "OMR " ? 5 : 110) * (1 + ((i * 29 + k * 13) % 80) / 100))}</p>
            </div>
          ))}
        </div>
        <TabBar active={1} />
      </div>
    );
  }

  const lines = listLines(c);
  return (
    <div className={cx(s.app, theme)}>
      <div className={s.appTop}>
        <Logo c={c} />
        <span className={s.avatarSm}>{PEOPLE[c.seed % PEOPLE.length].split(" ").map((w) => w[0]).join("")}</span>
      </div>
      <p className={s.appH}>{c.headline}</p>
      <p className={s.appMeta}>4 today · 1 needs attention</p>
      <div className={s.rows}>
        {[0, 1, 2, 3].map((i) => {
          const title = lines.title(i);
          return (
            <div key={i} className={s.row}>
              <span className={cx(s.rowAv, i === 0 && s.rowAvOn)}>
                {title
                  .split(" ")
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span className={s.rowText}>
                <b>{title}</b>
                <small>{lines.sub[i]}</small>
              </span>
              <span className={cx(s.pill, i === 0 && s.pillOn)}>{lines.pills[i]}</span>
            </div>
          );
        })}
      </div>
      <Photo c={c} k={k + 1} w={0.55} className={s.rowPhoto} />
      <span className={s.fab}>
        <Icon name="plus" className={s.fabIcon} />
      </span>
      <TabBar />
    </div>
  );
}

/** Launch screen: brand ground, big mark, the line and a button */
function Splash({ c }: { c: MockCtx }) {
  return (
    <div className={s.splash}>
      <Photo c={c} k={2} w={0.55} className={s.splashImg} />
      <div className={s.splashBody}>
        <span className={s.splashMark}>{c.mark}</span>
        <p className={s.splashH}>{c.headline}</p>
        <p className={s.splashSub}>{c.info.sub}</p>
        <span className={s.appCta}>Get started</span>
      </div>
    </div>
  );
}

export function PhoneMock({ c }: { c: MockCtx }) {
  return (
    <div className={cx(s.board, s.bPhone)}>
      <div className={s.side}>
        <Logo c={c} className={s.sideLogo} />
        <p className={s.sideH}>{c.headline}</p>
        <p className={s.sideSub}>{c.info.sub}</p>
        <span className={s.stores}>
          <span>App Store</span>
          <span>Google Play</span>
        </span>
      </div>
      <div className={s.slotMain}>
        <PhoneFrame tone={c.theme}>
          <AppScreen c={c} kind={c.app} />
        </PhoneFrame>
      </div>
    </div>
  );
}

export function PhonesMock({ c }: { c: MockCtx }) {
  const other: AppKind = c.app === "list" ? "shop" : "list";
  return (
    <div className={cx(s.board, s.bPhones)}>
      <div className={s.slotA}>
        <PhoneFrame tone="dark">
          <Splash c={c} />
        </PhoneFrame>
      </div>
      <div className={s.slotB}>
        <PhoneFrame tone={c.theme}>
          <AppScreen c={c} kind={c.app} />
        </PhoneFrame>
      </div>
      <div className={s.slotC}>
        <PhoneFrame tone={c.theme}>
          <AppScreen c={c} kind={other} k={1} />
        </PhoneFrame>
      </div>
    </div>
  );
}
