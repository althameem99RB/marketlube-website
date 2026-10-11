/**
 * DentalScreensPrint: Odanta's ten sample screens drawn still, two to an A4
 * sheet (five sheets), then the extra sheets (plan §4.5): the printed bill
 * and the prescription, then the lab orders and the September report. For
 * the proposal's print layout and its PDF (at most 24 pages: `extras` drops
 * extra sheets from the end if the count passes it).
 *
 * Server component, no JavaScript. Hidden on screen by default and shown in
 * print (pass `onScreen` to show it on screen too, for a print preview page).
 * Each A4 sheet is one <section> that starts a new page, headed "Sample data"
 * (white paper, flat frames: a hairline, no shadow). Two desktop screens
 * stack; a desktop screen and the phone stack, with the phone's caption
 * beside it. Every caption starts "Sample screen with made-up data". A sheet
 * needs about 186 x 270 mm, which the proposal's print CSS fits on an A4 page
 * (its 16 mm and 14 mm margins and 0.9 zoom).
 */
import type { ReactNode } from "react";
import { ATHIRA_BILL, ATHIRA_RX, CLINIC, LAB_CASES, PRODUCT, SEPTEMBER, SEPT_REPORT, TODAY, sum } from "./data";
import { DesktopFrame, PhoneFrame } from "./frames";
import { inr, indian } from "./format";
import { OdantaRoot, SampleBadge, StatusChip, Legend, cx } from "./kit";
import { StackBar } from "./charts";
import { BillSheet } from "./office-a";
import { MedicineCard } from "./phone";
import { DEFAULT_SCREENS, SCREEN_DEFS, isScreenId, renderScreen, screenLabel, type ScreenId, type ScreenMeta } from "./registry";
import pr from "./print.module.css";

type Item = ScreenMeta & { id: ScreenId };

function Caption({ item, beside }: { item: Item; beside?: boolean }) {
  return (
    <figcaption className={cx(pr.cap, beside && pr.capBeside)}>
      <span className={pr.sample}>Sample screen with made-up data</span>
      <span className={pr.title}>
        {item.title}
        {item.addOn && <span className={pr.addOn}>Add-on</span>}
        <span className={pr.role}>{item.role}</span>
      </span>
      <span className={pr.text}>{item.caption}</span>
      {item.proof && <span className={pr.proof}>{item.proof}</span>}
    </figcaption>
  );
}

function Desk({ item }: { item: Item }) {
  const def = SCREEN_DEFS[item.id];
  return (
    <figure className={pr.desk}>
      <DesktopFrame title={def.bar} route={def.route} flat>
        {renderScreen(item.id, { uid: `odp-${item.id}`, role: item.role, label: screenLabel(item.title), still: true })}
      </DesktopFrame>
      <Caption item={item} />
    </figure>
  );
}

function Phone({ item, beside }: { item: Item; beside?: boolean }) {
  return (
    <figure className={beside ? pr.phoneBeside : pr.phone}>
      <div className={pr.phoneBox}>
        <PhoneFrame flat>{renderScreen(item.id, { uid: `odp-${item.id}`, role: item.role, label: screenLabel(item.title), still: true })}</PhoneFrame>
      </div>
      <Caption item={item} beside={beside} />
    </figure>
  );
}

function SheetHead({ children }: { children: ReactNode }) {
  return (
    <div className={pr.head}>
      <span className={pr.headText}>{children}</span>
      <span className={pr.badge}>
        <i aria-hidden />
        Sample data
      </span>
    </div>
  );
}

/** An extra sheet's caption (each says what the paper is; the sheet's head says "Sample data") */
function ExtraCaption({ title, children, beside }: { title: string; children: ReactNode; beside?: boolean }) {
  return (
    <figcaption className={cx(pr.cap, beside && pr.capBeside)}>
      <span className={pr.sample}>Sample with made-up data</span>
      <span className={pr.title}>{title}</span>
      <span className={pr.text}>{children}</span>
    </figcaption>
  );
}

/* ———————————————— The extra sheets ———————————————— */

/**
 * The printed bill: BillSheet's paper alone (600 design pixels wide), drawn in flow on a 632-pixel board (a
 * 16-pixel margin) with its own "Sample data" badge, as the lab orders' board is drawn. It used to be a cropped
 * window onto the 1280 x 760 canvas: that canvas, placed absolutely, began above the window and above the page's
 * top edge, and Chrome painted the slice as a pale band over the sheet's head, hiding "Sample data" in the PDF
 * (review round 1). Nothing here is positioned, so nothing can leave the page.
 */
