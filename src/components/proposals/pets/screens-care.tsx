/**
 * Tailora's care screens (docs/research/pets-2026-10-11/screens.md §2): the shop counter and stock (7, the front
 * desk's tablet), the pet record (8), visit notes and vaccines (9), the grooming board (10, the salon's tablet) and
 * the kennels (11). Same contract as screens-office.tsx: a page, its default state, its reducer, its boxes.
 *
 * The vet's notes are typed by the vet and labelled so; nothing on these screens is written or suggested by AI.
 */
import type { PointerEvent as ReactPointerEvent } from "react";
import { BellRing, Camera, Check, CircleAlert, Cpu, FileText, Image as ImageIcon, Minus, PawPrint, Plus, Printer, Scale, Search, Send, ShoppingBasket, Syringe, Truck } from "lucide-react";
import {
  BOARDING_TODAY,
  DAYCARE_PETS,
  DAYCARE_TODAY,
  BOOKINGS,
  BRUNO,
  CART_DEFAULT,
  COMMISSIONS,
  FEEDING,
  GROOM_STAGES,
  LOW_STOCK,
  MAX_VISIT,
  OREO_CARD,
  OREO_STAY,
  PARENTS,
  PETS,
  PURCHASE_ORDER,
  SHOP_ITEMS,
  STOCK,
  STOCK_VALUE,
  UNITS,
  VACCINE_COLS,
  VACCINE_GRID,
  BOARD_MOVES,
  gstInside,
  parentOf,
  petOf,
  type GroomStage,
  type PetId,
} from "./data";
import { clock, inr } from "./format";
import { WeightChart } from "./charts";
import { Paw, PetAvatar } from "./pets";
import { SampleQr } from "./qr";
import { Btn, Card, Chip, IconBtn, Initials, Page, PillTabs, ServiceTag, Switch, Toast, TopBar, cx, ringFor, rise, u, type Box, type ScreenProps } from "./kit";
import c from "./care.module.css";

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
  counter: { x: 112, y: 96, w: 700, h: 300 },
  stock: { x: 112, y: 412, w: 700, h: 336 },
  expiring: { x: 128, y: 560, w: 668, h: 92 },
  cart: { x: 828, y: 96, w: 436, h: 652 },
  pay: { x: 844, y: 560, w: 404, h: 170 },
};

