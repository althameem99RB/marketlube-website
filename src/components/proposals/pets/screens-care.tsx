/**
 * Tailora's care screens (docs/research/pets-2026-10-11/screens.md §2): the shop counter and stock (7, the front
 * desk's tablet), the pet record (8), visit notes and vaccines (9), the grooming board (10, the salon's tablet) and
 * the kennels (11). Same contract as screens-office.tsx: a page, its default state, its reducer, its boxes.
 *
 * The vet's notes are typed by the vet and labelled so; nothing on these screens is written or suggested by AI.
 */
import type { PointerEvent as ReactPointerEvent } from "react";
import { BellRing, CalendarDays, Camera, Check, CircleAlert, Cpu, FileText, Image as ImageIcon, LogIn, Minus, PawPrint, Plus, Printer, Scale, Search, Send, ShoppingBasket, Syringe, Truck, Workflow } from "lucide-react";
import {
  APP,
  BOARDING_TODAY,
  BOARD_MOVES,
  BOOKINGS,
  BRUNO,
  BRUNO_BOOKING,
  CART_DEFAULT,
  COMMISSIONS,
  DAYCARE_PETS,
  DAYCARE_TODAY,
  FEEDING,
  FOLLOW_UPS,
  GROOM_ALERTS,
  GROOM_STAGES,
  LOW_STOCK,
  LUNA_STAY,
  MAX_VISIT,
  OREO_CARD,
  OREO_STAY,
  PACKAGES,
  PARENTS,
  PETS,
  PURCHASE_ORDER,
  RULES,
  SERVICES,
  SHIFT,
  SHOP_ITEMS,
  STAYS,
  STAYS_TO_COME,
  STAY_REPORTS,
  STAFF,
  STOCK,
  STOCK_VALUE,
  TODAY,
  UNITS,
  VACCINE_COLS,
  VACCINE_GRID,
  VACCINE_RULE,
  gstInside,
  parentOf,
  petOf,
  type Booking,
  type GroomStage,
  type Pet,
  type ServiceKey,
  type Stay,
  type Tone,
  type Unit,
} from "./data";
import { clock, inr, pct } from "./format";
import { WeightChart } from "./charts";
import { Paw, PetAvatar } from "./pets";
import { SampleQr } from "./qr";
import { Btn, Card, Chip, IconBtn, Initials, Page, PillTabs, ServiceTag, Switch, Toast, TopBar, cx, ringFor, rise, svcClass, u, type Box, type ScreenProps, type TourCue } from "./kit";
import c from "./care.module.css";

/* ———————————————— small helpers: the screens read their figures, names, dates and times from data.ts ———————————————— */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "12 Sep 2026" → its parts, and the day as a count (to sort by, and to tell days apart) */
function dayOf(date: string) {
  const [d, m, y] = date.split(" ");
  return { d, m, y, days: Math.round(Date.UTC(Number(y), MONTHS.indexOf(m), Number(d)) / 86_400_000) };
}
const TODAY_DAYS = Math.round(Date.parse(`${TODAY.iso}T00:00:00Z`) / 86_400_000);
/** "4:00 pm" → minutes after midnight */
function minutesOf(at: string): number {
  const m = /^(\d+):(\d+) (am|pm)$/.exec(at);
  return m ? ((Number(m[1]) % 12) + (m[3] === "pm" ? 12 : 0)) * 60 + Number(m[2]) : 0;
}
const lower = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);
const upper = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const andList = (xs: readonly string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : (xs[0] ?? ""));
const TEAM = Object.values(STAFF);
const staffNamed = (name: string) => TEAM.find((x) => x.name === name);
const ruleOf = (id: string) => RULES.find((r) => r.id === id);

/* ═══════════════════════════════ 7. Stock and the shop counter (tablet) ═══════════════════════════════ */

export type ShopState = { cart: Readonly<Record<string, number>>; remind: boolean; paid: boolean };
export type ShopAction = { type: "add"; id: string } | { type: "sub"; id: string } | { type: "remind" } | { type: "pay" } | { type: "reset" };
export const SHOP_DEFAULT: ShopState = { cart: CART_DEFAULT, remind: true, paid: false };
export function shopReduce(s: ShopState, a: ShopAction): ShopState {
  if (a.type === "add") return { ...s, paid: false, cart: { ...s.cart, [a.id]: (s.cart[a.id] ?? 0) + 1 } };
  if (a.type === "sub") {
    const n = (s.cart[a.id] ?? 0) - 1;
    const cart = { ...s.cart };
    if (n <= 0) delete cart[a.id];
    else cart[a.id] = n;
    return { ...s, paid: false, cart };
  }
  if (a.type === "remind") return { ...s, remind: !s.remind };
  if (a.type === "pay") return { ...s, paid: true };
  return SHOP_DEFAULT;
}
export const SHOP_BOXES: Record<string, Box> = {
  counter: { x: 112, y: 96, w: 700, h: 276 },
  stock: { x: 112, y: 388, w: 700, h: 360 },
  expiring: { x: 124, y: 526, w: 676, h: 54 },
  cart: { x: 828, y: 96, w: 436, h: 652 },
  pay: { x: 844, y: 552, w: 404, h: 166 },
};

/** The shopper at the counter is the parent whose app the last screen shows, with her pets */
const SHOPPER = PARENTS[APP.parent];
const SHOPPER_PETS = APP.pets.map((id) => petOf(id));
/** The rule behind the cart's reminder (the automations screen lists it too) */
const FOOD_RULE = ruleOf("AR-24");
/** Who is signed in on the counter's tablet: the front desk, by its initials on today's shift */
const DESK_FACE = SHIFT.on.find((g) => g.group.startsWith("Desk"))?.faces[0];