function BillAndPrescription() {
  return (
    <section className={pr.sheet}>
      <SheetHead>{PRODUCT} · the printed bill and prescription</SheetHead>
      <figure className={pr.extraBill}>
        <div className={pr.billBox}>
          <OdantaRoot board still label={`Sample: Odanta printed bill ${ATHIRA_BILL.number} (sample data)`}>
            <div className={pr.billBoard}>
              <div className={pr.billBadge}>
                <SampleBadge />
              </div>
              <BillSheet uid="odp-bill" mode="paper" />
            </div>
          </OdantaRoot>
        </div>
        <ExtraCaption title="The printed bill">
          Athira Varghese&apos;s bill: the root canal and the crown, the advance taken at the start, today&apos;s part payment by card, and the balance due at the crown fit.
        </ExtraCaption>
      </figure>
      <figure className={pr.extraBeside}>
        <div className={pr.rxBox}>
          <OdantaRoot canvas="phone" board still label={`Sample: Odanta printed prescription ${ATHIRA_RX.number} (sample data)`}>
            <div className={pr.rxPad}>
              <MedicineCard uid="odp-rx" variant="sheet" />
            </div>
          </OdantaRoot>
        </div>
        <ExtraCaption title="The printed prescription" beside>
          {`${ATHIRA_RX.number} on the clinic's letterhead: medicines by generic name with the dose and the days, the dentist's advice, and the allergy on record. The patient app shows the same prescription.`}
        </ExtraCaption>
      </figure>
    </section>
  );
}

/** A hyphenated word ("try-in") never breaks at its hyphen: each one is kept on one line */
const keepWords = (text: string): ReactNode[] =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    /-/.test(part) ? (
      <span key={i} className={pr.nowrap}>
        {part}
      </span>
    ) : (
      part
    ),
  );