export function ShopPage({ p = 1, s = SHOP_DEFAULT, on, cue }: ScreenProps<ShopState, ShopAction>) {
  const lines = SHOP_ITEMS.filter((i) => s.cart[i.id]).map((i) => ({ ...i, qty: s.cart[i.id], total: i.price * s.cart[i.id] }));
  const total = lines.reduce((a, l) => a + l.total, 0);
  const meera = PARENTS.meera;
  return (
    <>
      <TopBar kicker="Front desk tablet · the shop counter" title="Shop and stock" actions={<Btn kind="soft" icon={Truck}>{PURCHASE_ORDER.id} draft</Btn>} user="FD" />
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
              {STOCK.slice(0, 6).map((it) => {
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
            <Initials text={meera.initials} tint="sky" size={40} />
            <div>
              <b>{meera.name}</b>
              <span>
                {meera.phone} · Luna and Pepper
              </span>
            </div>
            <PetAvatar pet={PETS.luna} size={36} />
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
          <div className={c.remind}>
            <BellRing aria-hidden strokeWidth={2} />
            <span>
              Remind Meera N. on WhatsApp before the kitten food runs out (in about 30 days)
            </span>
            <Switch on={s.remind} label="Food reminder" onToggle={on ? () => on({ type: "remind" }) : undefined} />
          </div>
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
  alerts: { x: 128, y: 470, w: 288, h: 120 },
  weight: { x: 448, y: 140, w: 500, h: 290 },
  vaccines: { x: 964, y: 140, w: 300, h: 290 },
  visits: { x: 448, y: 446, w: 500, h: 302 },
  files: { x: 964, y: 446, w: 300, h: 302 },
};

export function PetProfilePage({ p = 1, s = PET_PROFILE_DEFAULT, on, cue }: ScreenProps<PetProfileState, PetProfileAction>) {
  const pet = petOf(BRUNO.pet);
  const parent = parentOf(BRUNO.pet);
  return (
    <>
      <TopBar kicker="Pets · one record across the clinic, the salon, boarding and the shop" title={`${pet.name}'s record`} actions={<Btn kind="primary" icon={Plus}>Book</Btn>} />
      <Page className={c.pet}>
        <Card tone="peach" className={c.petCard} style={{ ...rise(p, 0), ...ringFor(cue, "card") }}>
          <div className={c.petTop}>
            <PetAvatar pet={pet} size={96} title />
            <b className={c.petName}>{pet.name}</b>
            <span className={c.petBreed}>
              {pet.breed} · {pet.sex}, neutered · {pet.age}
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
          <div className={c.family}>
            <span>Family</span>
            <span className={c.famPet}>
              <PetAvatar pet={PETS.kiwi} size={28} />
              Kiwi, budgie
            </span>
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
              { id: "files", label: "Documents and photos", count: BRUNO.documents.length },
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
                    <span>
                      <b>{t.label}</b>
                      <i>Given {t.given}</i>
                    </span>
                    <Chip tone={t.tone}>{t.due}</Chip>
                  </li>
                ))}
              </ul>
            </Card>
          </>
        )}
        {(s.tab === "overview" || s.tab === "visits") && (
          <Card className={cx(c.visits, s.tab === "visits" && c.wide)} title="History" sub="Visits, grooms, stays and bills" style={{ ...rise(p, 0.14), ...ringFor(cue, "visits") }}>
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
            <p className={c.diet}>Diet on file: {BRUNO.diet}</p>
          </Card>
        )}
        {(s.tab === "overview" || s.tab === "files") && (
          <Card className={cx(c.files, s.tab === "files" && c.wide)} title="Documents and photos" style={{ ...rise(p, 0.18), ...ringFor(cue, "files") }}>
            <ul className={c.docs}>
              {BRUNO.documents.map((d) => (
                <li key={d}>
                  <FileText aria-hidden strokeWidth={2} />
                  {d}
                </li>
              ))}
            </ul>
            <div className={c.photos}>
              {["Groom, 12 Sep", "Boarding, May"].map((x) => (
                <span key={x} className={c.photo}>
                  <PetAvatar pet={pet} size={44} />
                  <i>
                    <ImageIcon aria-hidden strokeWidth={2} />
                    {x}
                  </i>
                </span>
              ))}
            </div>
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
  assessment: { x: 128, y: 390, w: 648, h: 60 },
  estimate: { x: 808, y: 96, w: 456, h: 250 },
  grid: { x: 808, y: 362, w: 456, h: 386 },
};

export function ConsultPage({ p = 1, s = CONSULT_DEFAULT, on, cue }: ScreenProps<ConsultState, ConsultAction>) {
  const pet = petOf(MAX_VISIT.pet);
  const parent = parentOf(MAX_VISIT.pet);
  const rows = VACCINE_GRID.filter((r) => s.filter === "all" || r.cells.some((x) => x?.tone === s.filter));
  const n = MAX_VISIT.notes;
  return (
    <>
      <TopBar kicker={`Consult 2 · ${MAX_VISIT.vet} · started ${MAX_VISIT.started}`} title="Visit notes" user="RA" />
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
            <dt>
              <span>S</span>What the parent says
            </dt>
            <dd>{n.told}</dd>
            <dt>
              <span>O</span>What the vet finds
            </dt>
            <dd>{n.found}</dd>
            <dt style={ringFor(cue, "assessment")}>
              <span>A</span>The vet's assessment
            </dt>
            <dd>
              {n.assessment} <em className={c.byVet}>Typed by {MAX_VISIT.vet}</em>
            </dd>
            <dt>
              <span>P</span>Plan
            </dt>
            <dd>{n.plan}</dd>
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
              <i>A reminder rule books it with Joseph K.</i>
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
            {s.sent ? <Chip tone="due">Sent on WhatsApp 11:39 · waiting</Chip> : <Btn small kind="dark" icon={Send} onClick={on ? () => on({ type: "send" }) : undefined}>Send</Btn>}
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

export type GroomFilter = "all" | "sinan" | "merin";
export type GroomingState = { stage: Readonly<Record<string, GroomStage>>; filter: GroomFilter; drag?: { id: string; col: number }; note?: string };
export type GroomingAction = { type: "filter"; filter: GroomFilter } | { type: "drag"; id: string; col: number } | { type: "drop" } | { type: "cancel" } | { type: "move"; id: string; dir: 1 | -1 };
const GROOMS = BOOKINGS.filter((b) => b.service === "groom");
export const GROOMING_DEFAULT: GroomingState = { stage: Object.fromEntries(GROOMS.map((b) => [b.id, b.stage!])), filter: "all" };

const MOVED_NOTE: Partial<Record<GroomStage, string>> = {
  "Checked in": "is checked in",
  Bath: "is in the bath",
  Dry: "is drying",
  Style: "is being styled",
  Ready: "is ready for pickup, with the after photo",
  "Picked up": "has gone home",
};

export function groomingReduce(s: GroomingState, a: GroomingAction): GroomingState {
  switch (a.type) {
    case "filter":
      return { ...s, filter: a.filter };
    case "drag":
      return { ...s, drag: { id: a.id, col: a.col }, note: undefined };
    case "cancel":
      return { ...s, drag: undefined };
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
      const pet = petOf(b.pet);
      return { ...s, drag: undefined, stage: { ...s.stage, [b.id]: to }, note: `${pet.name} ${MOVED_NOTE[to] ?? `moved to ${to}`}. ${parentOf(b.pet).name} gets a WhatsApp.` };
    }
  }
}

/** Board geometry: 7 columns across the 1152 body, the cards from y 196 */
export const BOARD = { left: 112, top: 196, colW: (1152 - 6 * 10) / 7, gap: 10 } as const;
export const GROOMING_BOXES: Record<string, Box> = {
  board: { x: 112, y: 150, w: 1152, h: 598 },
  stats: { x: 112, y: 96, w: 1152, h: 44 },
  coco: { x: BOARD.left + 2 * (BOARD.colW + BOARD.gap), y: BOARD.top, w: BOARD.colW, h: 150 },
  dry: { x: BOARD.left + 3 * (BOARD.colW + BOARD.gap), y: 150, w: BOARD.colW, h: 598 },
  ready: { x: BOARD.left + 5 * (BOARD.colW + BOARD.gap), y: 150, w: BOARD.colW, h: 598 },
};

export function GroomingPage({ p = 1, s = GROOMING_DEFAULT, on, cue }: ScreenProps<GroomingState, GroomingAction>) {
  const cocoK = cue?.k?.coco;
  const stageOf = (id: string): GroomStage => (cocoK !== undefined && id === "b22" && cocoK >= 1 ? "Dry" : s.drag?.id === id ? GROOM_STAGES[s.drag.col] : s.stage[id]);
  const list = GROOMS.filter((b) => s.filter === "all" || b.col === s.filter);
  const counts = { sinan: GROOMS.filter((b) => b.col === "sinan").length, merin: GROOMS.filter((b) => b.col === "merin").length };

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
      <TopBar kicker="Salon tablet · Wed 28 Oct" title="Grooming board" actions={<Btn kind="primary" icon={Plus}>Walk-in groom</Btn>} user="ME" />
      <Page className={c.groom}>
        <div className={c.groomBar} style={ringFor(cue, "stats")}>
          <PillTabs
            small
            label="Groomer"
            value={s.filter}
            onChange={on ? (filter) => on({ type: "filter", filter }) : undefined}
            items={[
              { id: "all", label: "Both tables", count: GROOMS.length },
              { id: "sinan", label: "Sinan", count: counts.sinan },
              { id: "merin", label: "Merin", count: counts.merin },
            ]}
          />
          <span className={c.groomStat}>
            Commission this month: Sinan {inr(COMMISSIONS.october[0].amount)} · Merin {inr(COMMISSIONS.october[1].amount)}
          </span>
          <span className={c.groomStat}>Drag a card to the next step; the parent gets a WhatsApp</span>
        </div>
        <div className={c.board} style={ringFor(cue, "board")}>
          {GROOM_STAGES.map((st, ci) => {
            const cards = list.filter((b) => stageOf(b.id) === st).sort((a, b) => a.start - b.start);
            return (
              <section key={st} className={cx(c.lane, (s.drag?.col === ci || (cocoK !== undefined && cocoK > 0 && cocoK < 1 && ci === 3)) && c.laneHot)} aria-label={`${st}: ${cards.length}`} style={st === "Dry" ? ringFor(cue, "dry") : st === "Ready" ? ringFor(cue, "ready") : undefined}>
                <header className={c.laneHead}>
                  <b>{st}</b>
                  <span>{cards.length}</span>
                </header>
                {cards.map((b, idx) => {
                  const pet = petOf(b.pet);
                  const moving = cocoK !== undefined && b.id === "b22" && cocoK > 0 && cocoK < 1;
                  const style = moving ? { transform: `translate(${u((BOARD.colW + BOARD.gap) * cocoK)}, ${u(-4 * Math.sin(Math.PI * cocoK))})`, zIndex: 5 } : idx === 0 && b.id === "b22" ? ringFor(cue, "coco") : undefined;
                  const late = st === "Ready" || st === "Picked up";
                  const body = (
                    <>
                      <span className={c.gTop}>
                        <PetAvatar pet={pet} size={32} />
                        <span>
                          <b>{pet.name}</b>
                          <i>{pet.breed}</i>
                        </span>
                      </span>
                      <span className={c.gWhat}>
                        {clock(b.start)} · {b.what}
                      </span>
                      <span className={c.gFoot}>
                        <Initials text={b.col === "sinan" ? "SI" : "ME"} tint={b.col === "sinan" ? "sky" : "blush"} size={22} />
                        {b.pet === "coco" && <Chip tone="brand">Pack 3 of 6</Chip>}
                        {b.pet === "daisy" && <Chip tone="due">Senior: gentle</Chip>}
                      </span>
                      {late && (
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
                  return on ? (
                    <button
                      key={b.id}
                      type="button"
                      className={cx(c.gCard, s.drag?.id === b.id && c.gDragging)}
                      style={style}
                      onPointerDown={(e) => startDrag(e, b.id)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                          e.preventDefault();
                          on({ type: "move", id: b.id, dir: e.key === "ArrowRight" ? 1 : -1 });
                        }
                      }}
                      aria-label={`${pet.name}, ${b.what}, ${st}. Drag, or use the arrow keys, to move it.`}
                      data-visit=""
                    >
                      {body}
                    </button>
                  ) : (
                    <span key={b.id} className={c.gCard} style={style}>
                      {body}
                    </span>
                  );
                })}
              </section>
            );
          })}
        </div>
        <Toast show={!!s.note || (cocoK !== undefined && cocoK >= 1)}>
          <Check aria-hidden />
          {s.note ?? "Coco is drying. Divya S. gets a WhatsApp."}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 11. Kennels and stays ═══════════════════════════════ */

export type BoardingState = { unit: string };
export type BoardingAction = { type: "unit"; id: string };
export const BOARDING_DEFAULT: BoardingState = { unit: "K4" };
export const boardingReduce = (_s: BoardingState, a: BoardingAction): BoardingState => ({ unit: a.id });
export const BOARDING_BOXES: Record<string, Box> = {
  map: { x: 112, y: 96, w: 640, h: 420 },
  k4: { x: 300, y: 196, w: 84, h: 92 },
  moves: { x: 112, y: 532, w: 640, h: 216 },
  card: { x: 768, y: 96, w: 496, h: 652 },
  feeding: { x: 784, y: 330, w: 464, h: 120 },
  report: { x: 784, y: 470, w: 464, h: 130 },
};

const UNIT_STATE: Record<string, { label: string; tone: "boarding" | "brand" | "due" | "neutral" }> = {
  in: { label: "Staying", tone: "boarding" },
  outToday: { label: "Goes home today", tone: "due" },
  inToday: { label: "Arrives today", tone: "brand" },
  free: { label: "Free", tone: "neutral" },
};

export function BoardingPage({ p = 1, s = BOARDING_DEFAULT, on, cue }: ScreenProps<BoardingState, BoardingAction>) {
  const unit = UNITS.find((x) => x.id === s.unit) ?? UNITS[3];
  const pet = unit.pet ? petOf(unit.pet) : undefined;
  const isOreo = unit.id === "K4";
  const tile = (x: (typeof UNITS)[number]) => {
    const pp = x.pet ? petOf(x.pet) : undefined;
    const inner = (
      <>
        <span className={c.unitId}>{x.id}</span>
        {pp ? <PetAvatar pet={pp} size={34} /> : <span className={c.unitFree} />}
        <span className={c.unitName}>{pp ? pp.name : "Free"}</span>
      </>
    );
    const cls = cx(c.unit, c[`u_${x.state}`], s.unit === x.id && c.unitSel);
    return on ? (
      <button key={x.id} type="button" className={cls} onClick={() => on({ type: "unit", id: x.id })} aria-pressed={s.unit === x.id} aria-label={`${x.id}: ${pp ? `${pp.name}, ${UNIT_STATE[x.state].label}` : "free"}`} style={x.id === "K4" ? ringFor(cue, "k4") : undefined}>
        {inner}
      </button>
    ) : (
      <span key={x.id} className={cls} style={x.id === "K4" ? ringFor(cue, "k4") : undefined}>
        {inner}
      </span>
    );
  };
  return (
    <>
      <TopBar kicker="Boarding · 16 staying now · 16 tonight" title="Kennels and stays" actions={<Btn kind="primary" icon={Plus}>Check in</Btn>} user="JO" />
      <Page className={c.boarding}>
        <Card className={c.map} title="Kennel map" sub="Tap a kennel to open its stay" style={{ ...rise(p, 0), ...ringFor(cue, "map") }} action={<span className={c.legend}>{Object.entries(UNIT_STATE).map(([k, v]) => <Chip key={k} tone={v.tone}>{v.label}</Chip>)}</span>}>
          <span className={c.zone}>Dogs · 12 of 14</span>
          <div className={c.dogGrid}>{UNITS.filter((x) => x.kind === "dog").map(tile)}</div>
          <span className={c.zone}>Cats · 4 of 6</span>
          <div className={c.catGrid}>{UNITS.filter((x) => x.kind === "cat").map(tile)}</div>
          <div className={c.yard}>
            <span className={c.zone}>Daycare yard · {DAYCARE_TODAY.in} of {DAYCARE_TODAY.of}</span>
            <span className={c.yardPets}>
              {DAYCARE_PETS.map((id) => (
                <PetAvatar key={id} pet={petOf(id)} size={26} />
              ))}
              <span className={c.yardFree} aria-label="1 place free" />
            </span>
          </div>
        </Card>
        <Card className={c.moves} title="Today" sub="Arrivals, departures, meals and medicines" style={{ ...rise(p, 0.08), ...ringFor(cue, "moves") }}>
          <div className={c.movesGrid}>
            <ul className={c.moveList}>
              {BOARD_MOVES.map((m) => (
                <li key={m.pet}>
                  <PetAvatar pet={petOf(m.pet)} size={26} />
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
          <div className={c.stayHead}>
            {pet ? <PetAvatar pet={pet} size={56} /> : <Paw size={40} color="#1F7CC4" />}
            <div>
              <b>
                {unit.id} · {pet ? pet.name : "Free kennel"}
              </b>
              <span>{pet ? `${pet.breed} · ${parentOf(unit.pet as PetId).name} · ${parentOf(unit.pet as PetId).phone}` : "Ready for the next stay"}</span>
            </div>
            <Chip tone={UNIT_STATE[unit.state].tone}>{UNIT_STATE[unit.state].label}</Chip>
          </div>
          {isOreo ? (
            <>
              <dl className={c.stayGrid}>
                <dt>Stay</dt>
                <dd>
                  {OREO_STAY.from} to {OREO_STAY.to} · {OREO_STAY.nights} nights
                </dd>
                <dt>Pickup</dt>
                <dd>{OREO_CARD.pickup}</dd>
                <dt>Belongings</dt>
                <dd>{OREO_CARD.belongings.join(" · ")}</dd>
              </dl>
              <div className={c.feedBox} style={ringFor(cue, "feeding")}>
                <b>Feeding and medicine</b>
                {OREO_CARD.feeding.map((f) => (
                  <span key={f}>
                    <Check aria-hidden strokeWidth={2.4} />
                    {f}
                  </span>
                ))}
                <span>Medicine: {OREO_CARD.medicine}</span>
              </div>
              <div className={c.report} style={ringFor(cue, "report")}>
                <span className={c.reportPhoto}>
                  <PetAvatar pet={petOf("oreo")} size={58} />
                  <i>Photo, {OREO_CARD.reportAt}</i>
                </span>
                <span className={c.reportText}>
                  <b>Report card sent {OREO_CARD.reportAt}</b>
                  {OREO_CARD.report}
                </span>
              </div>
              <div className={c.cards}>
                <span>
                  Report cards today <b>{BOARDING_TODAY.reportCards.sent} of {BOARDING_TODAY.reportCards.of}</b> sent
                </span>
                <span className={c.cardsBar}>
                  <i style={{ width: `${(100 * BOARDING_TODAY.reportCards.sent) / BOARDING_TODAY.reportCards.of}%` }} />
                </span>
              </div>
              <div className={c.checkout}>
                <span>
                  Deposit {inr(OREO_STAY.deposit)} held · <b>{inr(OREO_STAY.due)}</b> due at pickup
                </span>
                <Btn kind="dark" icon={Check}>
                  Check out
                </Btn>
              </div>
            </>
          ) : (
            <div className={c.stayOther}>
              <p>{unit.note ?? (pet ? "Staying. Meals and medicines run from the feeding plan; today's report card goes out by 6:00 pm." : "This kennel is free tonight.")}</p>
              {pet && (
                <Btn kind="soft" icon={Camera}>
                  Send report card
                </Btn>
              )}
            </div>
          )}
        </Card>
      </Page>
    </>
  );
}