export function ShopPage({ p = 1, s = SHOP_DEFAULT, on, cue }: ScreenProps<ShopState, ShopAction>) {
  const lines = SHOP_ITEMS.filter((i) => s.cart[i.id]).map((i) => ({ ...i, qty: s.cart[i.id], total: i.price * s.cart[i.id] }));
  const total = lines.reduce((a, l) => a + l.total, 0);
  const food = lines.find((l) => l.group === "Food");
  return (
    <>
      <TopBar kicker="Front desk tablet · the shop counter" title="Shop and stock" actions={<Btn kind="soft" icon={Truck}>{PURCHASE_ORDER.id} draft</Btn>} user={DESK_FACE} />
      <Page className={c.shop}>
        <Card className={c.counter} title="Counter" sub="Tap to add · prices include GST at the sample business's rate" action={<span className={c.scan}><Search aria-hidden strokeWidth={2} />Scan or search</span>} style={{ ...rise(p, 0), ...ringFor(cue, "counter") }}>
          <div className={c.items}>
            {SHOP_ITEMS.map((i) => {
              const n = s.cart[i.id] ?? 0;
              const inner = (
                <>
                  <span className={c.itemArt} data-group={i.group}>
                    <ShoppingBasket aria-hidden strokeWidth={1.75} />
                  </span>
                  <span className={c.itemName}>{i.name}</span>
                  <span className={c.itemFoot}>
                    <b>{inr(i.price)}</b>
                    {n > 0 ? <em className={c.inCart}>{n} in cart</em> : <Plus aria-hidden strokeWidth={2.2} />}
                  </span>
                </>
              );
              return on ? (
                <button key={i.id} type="button" className={cx(c.item, n > 0 && c.itemOn)} onClick={() => on({ type: "add", id: i.id })} aria-label={`Add ${i.name}, ${inr(i.price)}`}>
                  {inner}
                </button>
              ) : (
                <span key={i.id} className={cx(c.item, n > 0 && c.itemOn)}>
                  {inner}
                </span>
              );
            })}
          </div>
        </Card>

        <Card className={c.stock} title="Stock" sub={`Value ${inr(STOCK_VALUE)} · batches and expiry dates; the oldest batch is used first`} pad={false} style={{ ...rise(p, 0.08), ...ringFor(cue, "stock") }}>
          <table className={c.stockTable}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Batch</th>
                <th>In stock</th>
                <th>Expires</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {STOCK.map((it) => {
                const low = it.qty < it.reorder;
                return (
                  <tr key={it.name} data-hot={it.daysLeft ? "" : undefined}>
                    <td>{it.name}</td>
                    <td className={c.dim}>{it.batch ?? "None"}</td>
                    <td>
                      {it.qty} {it.qty === 1 ? it.unit.replace(/s$/, "") : it.unit}
                    </td>
                    <td className={c.dim}>{it.expires ?? "No date"}</td>
                    <td>{it.daysLeft ? <Chip tone="due">{it.daysLeft} days left</Chip> : low ? <Chip tone="overdue">Reorder at {it.reorder}</Chip> : <Chip tone="done">OK</Chip>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className={c.poLine} style={ringFor(cue, "expiring")}>
            <Truck aria-hidden strokeWidth={2} />
            {LOW_STOCK.length} low · {PURCHASE_ORDER.id} drafted for {PURCHASE_ORDER.lines.length} items, {inr(PURCHASE_ORDER.total)} before GST
          </p>
        </Card>

        <Card className={c.cart} pad={false} style={{ ...rise(p, 0.12), ...ringFor(cue, "cart") }}>
          <div className={c.cartHead}>
            <Initials text={SHOPPER.initials} tint="sky" size={40} />
            <div>
              <b>{SHOPPER.name}</b>
              <span>
                {SHOPPER.phone} · {andList(SHOPPER_PETS.map((x) => x.name))}
              </span>
            </div>
            <PetAvatar pet={SHOPPER_PETS[0]} size={36} />
          </div>
          <ul className={c.cartLines}>
            {lines.map((l) => (
              <li key={l.id}>
                <span className={c.lineName}>
                  {l.name}
                  <i>{inr(l.price)} each</i>
                </span>
                <span className={c.stepper}>
                  <IconBtn icon={Minus} label={`One less ${l.name}`} onClick={on ? () => on({ type: "sub", id: l.id }) : undefined} />
                  <b>{l.qty}</b>
                  <IconBtn icon={Plus} label={`One more ${l.name}`} onClick={on ? () => on({ type: "add", id: l.id }) : undefined} />
                </span>
                <b className={c.lineTotal}>{inr(l.total)}</b>
              </li>
            ))}
            {!lines.length && (
              <li className={c.empty}>
                <Paw size={18} color="#DDD3C7" />
                Tap an item to start a sale
              </li>
            )}
          </ul>
          {FOOD_RULE && (
            <div className={cx(c.remind, !food && c.remindOff)}>
              <BellRing aria-hidden strokeWidth={2} />
              <span className={c.remindText}>
                <b>
                  {FOOD_RULE.name}
                  {food ? ` · ${food.name}` : ""}
                </b>
                {food ? `${SHOPPER.name} gets a WhatsApp ${lower(FOOD_RULE.when)}` : "No food in this sale, so there is nothing to remind"}
              </span>
              <Switch on={!!food && s.remind} label={`${FOOD_RULE.name} reminder`} onToggle={on && food ? () => on({ type: "remind" }) : undefined} />
            </div>
          )}
          <div className={c.pay} style={ringFor(cue, "pay")}>
            <div className={c.payFig}>
              <span>Total</span>
              <b>{inr(total)}</b>
              <i>GST inside {inr(gstInside(total))}</i>
            </div>
            <SampleQr size={92} seed={`cart-${total}`} />
            <div className={c.payBtns}>
              {s.paid ? (
                <Chip tone="done">Paid by UPI · receipt sent</Chip>
              ) : (
                <Btn kind="primary" icon={Check} onClick={on && lines.length ? () => on({ type: "pay" }) : undefined}>
                  Paid by UPI
                </Btn>
              )}
              <Btn small kind="ghost" icon={Printer}>
                Print
              </Btn>
              {/* after a sale is paid the viewer can put the sample back as it was (the reducer's "reset") */}
              {s.paid && on && (
                <Btn small kind="primary" onClick={() => on({ type: "reset" })}>
                  Start again
                </Btn>
              )}
            </div>
          </div>
          <p className={c.qrSmall}>Sample UPI code, not payable</p>
        </Card>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 8. The pet record (Bruno) ═══════════════════════════════ */

export type PetTab = "overview" | "visits" | "files";
export type PetProfileState = { tab: PetTab };
export type PetProfileAction = { type: "tab"; tab: PetTab };
export const PET_PROFILE_DEFAULT: PetProfileState = { tab: "overview" };
export const petProfileReduce = (s: PetProfileState, a: PetProfileAction): PetProfileState => ({ ...s, tab: a.tab });
export const PET_PROFILE_BOXES: Record<string, Box> = {
  card: { x: 112, y: 96, w: 320, h: 652 },
  alerts: { x: 128, y: 431, w: 288, h: 132 },
  weight: { x: 448, y: 140, w: 500, h: 290 },
  vaccines: { x: 964, y: 140, w: 300, h: 290 },
  visits: { x: 448, y: 446, w: 500, h: 302 },
  files: { x: 964, y: 446, w: 300, h: 302 },
};

/** "Vaccine certificate, Nov 2025 (PDF)" → its name, its date (when it has one) and its kind */
function docOf(text: string) {
  const m = /^(.*?)(?:, ([^,()]+))? \(([^)]+)\)$/.exec(text);
  return m ? { text, title: m[1], dated: m[2], type: m[3] === m[3].toLowerCase() ? upper(m[3]) : m[3] } : { text, title: text, dated: undefined, type: "File" };
}
/** A visit's place or person in full: a team member with the role and room, or a kennel */
function visitWho(who: string): string {
  const member = staffNamed(who);
  if (member) return `${member.name} · ${member.role}, ${member.room}`;
  const unit = UNITS.find((x) => x.id === who);
  return unit ? `${upper(UNIT_KIND[unit.kind].one)} ${unit.id}` : who;
}

export function PetProfilePage({ p = 1, s = PET_PROFILE_DEFAULT, on, cue }: ScreenProps<PetProfileState, PetProfileAction>) {
  const pet = petOf(BRUNO.pet);
  const parent = parentOf(BRUNO.pet);
  const family = (Object.values(PETS) as readonly Pet[]).filter((x) => x.parent === pet.parent && x.id !== pet.id);
  const docs = BRUNO.documents.map(docOf);
  // the grooms and stays are the visits that leave photos on the record
  const photos = BRUNO.visits.filter((v) => v.service === "groom" || v.service === "board");
  const billed = BRUNO.visits.reduce((a, v) => a + v.amount, 0);
  const first = [...BRUNO.visits].sort((a, b) => dayOf(a.date).days - dayOf(b.date).days)[0];
  const byService = (Object.keys(SERVICES) as ServiceKey[])
    .map((service) => {
      const rows = BRUNO.visits.filter((v) => v.service === service);
      return { service, count: rows.length, amount: rows.reduce((a, v) => a + v.amount, 0) };
    })
    .filter((x) => x.count > 0);
  const due = [...BRUNO.timeline].map((t) => ({ ...t, inDays: dayOf(t.due).days - TODAY_DAYS })).sort((a, b) => a.inDays - b.inDays);
  const reminder = FOLLOW_UPS.find((f) => f.pet === BRUNO.pet);
  const reminderLog = VACCINE_RULE.log.find((line) => line.includes(`${pet.name} (`));
  return (
    <>
      <TopBar kicker="Pets · one record across the clinic, the salon, boarding and the shop" title={`${pet.name}'s record`} actions={<Btn kind="primary" icon={Plus}>Book</Btn>} />
      <Page className={c.pet}>
        <Card tone="peach" className={c.petCard} style={{ ...rise(p, 0), ...ringFor(cue, "card") }}>
          <div className={c.petTop}>
            <PetAvatar pet={pet} size={96} title />
            <b className={c.petName}>{pet.name}</b>
            <span className={c.petBreed}>
              {pet.breed} · {pet.sex}
              {BRUNO.neutered ? ", neutered" : ""} · {pet.age}
            </span>
          </div>
          <dl className={c.facts}>
            <dt>
              <Scale aria-hidden strokeWidth={2} />
              Weight
            </dt>
            <dd>{BRUNO.weightKg} kg</dd>
            <dt>
              <Cpu aria-hidden strokeWidth={2} />
              Microchip
            </dt>
            <dd>{BRUNO.chip}</dd>
            <dt>
              <PawPrint aria-hidden strokeWidth={2} />
              Born
            </dt>
            <dd>{BRUNO.born}</dd>
          </dl>
          <div className={c.parentRow}>
            <Initials text={parent.initials} tint="sage" size={32} />
            <span>
              <b>{parent.name}</b>
              <i>{parent.phone}</i>
            </span>
          </div>
          <div className={c.alerts} style={ringFor(cue, "alerts")}>
            <span className={c.alertHead}>
              <CircleAlert aria-hidden strokeWidth={2} />
              Allergies and alerts
            </span>
            {BRUNO.allergies.map((a) => (
              <Chip key={a} tone="overdue">
                Allergy: {a.toLowerCase()}
              </Chip>
            ))}
            {BRUNO.alerts.map((a) => (
              <Chip key={a} tone="due">
                {a}
              </Chip>
            ))}
          </div>
          <p className={c.diet}>
            <b>Diet on file</b>
            {BRUNO.diet}
          </p>
          <div className={c.family}>
            <span>Family</span>
            {family.map((x) => (
              <span key={x.id} className={c.famPet}>
                <PetAvatar pet={x} size={28} />
                {x.name}, {x.breed.toLowerCase()}
              </span>
            ))}
          </div>
        </Card>

        <div className={c.petTabs}>
          <PillTabs
            label="Record"
            value={s.tab}
            onChange={on ? (tab) => on({ type: "tab", tab }) : undefined}
            items={[
              { id: "overview", label: "Overview" },
              { id: "visits", label: "Visits", count: BRUNO.visits.length },
              { id: "files", label: "Documents and photos", count: docs.length + photos.length },
            ]}
          />
          <span className={c.next}>
            Next: <b>{BRUNO.nextBooking}</b>
          </span>
        </div>

        {s.tab === "overview" && (
          <>
            <Card className={c.weight} title="Weight" sub={`${BRUNO.weightKg} kg · steady over the last year`} style={{ ...rise(p, 0.06), ...ringFor(cue, "weight") }}>
              <WeightChart points={BRUNO.weights} w={460} h={190} p={p} title={`${pet.name}'s weight, ${BRUNO.weights[0].at} to ${BRUNO.weights.at(-1)!.at}`} />
            </Card>
            <Card tone="lemonTint" className={c.vax} title="Vaccines and care" sub="Set by your vets" style={{ ...rise(p, 0.1), ...ringFor(cue, "vaccines") }}>
              <ul className={c.timeline}>
                {BRUNO.timeline.map((t) => (
                  <li key={t.label}>
                    <Syringe aria-hidden strokeWidth={2} />
                    <span className={c.tText}>
                      <b>{t.label}</b>
                      <i>Given {t.given}</i>
                    </span>
                    <Chip tone={t.tone}>{t.due}</Chip>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className={c.visits} title="History" sub="Visits, grooms, stays and bills" style={{ ...rise(p, 0.14), ...ringFor(cue, "visits") }}>
              <ul className={c.history}>
                {BRUNO.visits.map((v) => (
                  <li key={v.date + v.what}>
                    <span className={c.hDate}>{v.date}</span>
                    <ServiceTag service={v.service} />
                    <span className={c.hWhat}>
                      {v.what}
                      <i>{v.who}</i>
                    </span>
                    <b>{inr(v.amount)}</b>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className={c.files} title="Documents and photos" style={{ ...rise(p, 0.18), ...ringFor(cue, "files") }}>
              <ul className={c.docs}>
                {docs.map((d) => (
                  <li key={d.text}>
                    <FileText aria-hidden strokeWidth={2} />
                    {d.text}
                  </li>
                ))}
              </ul>
              <div className={c.photos}>
                {photos.map((v) => (
                  <span key={v.date} className={c.photo}>
                    <PetAvatar pet={pet} size={44} />
                    <i>
                      <ImageIcon aria-hidden strokeWidth={2} />
                      {SERVICES[v.service].short}, {dayOf(v.date).d} {dayOf(v.date).m}
                    </i>
                  </span>
                ))}
              </div>
            </Card>
          </>
        )}

        {s.tab === "visits" && (
          <>
            <Card className={c.visitsAll} title="History" sub={`${BRUNO.visits.length} visits since ${first.date} · ${inr(billed)} billed`}>
              <ul className={c.visitList}>
                {BRUNO.visits.map((v) => {
                  const day = dayOf(v.date);
                  return (
                    <li key={v.date + v.what}>
                      <span className={c.vDay}>
                        <b>{day.d}</b>
                        {day.m} {day.y}
                      </span>
                      <span className={c.vBody}>
                        <ServiceTag service={v.service} />
                        <b>{v.what}</b>
                        <i>{visitWho(v.who)}</i>
                      </span>
                      <b className={c.vAmount}>{inr(v.amount)}</b>
                    </li>
                  );
                })}
              </ul>
              <div className={c.split}>
                <span className={c.splitBar} aria-hidden>
                  {byService.map((x) => (
                    <i key={x.service} className={svcClass(x.service)} style={{ flexGrow: x.amount }} />
                  ))}
                </span>
                <span className={c.splitKey}>
                  {byService.map((x) => (
                    <span key={x.service}>
                      <ServiceTag service={x.service} />
                      {x.count} {x.count === 1 ? "visit" : "visits"} · <b>{inr(x.amount)}</b>
                    </span>
                  ))}
                </span>
              </div>
            </Card>
            <Card tone="lemonTint" className={c.coming} title="Coming up" sub="The next booking and what falls due">
              <div className={c.nextCard}>
                <span className={c.nextKicker}>
                  <CalendarDays aria-hidden strokeWidth={2} />
                  Next booking
                </span>
                <b>{BRUNO_BOOKING.when}</b>
                <span>
                  {BRUNO_BOOKING.service} with {BRUNO_BOOKING.who}
                </span>
                <span>
                  {BRUNO_BOOKING.length} · {inr(BRUNO_BOOKING.price)}
                </span>
                <Chip tone="due">{BRUNO_BOOKING.alert}</Chip>
              </div>
              <ul className={c.timeline}>
                {due.map((t) => (
                  <li key={t.label}>
                    <Syringe aria-hidden strokeWidth={2} />
                    <span className={c.tText}>
                      <b>{t.label}</b>
                      <i>Due {t.due}</i>
                    </span>
                    <Chip tone={t.tone}>In {t.inDays} days</Chip>
                  </li>
                ))}
              </ul>
              {reminder && (
                <p className={c.reminded}>
                  <span>
                    <BellRing aria-hidden strokeWidth={2} />
                    <b>{reminder.status}</b>
                  </span>
                  {reminderLog ?? reminder.what}
                </p>
              )}
            </Card>
          </>
        )}

        {s.tab === "files" && (
          <Card className={c.filesAll} title="Documents and photos" sub={`${docs.length} documents · ${photos.length} photos, kept with the visit they came from`}>
            <ul className={c.tiles}>
              {docs.map((d) => (
                <li key={d.text} className={c.tile}>
                  <span className={c.tileArt} data-type={d.type}>
                    {d.type === "Image" ? (
                      <i className={c.xrayArt} aria-hidden />
                    ) : (
                      <i className={c.sheetArt} aria-hidden>
                        <i />
                        <i />
                        <i />
                        <i />
                      </i>
                    )}
                    <em>{d.type}</em>
                  </span>
                  <b>{d.title}</b>
                  <span>{d.dated ?? "No date on file"}</span>
                </li>
              ))}
              {photos.map((v) => (
                <li key={v.date} className={c.tile}>
                  <span className={c.tileArt} data-type="Photo">
                    <PetAvatar pet={pet} size={84} />
                    <em>Photo</em>
                  </span>
                  <b>{v.what}</b>
                  <span>
                    {v.date} · {visitWho(v.who).split(" · ")[0]}
                  </span>
                </li>
              ))}
              <li className={cx(c.tile, c.tileAdd)}>
                <span className={c.tileArt}>
                  <Plus aria-hidden strokeWidth={2} />
                </span>
                <b>Add a document or a photo</b>
                <span>From the tablet's camera or a file</span>
              </li>
            </ul>
          </Card>
        )}
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 9. Visit notes and vaccines (Max) ═══════════════════════════════ */

export type GridFilter = "all" | "due" | "overdue";
export type ConsultState = { filter: GridFilter; sent: boolean };
export type ConsultAction = { type: "filter"; filter: GridFilter } | { type: "send" };
export const CONSULT_DEFAULT: ConsultState = { filter: "all", sent: true };
export const consultReduce = (s: ConsultState, a: ConsultAction): ConsultState => (a.type === "filter" ? { ...s, filter: a.filter } : { ...s, sent: true });
export const CONSULT_BOXES: Record<string, Box> = {
  notes: { x: 112, y: 96, w: 680, h: 652 },
  vitals: { x: 128, y: 172, w: 648, h: 70 },
  assessment: { x: 128, y: 351, w: 648, h: 49 },
  estimate: { x: 808, y: 96, w: 456, h: 262 },
  grid: { x: 808, y: 374, w: 456, h: 374 },
};

export function ConsultPage({ p = 1, s = CONSULT_DEFAULT, on, cue }: ScreenProps<ConsultState, ConsultAction>) {
  const pet = petOf(MAX_VISIT.pet);
  const parent = parentOf(MAX_VISIT.pet);
  const vet = staffNamed(MAX_VISIT.vet);
  const rows = VACCINE_GRID.filter((r) => s.filter === "all" || r.cells.some((x) => x?.tone === s.filter));
  const n = MAX_VISIT.notes;
  // the vet's notes in the clinic's four parts; the tour rings the assessment, the whole row
  const soap = [
    { k: "S", label: "What the parent says", text: n.told },
    { k: "O", label: "What the vet finds", text: n.found },
    { k: "A", label: "The vet's assessment", text: n.assessment, ring: "assessment", typed: true },
    { k: "P", label: "Plan", text: n.plan },
  ];
  const nextVisitRule = ruleOf("AR-05");
  return (
    <>
      <TopBar kicker={`${vet ? `${vet.room} · ` : ""}${MAX_VISIT.vet} · started ${MAX_VISIT.started}`} title="Visit notes" user={vet?.initials} />
      <Page className={c.consult}>
        <Card className={c.notes} pad={false} style={{ ...rise(p, 0), ...ringFor(cue, "notes") }}>
          <div className={c.notesHead}>
            <PetAvatar pet={pet} size={46} />
            <div>
              <b>
                {pet.name} · {pet.breed}, {pet.age}
              </b>
              <span>
                {parent.name} · {parent.phone} · Reason: {MAX_VISIT.reason}
              </span>
            </div>
            <Chip tone="brand">In consult</Chip>
          </div>
          <div className={c.vitals} style={ringFor(cue, "vitals")}>
            {MAX_VISIT.vitals.map((v) => (
              <span key={v.label} className={c.vital}>
                <i>{v.label}</i>
                <b>{v.value}</b>
                {"note" in v && v.note ? <em>{v.note}</em> : null}
              </span>
            ))}
          </div>
          <dl className={c.soap}>
            {soap.map((row, i) => {
              const ring = row.ring ? ringFor(cue, row.ring) : undefined;
              // a ringed row drops its own rule and the next row's, so the ring is the only line around it
              const bare = ring || (soap[i - 1]?.ring && ringFor(cue, soap[i - 1].ring!));
              return (
                <div key={row.k} className={c.soapRow} style={{ ...ring, ...(bare ? { borderTopColor: "transparent" } : undefined) }}>
                  <dt>
                    <span>{row.k}</span>
                    {row.label}
                  </dt>
                  <dd>
                    {row.text}
                    {row.typed && <em className={c.byVet}>Typed by {MAX_VISIT.vet}</em>}
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className={c.rx}>
            <span className={c.rxBox}>
              <b>Prescription</b>
              {MAX_VISIT.prescription}
              <i>Signed by {MAX_VISIT.vet} · registration number on the PDF</i>
            </span>
            <span className={c.rxBox}>
              <b>Next visit, set by the vet</b>
              {MAX_VISIT.review}
              <i>{nextVisitRule ? `A reminder ${lower(nextVisitRule.when)} books it with ${parent.name}` : `A reminder rule books it with ${parent.name}`}</i>
            </span>
          </div>
          <div className={c.xrays}>
            {MAX_VISIT.files.map((f) => (
              <span key={f} className={c.xray}>
                <i aria-hidden />
                {f}
              </span>
            ))}
            <span className={c.signNote}>Signed notes are never overwritten; changes are added with a reason.</span>
          </div>
        </Card>

        <Card tone="peach" className={c.estimate} title="Plan and estimate" sub={`For ${parent.name} to approve`} style={{ ...rise(p, 0.08), ...ringFor(cue, "estimate") }}>
          <ul className={c.estLines}>
            {MAX_VISIT.estimate.map((e) => (
              <li key={e.label}>
                <span>
                  {e.label}
                  <i>{e.state}</i>
                </span>
                <b>{inr(e.amount)}</b>
              </li>
            ))}
          </ul>
          <div className={c.estFoot}>
            <span>
              Estimate <b>{inr(MAX_VISIT.estimateTotal)}</b>
            </span>
            {s.sent ? <Chip tone="due">Sent on WhatsApp · waiting</Chip> : <Btn small kind="dark" icon={Send} onClick={on ? () => on({ type: "send" }) : undefined}>Send</Btn>}
          </div>
        </Card>

        <Card
          className={c.grid}
          title="Vaccines and deworming"
          sub="Due this week and overdue, set by your vets"
          action={
            <PillTabs
              small
              label="Show"
              value={s.filter}
              onChange={on ? (filter) => on({ type: "filter", filter }) : undefined}
              items={[
                { id: "all", label: "All" },
                { id: "due", label: "Due" },
                { id: "overdue", label: "Overdue" },
              ]}
            />
          }
          style={{ ...rise(p, 0.14), ...ringFor(cue, "grid") }}
        >
          <table className={c.vaxTable}>
            <thead>
              <tr>
                <th>Pet</th>
                {VACCINE_COLS.map((col) => (
                  <th key={col}>{col === "Tick and flea" ? "Tick, flea" : col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.pet}>
                  <td>
                    <span className={c.gridPet}>
                      <PetAvatar pet={petOf(r.pet)} size={22} />
                      {petOf(r.pet).name}
                    </span>
                  </td>
                  {r.cells.map((cell, i) => (
                    <td key={i}>{cell ? <span className={cx(c.cell, c[`cell_${cell.tone}`])}>{cell.text}</span> : <span className={c.none} aria-label="Not needed" />}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 10. The grooming board (tablet) ═══════════════════════════════ */

type Groomer = "sinan" | "merin";
export type GroomFilter = "all" | Groomer;
export type GroomingState = { stage: Readonly<Record<string, GroomStage>>; filter: GroomFilter; drag?: { id: string; col: number }; note?: string };
export type GroomingAction =
  | { type: "filter"; filter: GroomFilter }
  | { type: "drag"; id: string; col: number }
  | { type: "drop" }
  | { type: "cancel" }
  | { type: "move"; id: string; dir: 1 | -1 }
  /** the message has been on screen long enough */
  | { type: "seen" };
const GROOMS = BOOKINGS.filter((b) => b.service === "groom");
const GROOMERS: readonly Groomer[] = ["sinan", "merin"];
const GROOMER_TINT: Record<Groomer, "sky" | "blush"> = { sinan: "sky", merin: "blush" };
const groomerOf = (b: Booking) => STAFF[b.col as Groomer];
export const GROOMING_DEFAULT: GroomingState = { stage: Object.fromEntries(GROOMS.map((b) => [b.id, b.stage!])), filter: "all" };

const MOVED_NOTE: Partial<Record<GroomStage, string>> = {
  "Checked in": "is checked in",
  Bath: "is in the bath",
  Dry: "is drying",
  Style: "is being styled",
  Ready: "is ready for pickup, with the after photo",
  "Picked up": "has gone home",
};
/** What the board says when a card lands on a step (the parent's WhatsApp goes out with it) */
const movedNote = (b: Booking, to: GroomStage) => `${petOf(b.pet).name} ${MOVED_NOTE[to] ?? `moved to ${to}`}. ${parentOf(b.pet).name} gets a WhatsApp.`;

export function groomingReduce(s: GroomingState, a: GroomingAction): GroomingState {
  switch (a.type) {
    case "filter":
      return { ...s, filter: a.filter, note: undefined };
    case "drag":
      return { ...s, drag: { id: a.id, col: a.col }, note: undefined };
    case "cancel":
      return { ...s, drag: undefined };
    case "seen":
      return s.note ? { ...s, note: undefined } : s;
    case "move": {
      const i = GROOM_STAGES.indexOf(s.stage[a.id]);
      const n = Math.max(0, Math.min(GROOM_STAGES.length - 1, i + a.dir));
      return groomingReduce({ ...s, drag: { id: a.id, col: n } }, { type: "drop" });
    }
    case "drop": {
      if (!s.drag) return s;
      const to = GROOM_STAGES[s.drag.col];
      const b = GROOMS.find((x) => x.id === s.drag!.id)!;
      if (to === s.stage[b.id]) return { ...s, drag: undefined };
      return { ...s, drag: undefined, stage: { ...s.stage, [b.id]: to }, note: movedNote(b, to) };
    }
  }
}

/** Board geometry: 7 columns across the 1152 body, the cards from y 196 */
export const BOARD = { left: 112, top: 196, colW: (1152 - 6 * 10) / 7, gap: 10 } as const;
/** The tour's move: the groom in the bath goes to Dry */
const TOUR_GROOM = GROOMS.find((b) => b.stage === "Bath")!;
const TOUR_FROM = GROOM_STAGES.indexOf(TOUR_GROOM.stage!);
const TOUR_TO = TOUR_FROM + 1;
const laneX = (col: number) => BOARD.left + col * (BOARD.colW + BOARD.gap);
/**
 * How far down the tour's card lands in its new lane: under each card already there with an earlier start (a lane is
 * sorted by time). Measured on the drawn board: a card with one line of words is 102.6 high and a lane's gap is 8.
 * The card is carried down as it goes across, so it is let go in its own place (before, it flew along the top of the
 * lane, over the card there, and jumped a place down when let go).
 */
const TOUR_LAND_DY = GROOMS.filter((b) => b.stage === GROOM_STAGES[TOUR_TO] && b.start < TOUR_GROOM.start).length * (102.6 + 8);
export const GROOMING_BOXES: Record<string, Box> = {
  board: { x: 112, y: 150, w: 1152, h: 598 },
  stats: { x: 112, y: 96, w: 1152, h: 44 },
  coco: { x: laneX(TOUR_FROM), y: BOARD.top, w: BOARD.colW, h: 150 },
  /** where the tour's card is let go */
  land: { x: laneX(TOUR_TO), y: BOARD.top + TOUR_LAND_DY, w: BOARD.colW, h: 150 },
  dry: { x: laneX(TOUR_TO), y: 150, w: BOARD.colW, h: 598 },
  ready: { x: laneX(GROOM_STAGES.indexOf("Ready")), y: 150, w: BOARD.colW, h: 598 },
  /** the message after a move, at the foot of the board */
  toast: { x: 516, y: 684, w: 344, h: 46 },
};

/** Before and after photo slots sit on a card from this step on */
const PHOTOS_FROM = GROOM_STAGES.indexOf("Ready");
/**
 * How many of a lane's cards keep the whole card; the rest fold to one line, so a lane never outgrows the board
 * (598 high: 540 for cards under the lane's head). A whole card and its gap take up to 126, or 175 with the photo
 * slots; a folded one 48.
 */
function wholeCards(n: number, photos: boolean): number {
  const whole = photos ? 175 : 126;
  let k = n;
  while (k > 0 && k * whole + (n - k) * 48 > 540) k--;
  return k;
}
/** A grooming pack a pet is using (PACKAGES' own pet, used and of) → "Pack 3 of 6" on that pet's card */
function packOf(pet: Pet): string | undefined {
  const pack = PACKAGES.find((x) => /groom/i.test(x.name) && x.pet === pet.id);
  return pack?.used !== undefined && pack.of !== undefined ? `Pack ${pack.used} of ${pack.of}` : undefined;
}

export function GroomingPage({ p = 1, s = GROOMING_DEFAULT, on, cue }: ScreenProps<GroomingState, GroomingAction>) {
  const tourK = cue?.k?.coco;
  const stageOf = (id: string): GroomStage => (tourK !== undefined && id === TOUR_GROOM.id && tourK >= 1 ? GROOM_STAGES[TOUR_TO] : s.drag?.id === id ? GROOM_STAGES[s.drag.col] : s.stage[id]);
  const list = GROOMS.filter((b) => s.filter === "all" || b.col === s.filter);

  const startDrag = (e: ReactPointerEvent<HTMLElement>, id: string) => {
    if (!on) return;
    const board = (e.currentTarget.closest(`.${c.board}`) as HTMLElement | null)?.getBoundingClientRect();
    if (!board) return;
    const scale = board.width / 1152;
    const x0 = e.clientX;
    const start = GROOM_STAGES.indexOf(s.stage[id]);
    let moved = false;
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - x0) / scale;
      if (!moved && Math.abs(dx) < 8) return;
      moved = true;
      on({ type: "drag", id, col: Math.max(0, Math.min(GROOM_STAGES.length - 1, start + Math.round(dx / (BOARD.colW + BOARD.gap)))) });
    };
    const done = (drop: boolean) => () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      if (moved) on(drop ? { type: "drop" } : { type: "cancel" });
    };
    const up = done(true);
    const cancel = done(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };

  return (
    <>
      <TopBar kicker={`Salon tablet · ${TODAY.short}`} title="Grooming board" actions={<Btn kind="primary" icon={Plus}>Walk-in groom</Btn>} user={STAFF.merin.initials} />
      <Page className={c.groom}>
        <div className={c.groomBar} style={ringFor(cue, "stats")}>
          <PillTabs
            small
            label="Groomer"
            value={s.filter}
            onChange={on ? (filter) => on({ type: "filter", filter }) : undefined}
            items={[
              { id: "all", label: "Both tables", count: GROOMS.length },
              ...GROOMERS.map((g) => ({ id: g, label: STAFF[g].name, count: GROOMS.filter((b) => b.col === g).length })),
            ]}
          />
          <span className={c.groomStat}>Commission this month: {COMMISSIONS.october.map((x) => `${x.who} ${inr(x.amount)}`).join(" · ")}</span>
          <span className={c.groomStat}>Drag a card to the next step; the parent gets a WhatsApp</span>
        </div>
        {/* data-visit: the viewer never starts its sideways swipe here, so a missed grab cannot leave the board */}
        <div className={c.board} style={ringFor(cue, "board")} data-visit="">
          {GROOM_STAGES.map((st, ci) => {
            const cards = list.filter((b) => stageOf(b.id) === st).sort((a, b) => a.start - b.start);
            const photos = ci >= PHOTOS_FROM;
            const whole = wholeCards(cards.length, photos);
            const landing = tourK !== undefined && tourK > 0 && tourK < 1 && ci === TOUR_TO;
            return (
              <section key={st} className={cx(c.lane, (s.drag?.col === ci || landing) && c.laneHot)} aria-label={`${st}: ${cards.length}`} style={st === "Dry" ? ringFor(cue, "dry") : st === "Ready" ? ringFor(cue, "ready") : undefined}>
                <header className={c.laneHead}>
                  <b>{st}</b>
                  <span>{cards.length}</span>
                </header>
                {cards.map((b, idx) => {
                  const pet = petOf(b.pet);
                  const groomer = groomerOf(b);
                  const isTour = b.id === TOUR_GROOM.id;
                  const moving = tourK !== undefined && isTour && tourK > 0 && tourK < 1;
                  const style = moving ? { transform: `translate(${u((BOARD.colW + BOARD.gap) * tourK)}, ${u(TOUR_LAND_DY * tourK - 4 * Math.sin(Math.PI * tourK))})`, zIndex: 5 } : idx === 0 && isTour ? ringFor(cue, "coco") : undefined;
                  const folded = idx >= whole;
                  const pack = packOf(pet);
                  const body = folded ? (
                    <>
                      <PetAvatar pet={pet} size={24} />
                      <span className={c.gName}>
                        <b>{pet.name}</b>
                        <i>{clock(b.start)}</i>
                      </span>
                      <Initials text={groomer.initials} tint={GROOMER_TINT[b.col as Groomer]} size={20} />
                    </>
                  ) : (
                    <>
                      <span className={c.gTop}>
                        <PetAvatar pet={pet} size={32} />
                        <span className={c.gName}>
                          <b>{pet.name}</b>
                          <i>{pet.breed}</i>
                        </span>
                      </span>
                      <span className={c.gWhat}>
                        {clock(b.start)} · {b.what}
                      </span>
                      <span className={c.gFoot}>
                        <Initials text={groomer.initials} tint={GROOMER_TINT[b.col as Groomer]} size={22} />
                        {pack && <Chip tone="brand">{pack}</Chip>}
                        {GROOM_ALERTS[b.pet] && <Chip tone="due">{GROOM_ALERTS[b.pet]}</Chip>}
                      </span>
                      {photos && (
                        <span className={c.gPhotos}>
                          <i>
                            <Camera aria-hidden strokeWidth={2} />
                            Before
                          </i>
                          <i>
                            <Camera aria-hidden strokeWidth={2} />
                            After
                          </i>
                        </span>
                      )}
                    </>
                  );
                  const cls = cx(c.gCard, folded && c.gFold, s.drag?.id === b.id && c.gDragging);
                  return on ? (
                    <button
                      key={b.id}
                      type="button"
                      className={cls}
                      style={style}
                      onPointerDown={(e) => startDrag(e, b.id)}
                      onKeyDown={(e) => {
                        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                        if (!dir) return;
                        e.preventDefault();
                        const board = e.currentTarget.closest(`.${c.board}`);
                        on({ type: "move", id: b.id, dir });
                        // a card is drawn inside its lane, so a move draws a new button: hand it the focus
                        requestAnimationFrame(() => board?.querySelector<HTMLElement>(`[data-groom="${b.id}"]`)?.focus());
                      }}
                      aria-label={`${pet.name}, ${b.what}, ${st}. Drag, or use the arrow keys, to move it.`}
                      data-groom={b.id}
                    >
                      {body}
                    </button>
                  ) : (
                    <span key={b.id} className={cls} style={style}>
                      {body}
                    </span>
                  );
                })}
              </section>
            );
          })}
        </div>
        {on ? (
          // The viewer: the message shows for a few seconds, then clears itself (the animation's end is the timer)
          <div className={c.toastSlot}>
            {s.note && (
              <div key={s.note} className={c.toastLife} onAnimationEnd={(e) => e.target === e.currentTarget && on({ type: "seen" })}>
                <Toast>
                  <Check aria-hidden />
                  {s.note}
                </Toast>
              </div>
            )}
          </div>
        ) : (
          <Toast show={tourK !== undefined && tourK >= 1}>
            <Check aria-hidden />
            {movedNote(TOUR_GROOM, GROOM_STAGES[TOUR_TO])}
          </Toast>
        )}
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 11. Kennels and stays ═══════════════════════════════ */

export type BoardingState = { unit: string };
export type BoardingAction = { type: "unit"; id: string };
/** Opens on the stay that ends today */
export const BOARDING_DEFAULT: BoardingState = { unit: OREO_STAY.unit };
export const boardingReduce = (_s: BoardingState, a: BoardingAction): BoardingState => ({ unit: a.id });
export const BOARDING_BOXES: Record<string, Box> = {
  map: { x: 112, y: 96, w: 640, h: 426 },
  k4: { x: 392, y: 182, w: 80, h: 69 },
  moves: { x: 112, y: 538, w: 640, h: 210 },
  card: { x: 768, y: 96, w: 496, h: 652 },
  feeding: { x: 784, y: 260, w: 464, h: 101 },
  report: { x: 784, y: 371, w: 464, h: 115 },
};

const UNIT_STATE: Record<Unit["state"], { label: string; tone: Tone }> = {
  in: { label: "Staying", tone: "boarding" },
  outToday: { label: "Goes home today", tone: "due" },
  inToday: { label: "Arrives today", tone: "brand" },
  free: { label: "Free", tone: "neutral" },
};
/** Dogs stay in kennels (K), cats in condos (C) */
const UNIT_KIND = { dog: { one: "kennel", zone: "Dog kennels", now: BOARDING_TODAY.now.dogs, tonight: BOARDING_TODAY.tonight.dogs, of: BOARDING_TODAY.capacity.dogs }, cat: { one: "condo", zone: "Cat condos", now: BOARDING_TODAY.now.cats, tonight: BOARDING_TODAY.tonight.cats, of: BOARDING_TODAY.capacity.cats } } as const;

/** Every stay in the kennels now, by unit (data.ts STAYS: Oreo's and Luna's are the two the bills screen and the parent app show) */
const STAY_OF: Readonly<Record<string, Stay | undefined>> = Object.fromEntries(STAYS.map((x) => [x.unit, x]));
/** The stays booked to begin today, by unit (a pet still to arrive shows its dates) */
const COMING_OF: Readonly<Record<string, Stay | undefined>> = Object.fromEntries(STAYS_TO_COME.map((x) => [x.unit, x]));
/** Today's report cards that went out (9 of the 16): data.ts's seven, Oreo's own, and Luna's, the one her parent reads in the app */
const REPORT_OF: Readonly<Record<string, { at: string; by?: string; text: string } | undefined>> = {
  ...STAY_REPORTS,
  [OREO_STAY.unit]: { at: OREO_CARD.reportAt, text: OREO_CARD.report },
  [LUNA_STAY.unit]: { at: APP.report.at, by: APP.report.by, text: `${APP.report.notes.join(". ")}.` },
};
const KENNEL_TEAM = TEAM.filter((x) => x.room === "Kennels");
const ON_SHIFT: readonly string[] = SHIFT.on.flatMap((g) => [...g.faces]);
/** The rules that run by themselves around a stay (the automations screen lists them all) */
const STAY_RULES = { staying: ["AR-16", "AR-17", "AR-18"], arriving: ["AR-14", "AR-15", "AR-16"] } as const;
const ROUND_TONE: Record<(typeof FEEDING)[number]["state"], Tone> = { Next: "brand", Medicine: "due", Later: "neutral" };

/** Today's meal and medicine rounds that reach one unit: its own lines, and the kennels' rounds while the pet is here */
function roundsFor(unit: Unit, moveAt?: number) {
  return FEEDING.flatMap((f) => {
    const own = /^[^:]*\(([KC]\d+)\): (.*)$/.exec(f.what);
    if (own) return own[1] === unit.id ? [{ ...f, text: upper(own[2]), own: true }] : [];
    const at = minutesOf(f.at);
    const here = unit.state === "in" || (moveAt !== undefined && (unit.state === "inToday" ? at >= moveAt : at < moveAt));
    return here ? [{ ...f, text: f.what.split(";")[0], own: false }] : [];
  });
}

function StayCard({ unit, cue }: { unit: Unit; cue?: TourCue }) {
  const kind = UNIT_KIND[unit.kind];
  const pet = unit.pet ? petOf(unit.pet) : undefined;
  const parent = unit.pet ? parentOf(unit.pet) : undefined;
  const state = UNIT_STATE[unit.state];
  const head = (
    <div className={c.stayHead}>
      {pet ? <PetAvatar pet={pet} size={56} /> : <Paw size={40} color="#1F7CC4" />}
      <div>
        <b>
          {unit.id} · {pet ? pet.name : `Free ${kind.one}`}
        </b>
        <span>{pet && parent ? `${pet.breed} · ${parent.name} · ${parent.phone}` : "Ready for the next stay"}</span>
      </div>
      <Chip tone={state.tone}>{state.label}</Chip>
    </div>
  );
  const team = (
    <div className={c.team}>
      <span>Kennel team today</span>
      <ul>
        {KENNEL_TEAM.map((m) => (
          <li key={m.initials}>
            <Initials text={m.initials} tint={ON_SHIFT.includes(m.initials) ? "sky" : "plum"} size={26} />
            <span>
              <b>{m.name}</b>
              <i>{m.role}</i>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );

  if (!pet || !parent) {
    // A free unit: what is taken tonight, what frees up, who is still to arrive
    const mine = UNITS.filter((x) => x.kind === unit.kind);
    const freeNow = mine.filter((x) => x.state === "free").map((x) => x.id);
    const leaving = BOARD_MOVES.filter((m) => m.kind === "out" && mine.some((x) => x.id === m.unit));
    const arriving = BOARD_MOVES.filter((m) => m.kind === "in" && mine.some((x) => x.id === m.unit));
    return (
      <>
        {head}
        <dl className={c.stayGrid}>
          <dt>Tonight</dt>
          <dd>
            {kind.tonight} of {kind.of} {kind.zone.toLowerCase()} taken
          </dd>
          <dt>Free now</dt>
          <dd>{andList(freeNow)}</dd>
          {leaving.length > 0 && (
            <>
              <dt>Free later</dt>
              <dd>{leaving.map((m) => `${m.unit}, when ${petOf(m.pet).name} goes home at ${m.at}`).join(" · ")}</dd>
            </>
          )}
          {arriving.length > 0 && (
            <>
              <dt>Still to arrive</dt>
              <dd>{arriving.map((m) => `${petOf(m.pet).name}, ${m.at}, ${m.unit}`).join(" · ")}</dd>
            </>
          )}
        </dl>
        <div className={c.freeSlot}>
          <Paw size={30} color="#7CC4FF" />
          <b>No stay in {unit.id} tonight</b>
          <span>A new booking for a {unit.kind} can go straight in here.</span>
          <Btn kind="dark" icon={Plus}>
            Book a stay
          </Btn>
        </div>
        {team}
      </>
    );
  }

  const stay = STAY_OF[unit.id];
  // the dates the card shows: the stay's own, or the booking's for a pet still to arrive
  const dates = stay ?? COMING_OF[unit.id];
  const report = REPORT_OF[unit.id];
  const move = BOARD_MOVES.find((m) => m.unit === unit.id);
  const own = unit.id === OREO_STAY.unit;
  const arriving = unit.state === "inToday";
  const rounds = roundsFor(unit, move ? minutesOf(move.at) : undefined);
  // a unit's own line in the rounds (a medicine) already says what its care note would
  const ownRound = rounds.some((f) => f.own);
  const ruleIds: readonly string[] = arriving ? STAY_RULES.arriving : STAY_RULES.staying;
  const rules = ruleIds.map(ruleOf).filter((r) => r !== undefined);
  const cardRule = ruleOf("AR-16");
  const cards = BOARDING_TODAY.reportCards;
  const cardsBar = (
    <span className={c.cardsBar}>
      <i style={{ width: `${(100 * cards.sent) / cards.of}%` }} />
    </span>
  );
  return (
    <>
      {head}
      <dl className={c.stayGrid}>
        <dt>Stay</dt>
        <dd>{dates ? `${dates.from} to ${dates.to} · ${dates.nights} nights` : move ? `${arriving ? "Arrives" : "Goes home"} today, ${move.at}` : "Staying tonight"}</dd>
        <dt>{arriving ? "Drop-off" : "Pickup"}</dt>
        <dd>{own ? OREO_CARD.pickup : parent.name}</dd>
        {own ? (
          <>
            <dt>Belongings</dt>
            <dd>{OREO_CARD.belongings.join(" · ")}</dd>
          </>
        ) : (
          <>
            <dt>Pet</dt>
            <dd>
              {pet.sex} · {pet.age}
            </dd>
            {!stay && !move && !ownRound && (
              <>
                <dt>Care note</dt>
                <dd>{unit.note ?? "None on file"}</dd>
              </>
            )}
          </>
        )}
      </dl>

      <div className={c.feedBox} style={ringFor(cue, "feeding")}>
        <b>Feeding and medicine</b>
        {own ? (
          <>
            {OREO_CARD.feeding.map((f) => (
              <span key={f}>
                <Check aria-hidden strokeWidth={2.4} />
                {f}
              </span>
            ))}
            <span>Medicine: {OREO_CARD.medicine}</span>
          </>
        ) : (
          <ul className={c.rounds}>
            {rounds.map((f) => (
              <li key={f.at}>
                <b>{f.at}</b>
                <span className={c.rText}>
                  {f.text}
                  <i>{f.who}</i>
                </span>
                <Chip tone={ROUND_TONE[f.state]}>{f.state}</Chip>
              </li>
            ))}
          </ul>
        )}
      </div>

      {report ? (
        <>
          <div className={c.report} style={ringFor(cue, "report")}>
            <span className={c.reportPhoto}>
              <PetAvatar pet={pet} size={58} />
              <i>Photo, {report.at}</i>
            </span>
            <span className={c.reportText}>
              <b>
                Report card sent {report.at}
                {report.by ? ` by ${report.by}` : ""}
              </b>
              {report.text}
            </span>
          </div>
          <div className={c.cards}>
            <span>
              Report cards today <b>{cards.sent} of {cards.of}</b> sent
            </span>
            {cardsBar}
          </div>
        </>
      ) : (
        !arriving && (
          <div className={c.report}>
            <span className={cx(c.reportPhoto, c.reportEmpty)}>
              <Camera aria-hidden strokeWidth={1.8} />
              <i>Today&apos;s photo</i>
            </span>
            <span className={c.reportText}>
              <b>Today&apos;s report card</b>
              {cardRule ? `${cardRule.when}, a photo and a short note go to ${parent.name} on ${cardRule.channels.join(" and ")}.` : null}
              <span className={c.cardsLine}>
                <span>
                  <b>{cards.sent} of {cards.of}</b> report cards sent so far today
                </span>
                {cardsBar}
              </span>
            </span>
          </div>
        )
      )}

      {!report && rules.length > 0 && (
        <div className={c.stayRules}>
          <b>
            <Workflow aria-hidden strokeWidth={2} />
            Runs by itself for this stay
          </b>
          <ul>
            {rules.map((r) => (
              <li key={r.id}>
                <span>{r.name}</span>
                <i>{r.when}</i>
              </li>
            ))}
          </ul>
        </div>
      )}

      {stay ? (
        <>
          <div className={c.stayBill}>
            <span>
              <b>Stay bill</b>
              {stay.nights} nights × {inr(stay.rate)} = {inr(stay.sub)} · GST {pct(stay.gst, stay.sub)} {inr(stay.gst)}
            </span>
            <b>{inr(stay.total)}</b>
          </div>
          <div className={c.checkout}>
            <span>
              Deposit {inr(stay.deposit)} held · <b>{inr(stay.due)}</b> due at pickup
            </span>
            {move ? (
              <Btn kind="dark" icon={Check}>
                Check out
              </Btn>
            ) : (
              unit.note && <Chip tone="boarding" solid>{unit.note}</Chip>
            )}
          </div>
        </>
      ) : arriving && move ? (
        <>
          <div className={c.freeSlot}>
            <PetAvatar pet={pet} size={40} />
            <b>
              {pet.name} arrives at {move.at}
            </b>
            <span>
              {unit.id} is held for {pet.sex === "Male" ? "him" : "her"} until then.
            </span>
            <Btn kind="primary" icon={LogIn}>
              Check in
            </Btn>
          </div>
          {team}
        </>
      ) : move ? (
        <>
          {team}
          <div className={c.checkout}>
            <span>
              Goes home at <b>{move.at}</b> · the bill closes at check-out
            </span>
            <Btn kind="dark" icon={Check}>
              Check out
            </Btn>
          </div>
        </>
      ) : (
        team
      )}
    </>
  );
}

export function BoardingPage({ p = 1, s = BOARDING_DEFAULT, on, cue }: ScreenProps<BoardingState, BoardingAction>) {
  const unit = UNITS.find((x) => x.id === s.unit) ?? UNITS.find((x) => x.id === BOARDING_DEFAULT.unit) ?? UNITS[0];
  const staying = BOARDING_TODAY.now.dogs + BOARDING_TODAY.now.cats;
  const tonight = BOARDING_TODAY.tonight.dogs + BOARDING_TODAY.tonight.cats;
  const yardFree = Math.max(0, DAYCARE_TODAY.of - DAYCARE_TODAY.in);
  const tile = (x: Unit) => {
    const pp = x.pet ? petOf(x.pet) : undefined;
    const inner = (
      <>
        <span className={c.unitId}>{x.id}</span>
        {pp ? <PetAvatar pet={pp} size={34} /> : <span className={c.unitFree} />}
        <span className={c.unitName}>{pp ? pp.name : "Free"}</span>
      </>
    );
    const cls = cx(c.unit, c[`u_${x.state}`], s.unit === x.id && c.unitSel);
    const ring = x.id === OREO_STAY.unit ? ringFor(cue, "k4") : undefined;
    return on ? (
      <button key={x.id} type="button" className={cls} onClick={() => on({ type: "unit", id: x.id })} aria-pressed={s.unit === x.id} aria-label={`${x.id}: ${pp ? `${pp.name}, ${UNIT_STATE[x.state].label.toLowerCase()}` : `free ${UNIT_KIND[x.kind].one}`}`} style={ring}>
        {inner}
      </button>
    ) : (
      <span key={x.id} className={cls} style={ring}>
        {inner}
      </span>
    );
  };
  return (
    <>
      <TopBar kicker={`Boarding · ${staying} staying now · ${tonight} tonight`} title="Kennels and stays" actions={<Btn kind="primary" icon={Plus}>Check in</Btn>} user={STAFF.joby.initials} />
      <Page className={c.boarding}>
        <Card
          className={c.map}
          title="Kennel map"
          sub="Tap a kennel or condo for its stay"
          style={{ ...rise(p, 0), ...ringFor(cue, "map") }}
          action={
            <span className={c.legend}>
              {Object.entries(UNIT_STATE).map(([k, v]) => (
                <Chip key={k} tone={v.tone}>
                  {v.label}
                </Chip>
              ))}
            </span>
          }
        >
          {(["dog", "cat"] as const).map((k) => (
            <div key={k} className={c.zoneBlock}>
              <span className={c.zone}>
                {UNIT_KIND[k].zone} · {UNIT_KIND[k].now} of {UNIT_KIND[k].of}
              </span>
              <div className={c.unitGrid}>{UNITS.filter((x) => x.kind === k).map(tile)}</div>
            </div>
          ))}
          <div className={c.yard}>
            <span className={c.zone}>
              Daycare yard · {DAYCARE_TODAY.in} of {DAYCARE_TODAY.of}
            </span>
            <span className={c.yardPets} role="img" aria-label={`${DAYCARE_TODAY.in} pets in the daycare yard, ${yardFree} ${yardFree === 1 ? "place" : "places"} free`}>
              {DAYCARE_PETS.map((id) => (
                <PetAvatar key={id} pet={petOf(id)} size={26} />
              ))}
              {Array.from({ length: yardFree }, (_, i) => (
                <span key={i} className={c.yardFree} />
              ))}
            </span>
          </div>
        </Card>
        <Card className={c.moves} title="Today" sub="Arrivals, departures, meals and medicines" style={{ ...rise(p, 0.08), ...ringFor(cue, "moves") }}>
          <div className={c.movesGrid}>
            <ul className={c.moveList}>
              {BOARD_MOVES.map((m) => (
                <li key={m.pet}>
                  <PetAvatar pet={petOf(m.pet)} size={24} />
                  <span>
                    <b>{petOf(m.pet).name}</b> {m.kind === "in" ? "arrives" : "goes home"} {m.at}
                  </span>
                  <Chip tone={m.kind === "in" ? "brand" : "due"}>{m.unit}</Chip>
                </li>
              ))}
            </ul>
            <ul className={c.feedList}>
              {FEEDING.map((f) => (
                <li key={f.at}>
                  <b>{f.at}</b>
                  <span>{f.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
        <Card tone="skyTint" className={c.stay} pad={false} style={{ ...rise(p, 0.12), ...ringFor(cue, "card") }}>
          <StayCard unit={unit} cue={cue} />
        </Card>
      </Page>
    </>
  );
}