/** Lab orders: the five cases out at the labs (data.ts), drawn with the kit */
function LabOrders() {
  const late = LAB_CASES.filter((c) => c.tone === "critical");
  return (
    <div className={pr.docBox}>
      <OdantaRoot board still label="Sample: Odanta lab orders (sample data)">
        <div className={pr.doc}>
          <div className={pr.docHead}>
            <div>
              <p className={pr.docKicker}>{CLINIC.letterhead}</p>
              <p className={pr.docTitle}>Lab orders</p>
              <p className={pr.docSub}>
                {LAB_CASES.length} cases at the labs · {TODAY.long}
              </p>
            </div>
            <SampleBadge />
          </div>
          <table className={pr.table}>
            <thead>
              <tr>
                <th scope="col">Patient</th>
                <th scope="col">Work</th>
                <th scope="col">Lab</th>
                <th scope="col">Sent</th>
                <th scope="col">Due</th>
                <th scope="col">Status</th>
                <th scope="col" className={pr.num}>
                  Lab charge
                </th>
              </tr>
            </thead>
            <tbody>
              {LAB_CASES.map((c) => (
                <tr key={`${c.patient} ${c.work}`}>
                  <td className={cx(pr.strong, pr.nowrap)}>{c.patient}</td>
                  <td>
                    {keepWords(c.work)}
                    {c.note && <span className={pr.cellNote}>{c.note}</span>}
                  </td>
                  <td>{c.lab}</td>
                  <td className={pr.nowrap}>{c.sent ?? ""}</td>
                  <td className={pr.nowrap}>{c.due}</td>
                  <td className={pr.nowrap}>
                    <StatusChip tone={c.tone}>
                      {c.status}
                    </StatusChip>
                  </td>
                  {/* a charge prints once the lab has billed it (Athira's crown, today); the others say so, never a blank cell */}
                  <td className={pr.num}>{c.charge ? inr(c.charge) : <span className={pr.muted}>Not billed yet</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {late.length > 0 && (
            <p className={pr.docFoot}>
              Late:{" "}
              {late.map((c) => `${c.patient}, ${c.work.charAt(0).toLowerCase()}${c.work.slice(1)} (${c.lab.split(":")[0]}, due ${c.due}, ${c.status})`).join(" · ")}.
            </p>
          )}
        </div>
      </OdantaRoot>
    </div>
  );
}

const SOURCE_COLORS = ["var(--od-seq-5)", "var(--od-seq-4)", "var(--od-seq-3)", "var(--od-seq-2)", "var(--od-seq-1)"] as const;

/** The September report (data.ts): visits, new patients by source, missed visits, estimates, chair use, recalls and the month's money */
function SeptemberReport() {
  const r = SEPT_REPORT;
  const sources = r.sources.map((x, i) => ({ ...x, color: SOURCE_COLORS[i] }));
  const tiles: { label: string; value: string; sub: string }[] = [
    { label: "Visits", value: indian(r.visits), sub: "1 to 30 September" },
    { label: "New patients", value: indian(sum(r.sources.map((x) => x.value))), sub: "By source, below" },
    { label: "Missed visits", value: indian(r.missed), sub: `${r.missedPct} of visits` },
    { label: "Estimates accepted", value: `${r.accepted} of ${r.estimates}`, sub: r.acceptedPct },
    { label: "Recalls booked", value: `${r.recalls.booked} of ${r.recalls.due}`, sub: `${r.recalls.pct} of those due` },
  ];
  return (
    <div className={pr.docBox}>
      <OdantaRoot board still label="Sample: Odanta September report (sample data)">
        <div className={pr.doc}>
          <div className={pr.docHead}>
            <div>
              <p className={pr.docKicker}>{CLINIC.letterhead}</p>
              <p className={pr.docTitle}>September 2026 report</p>
              <p className={pr.docSub}>Kakkanad · 1 to 30 September 2026</p>
            </div>
            <SampleBadge />
          </div>
          <div className={pr.tiles}>
            {tiles.map((t) => (
              <div key={t.label} className={pr.tile}>
                <p className={pr.tileLabel}>{t.label}</p>
                <p className={pr.tileValue}>{t.value}</p>
                <p className={pr.tileSub}>{t.sub}</p>
              </div>
            ))}
          </div>
          <div className={pr.split}>
            <div className={pr.block}>
              <p className={pr.blockTitle}>New patients by source</p>
              <StackBar segments={sources.map((x) => ({ value: x.value, color: x.color, label: x.label }))} w={440} h={16} label="New patients by source, September" />
              <Legend items={sources.map((x) => ({ label: x.label, color: x.color, value: String(x.value) }))} style={{ marginTop: "calc(var(--odpx) * 14)" }} />
            </div>
            <div className={pr.block}>
              <p className={pr.blockTitle}>Chair use</p>
              <div className={pr.chairs}>
                {r.chairUse.map((u, i) => (
                  <div key={i} className={pr.chair}>
                    <span className={pr.chairName}>Chair {i + 1}</span>
                    <span className={pr.chairBar} aria-hidden>
                      <i style={{ width: `${u}%` }} />
                    </span>
                    <span className={pr.chairPct}>{u}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className={pr.docFoot}>
            Money, September: billed {inr(SEPTEMBER.income)} · expenses {inr(SEPTEMBER.expenses)} · profit {inr(SEPTEMBER.profit)} ({SEPTEMBER.profitPct}). On money collected:
            profit {inr(SEPTEMBER.profitCollected)} ({SEPTEMBER.profitCollectedPct}).
          </p>
        </div>
      </OdantaRoot>
    </div>
  );
}

function LabAndReport() {
  return (
    <section className={pr.sheet}>
      <SheetHead>{PRODUCT} · lab orders and the month&apos;s report</SheetHead>
      <figure className={pr.extraDoc}>
        <LabOrders />
        <ExtraCaption title="Lab orders">Every case out at a lab with its due date, so a late crown or bridge shows before the patient&apos;s visit.</ExtraCaption>
      </figure>
      <figure className={pr.extraDoc}>
        <SeptemberReport />
        <ExtraCaption title="The month's report">Visits, new patients and where they came from, missed visits, estimates accepted, chair use, recalls and the month&apos;s profit.</ExtraCaption>
      </figure>
    </section>
  );
}

/** The extra sheets, in the order they drop (the last first) when the PDF must stay at 24 pages */
const EXTRAS = [BillAndPrescription, LabAndReport] as const;

export function DentalScreensPrint({
  screens = DEFAULT_SCREENS,
  productName = PRODUCT,
  className,
  onScreen = false,
  title,
  extras = EXTRAS.length,
}: {
  screens?: readonly ScreenMeta[];
  productName?: string;
  className?: string;
  onScreen?: boolean;
  /** A heading printed at the top of the first sheet (each sheet starts a new page) */
  title?: string;
  /** How many extra sheets follow the five screen sheets (2: all; lower it if the PDF passes 24 pages) */
  extras?: number;
}) {
  const list = screens.filter((x): x is Item => isScreenId(x.id));
  const pages: Item[][] = [];
  for (let i = 0; i < list.length; i += 2) pages.push(list.slice(i, i + 2));
  const isPhone = (x: Item) => SCREEN_DEFS[x.id].frame === "phone";

  return (
    <div className={[pr.root, className].filter(Boolean).join(" ")} data-on-screen={onScreen || undefined}>
      {pages.map((pair, i) => (
        <section key={pair.map((x) => x.id).join("+")} className={pr.sheet}>
          {i === 0 && title && <p className={pr.heading}>{title}</p>}
          <SheetHead>
            {productName} sample screens · {i + 1} of {pages.length}
          </SheetHead>
          {pair.length === 2 && pair.every(isPhone) ? (
            <div className={pr.phones}>
              {pair.map((x) => (
                <Phone key={x.id} item={x} />
              ))}
            </div>
          ) : (
            pair.map((x) => (isPhone(x) ? <Phone key={x.id} item={x} beside /> : <Desk key={x.id} item={x} />))
          )}
        </section>
      ))}
      {EXTRAS.slice(0, Math.max(0, Math.min(EXTRAS.length, extras))).map((Extra, i) => (
        <Extra key={i} />
      ))}
    </div>
  );
}
