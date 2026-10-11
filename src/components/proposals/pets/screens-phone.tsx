/**
 * Tailora's pet parent app (screen 12, docs/research/pets-2026-10-11/screens.md §2): Meera N. with Luna (staying in
 * boarding) and Pepper, on the 390 x 844 phone canvas. Tabs: Today (the boarding report card and its photo),
 * the vaccine card, booking, bills and messages; English or Malayalam (APP_LABELS, to be read by a native speaker
 * before any print). Same contract as the other screens.
 */
import { CalendarCheck2, Check, ChevronRight, Download, House, MessageCircle, ReceiptIndianRupee, Scissors, Stethoscope, Syringe, Warehouse } from "lucide-react";
import { APP, APP_LABELS, BUSINESS, LUNA_STAY, PETS, petOf, type PetId } from "./data";
import { inr } from "./format";
import { PetAvatar } from "./pets";
import { SampleQr } from "./qr";
import { Btn, Chip, PhoneShell, SampleBadge, cx, ringFor, rise, type Box, type ScreenProps } from "./kit";
import ph from "./phone.module.css";

export type AppTab = "today" | "card" | "book" | "bills" | "messages";
export type BookKind = "groom" | "stay" | "vet";
export type ParentAppState = { tab: AppTab; lang: "en" | "ml"; pet: PetId; book: BookKind; slot?: string; booked: boolean };
export type ParentAppAction =
  | { type: "tab"; tab: AppTab }
  | { type: "lang"; lang: "en" | "ml" }
  | { type: "pet"; pet: PetId }
  | { type: "book"; kind: BookKind }
  | { type: "slot"; slot: string }
  | { type: "confirm" };
export const PARENT_APP_DEFAULT: ParentAppState = { tab: "today", lang: "en", pet: "luna", book: "groom", booked: false };

export function parentAppReduce(s: ParentAppState, a: ParentAppAction): ParentAppState {
  switch (a.type) {
    case "tab":
      return { ...s, tab: a.tab };
    case "lang":
      return { ...s, lang: a.lang };
    case "pet":
      return { ...s, pet: a.pet };
    case "book":
      return { ...s, book: a.kind, slot: undefined, booked: false };
    case "slot":
      return { ...s, slot: a.slot, booked: false };
    case "confirm":
      return s.slot ? { ...s, booked: true } : s;
  }
}

export const PARENT_APP_BOXES: Record<string, Box> = {
  photo: { x: 16, y: 196, w: 358, h: 300 },
  actions: { x: 16, y: 512, w: 358, h: 120 },
  tabs: { x: 0, y: 770, w: 390, h: 74 },
};

const SLOTS: Record<BookKind, readonly string[]> = {
  groom: ["Sat 7 Nov, 10:30 am", "Sat 7 Nov, 12:00 pm", "Mon 9 Nov, 4:00 pm"],
  stay: ["Fri 20 to Sun 22 Nov", "Fri 27 to Sun 29 Nov"],
  vet: ["Thu 29 Oct, 10:00 am", "Thu 29 Oct, 5:30 pm", "Fri 30 Oct, 11:00 am"],
};
const KIND: Record<BookKind, { en: string; icon: typeof Scissors }> = {
  groom: { en: "Groom", icon: Scissors },
  stay: { en: "Stay", icon: Warehouse },
  vet: { en: "Vet visit", icon: Stethoscope },
};

export function ParentAppScreen({ p = 1, s = PARENT_APP_DEFAULT, on, cue }: ScreenProps<ParentAppState, ParentAppAction>) {
  const L = APP_LABELS[s.lang];
  const ml = s.lang === "ml";
  const luna = PETS.luna;
  const tabs: { id: AppTab; label: string; icon: typeof House }[] = [
    { id: "today", label: L.today, icon: House },
    { id: "card", label: L.card, icon: Syringe },
    { id: "book", label: L.book, icon: CalendarCheck2 },
    { id: "bills", label: L.bills, icon: ReceiptIndianRupee },
    { id: "messages", label: L.messages, icon: MessageCircle },
  ];
  const header = (
    <div className={ph.head}>
      <span className={ph.biz}>{BUSINESS.label}</span>
      <span className={ph.langs} role={on ? "group" : undefined} aria-label={on ? "Language" : undefined}>
        {(["en", "ml"] as const).map((l) =>
          on ? (
            <button key={l} type="button" className={cx(ph.lang, s.lang === l && ph.langOn)} aria-pressed={s.lang === l} onClick={() => on({ type: "lang", lang: l })}>
              {l === "en" ? "EN" : "മല"}
            </button>
          ) : (
            <span key={l} className={cx(ph.lang, s.lang === l && ph.langOn)}>
              {l === "en" ? "EN" : "മല"}
            </span>
          ),
        )}
      </span>
    </div>
  );
  const tabBar = (
    <nav className={ph.tabs} aria-label="App tabs (sample)" style={ringFor(cue, "tabs")}>
      {tabs.map((t) => {
        const I = t.icon;
        const inner = (
          <>
            <I aria-hidden strokeWidth={1.9} />
            <span className={ml ? ph.ml : undefined}>{t.label}</span>
          </>
        );
        return on ? (
          <button key={t.id} type="button" className={cx(ph.tab, s.tab === t.id && ph.tabOn)} aria-current={s.tab === t.id ? "page" : undefined} onClick={() => on({ type: "tab", tab: t.id })}>
            {inner}
          </button>
        ) : (
          <span key={t.id} className={cx(ph.tab, s.tab === t.id && ph.tabOn)}>
            {inner}
          </span>
        );
      })}
    </nav>
  );

  return (
    <PhoneShell header={header} tabs={tabBar}>
      <div className={ph.body}>
        <div className={ph.hello} style={rise(p, 0)}>
          <span className={ml ? ph.ml : undefined}>{L.hello}</span>
          <SampleBadge />
        </div>

        {s.tab === "today" && (
          <>
            <section className={ph.stayCard} style={{ ...rise(p, 0.06), ...ringFor(cue, "photo") }}>
              <div className={ph.stayTop}>
                <span>
                  <b>Luna is staying with us</b>
                  <i>
                    {LUNA_STAY.unit} · home {LUNA_STAY.to}
                  </i>
                </span>
                <Chip tone="boarding">Day 3 of {LUNA_STAY.nights}</Chip>
              </div>
              <div className={ph.photo}>
                <span className={ph.cushion} aria-hidden />
                <PetAvatar pet={luna} size={132} title />
                <span className={ph.photoTag}>Photo · {APP.report.at} · by {APP.report.by}</span>
              </div>
              <p className={cx(ph.reportTitle, ml && ph.ml)}>{L.report}</p>
              <ul className={ph.notes}>
                {APP.report.notes.map((n) => (
                  <li key={n}>
                    <Check aria-hidden strokeWidth={2.4} />
                    {n}
                  </li>
                ))}
              </ul>
            </section>
            <div className={ph.quick} style={{ ...rise(p, 0.12), ...ringFor(cue, "actions") }}>
              {(
                [
                  ["book", "Book a groom", Scissors],
                  ["bills", `Pay ${inr(LUNA_STAY.due)}`, ReceiptIndianRupee],
                ] as const
              ).map(([tab, label, I]) =>
                on ? (
                  <button key={tab} type="button" className={ph.quickBtn} onClick={() => on({ type: "tab", tab })}>
                    <I aria-hidden strokeWidth={2} />
                    {label}
                    <ChevronRight aria-hidden strokeWidth={2} />
                  </button>
                ) : (
                  <span key={tab} className={ph.quickBtn}>
                    <I aria-hidden strokeWidth={2} />
                    {label}
                    <ChevronRight aria-hidden strokeWidth={2} />
                  </span>
                ),
              )}
            </div>
            <section className={ph.coming} style={rise(p, 0.16)}>
              <b>Coming up</b>
              {APP.visits.map((v) => (
                <span key={v.when}>
                  <i>{v.when}</i>
                  {v.what}
                </span>
              ))}
            </section>
            <section className={ph.next} style={rise(p, 0.18)}>
              <PetAvatar pet={PETS.pepper} size={40} />
              <span>
                <b>Pepper: nail trim</b>
                <i>Sat 7 Nov, 10:30 am · with Sinan</i>
              </span>
              <Chip tone="done">Booked</Chip>
            </section>
          </>
        )}

        {s.tab === "card" && (
          <section className={ph.panel}>
            <h3 className={cx(ph.panelTitle, ml && ph.ml)}>{L.card}</h3>
            {APP.pets.map((id) => {
              const pp = petOf(id);
              return (
                <div key={id} className={ph.vaxPet}>
                  <div className={ph.vaxHead}>
                    <PetAvatar pet={pp} size={40} />
                    <span>
                      <b>{pp.name}</b>
                      <i>
                        {pp.breed} · {pp.age}
                      </i>
                    </span>
                  </div>
                  <ul className={ph.vaxList}>
                    {APP.vaccines
                      .filter((v) => v.pet === id)
                      .map((v) => (
                        <li key={v.label}>
                          <span>
                            <b>{v.label}</b>
                            <i>Given {v.given}</i>
                          </span>
                          <Chip tone="neutral">Next {v.due}</Chip>
                        </li>
                      ))}
                  </ul>
                </div>
              );
            })}
            <Btn kind="dark" icon={Download}>
              Download certificates (PDF)
            </Btn>
          </section>
        )}

        {s.tab === "book" && (
          <section className={ph.panel}>
            <h3 className={cx(ph.panelTitle, ml && ph.ml)}>{L.book}</h3>
            <div className={ph.petPick}>
              {APP.pets.map((id) =>
                on ? (
                  <button key={id} type="button" className={cx(ph.pick, s.pet === id && ph.pickOn)} aria-pressed={s.pet === id} onClick={() => on({ type: "pet", pet: id })}>
                    <PetAvatar pet={petOf(id)} size={28} />
                    {petOf(id).name}
                  </button>
                ) : (
                  <span key={id} className={cx(ph.pick, s.pet === id && ph.pickOn)}>
                    <PetAvatar pet={petOf(id)} size={28} />
                    {petOf(id).name}
                  </span>
                ),
              )}
            </div>
            <div className={ph.kinds}>
              {(Object.keys(KIND) as BookKind[]).map((k) => {
                const I = KIND[k].icon;
                return on ? (
                  <button key={k} type="button" className={cx(ph.kind, s.book === k && ph.kindOn)} aria-pressed={s.book === k} onClick={() => on({ type: "book", kind: k })}>
                    <I aria-hidden strokeWidth={2} />
                    {KIND[k].en}
                  </button>
                ) : (
                  <span key={k} className={cx(ph.kind, s.book === k && ph.kindOn)}>
                    <I aria-hidden strokeWidth={2} />
                    {KIND[k].en}
                  </span>
                );
              })}
            </div>
            <p className={ph.free}>Free times for {petOf(s.pet).name}</p>
            <div className={ph.slots}>
              {SLOTS[s.book].map((x) =>
                on ? (
                  <button key={x} type="button" className={cx(ph.slot, s.slot === x && ph.slotOn)} aria-pressed={s.slot === x} onClick={() => on({ type: "slot", slot: x })}>
                    {x}
                  </button>
                ) : (
                  <span key={x} className={cx(ph.slot, s.slot === x && ph.slotOn)}>
                    {x}
                  </span>
                ),
              )}
            </div>
            {s.booked ? (
              <p className={ph.booked}>
                <Check aria-hidden strokeWidth={2.4} />
                Booked: {petOf(s.pet).name}, {KIND[s.book].en.toLowerCase()}, {s.slot}. A WhatsApp is on its way.
              </p>
            ) : (
              <Btn kind="primary" icon={Check} onClick={on && s.slot ? () => on({ type: "confirm" }) : undefined}>
                {s.slot ? `Book ${s.slot}` : "Pick a time"}
              </Btn>
            )}
          </section>
        )}

        {s.tab === "bills" && (
          <section className={ph.panel}>
            <h3 className={cx(ph.panelTitle, ml && ph.ml)}>{L.bills}</h3>
            <div className={ph.bill}>
              <b>Luna&apos;s stay, {LUNA_STAY.unit}</b>
              <span>
                {LUNA_STAY.nights} nights × {inr(LUNA_STAY.rate)} <em>{inr(LUNA_STAY.sub)}</em>
              </span>
              <span>
                GST 18% (sample setting) <em>{inr(LUNA_STAY.gst)}</em>
              </span>
              <span>
                Deposit paid <em>− {inr(LUNA_STAY.deposit)}</em>
              </span>
              <span className={ph.billDue}>
                Due at pickup <em>{inr(LUNA_STAY.due)}</em>
              </span>
            </div>
            <div className={ph.upi}>
              <SampleQr size={96} seed="luna-stay" />
              <span>
                <b className={ml ? ph.ml : undefined}>{L.pay}</b>
                <i>Sample code, not payable</i>
              </span>
            </div>
            <p className={ph.paidLine}>Paid earlier: Pepper&apos;s check-up {inr(650)} on 4 Jun</p>
          </section>
        )}

        {s.tab === "messages" && (
          <section className={ph.panel}>
            <h3 className={cx(ph.panelTitle, ml && ph.ml)}>{L.messages}</h3>
            <ul className={ph.thread}>
              {APP.messages.map((m) => (
                <li key={m.at} className={m.from === "You" ? ph.mine : ph.theirs}>
                  <span>{m.text}</span>
                  <i>{m.at}</i>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </PhoneShell>
  );
}
