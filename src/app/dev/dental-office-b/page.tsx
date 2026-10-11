/**
 * Dev page for lane H's screens (src/components/proposals/dental/office-b.tsx):
 * screen 6 patient and tooth chart, screen 8 accounts, screen 9 stock, each in
 * its DesktopFrame at 1280, 1440, 768 and 390 px, every tour moment of plan
 * §8.4 scenes 6, 7, 9 and 10, the interaction states of §4.4, and a live copy
 * of each screen with its reducer. Dev only: the /dev layout is a 404 in
 * production, and so is this page on Vercel production.
 *
 *   /dev/dental-office-b                         everything
 *   /dev/dental-office-b?only=patient            one screen (patient, accounts or stock)
 *   /dev/dental-office-b?set=widths&w=1280       one section (widths, tour, states, live) and one width
 */
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell, OdantaRoot, TourCursor, type Box, type NavKey, type TourCue } from "@/components/proposals/dental/kit";
import { DesktopFrame } from "@/components/proposals/dental/frames";
import {
  ACCOUNTS_BOXES,
  ACCOUNTS_DEFAULT,
  AccountsPage,
  PATIENT_BOXES,
  PATIENT_DEFAULT,
  PatientPage,
  STOCK_BOXES,
  STOCK_DEFAULT,
  StockPage,
  type AccountsState,
  type PatientState,
  type StockState,
} from "@/components/proposals/dental/office-b";
import { LiveAccounts, LivePatient, LiveStock } from "./live";

export const metadata: Metadata = {
  title: "Odanta office screens B",
  robots: { index: false, follow: false },
};

const WIDTHS = [1280, 1440, 768, 390] as const;
type Which = "patient" | "accounts" | "stock";

const META: Record<Which, { title: string; route: string; nav: NavKey; label: string }> = {
  patient: { title: "Patient and tooth chart", route: "/patients/KKD-2318", nav: "patients", label: "patient and tooth chart" },
  accounts: { title: "Accounts", route: "/accounts", nav: "accounts", label: "accounts" },
  stock: { title: "Stock", route: "/stock", nav: "stock", label: "stock" },
};

const BOXES: Record<Which, Record<string, Box>> = { patient: PATIENT_BOXES, accounts: ACCOUNTS_BOXES, stock: STOCK_BOXES };

type Shot = { which: Which; note: string; p?: number; cue?: TourCue; patient?: Partial<PatientState>; accounts?: Partial<AccountsState>; stock?: Partial<StockState>; boxes?: boolean };

function Screen({ shot, uid }: { shot: Shot; uid: string }) {
  const { which, p, cue } = shot;
  if (which === "patient") return <PatientPage uid={uid} p={p} cue={cue} s={shot.patient ? { ...PATIENT_DEFAULT, ...shot.patient } : undefined} />;
  if (which === "accounts") return <AccountsPage uid={uid} p={p} cue={cue} s={shot.accounts ? { ...ACCOUNTS_DEFAULT, ...shot.accounts } : undefined} />;
  return <StockPage uid={uid} p={p} cue={cue} s={shot.stock ? { ...STOCK_DEFAULT, ...shot.stock } : undefined} />;
}

/** The boxes drawn over the canvas (dashed, with their names), to check them by eye */
function BoxLayer({ boxes }: { boxes: Record<string, Box> }) {
  return (
    <>
      {Object.entries(boxes).map(([name, b]) => (
        <span
          key={name}
          style={{
            position: "absolute",
            zIndex: 70,
            left: `calc(var(--odpx) * ${b.x})`,
            top: `calc(var(--odpx) * ${b.y})`,
            width: `calc(var(--odpx) * ${b.w})`,
            height: `calc(var(--odpx) * ${b.h})`,
            outline: "calc(var(--odpx) * 1.5) dashed #CC3430",
            pointerEvents: "none",
          }}
        >
          <span style={{ position: "absolute", left: 0, top: "calc(var(--odpx) * -14)", fontSize: "calc(var(--odpx) * 10)", fontWeight: 700, color: "#CC3430", background: "#FFFFFF", padding: "0 calc(var(--odpx) * 3)" }}>{name}</span>
        </span>
      ))}
    </>
  );
}

function Desk({ shot, w, uid }: { shot: Shot; w: number; uid: string }) {
  const m = META[shot.which];
  const cursor = shot.cue?.cursor;
  return (
    <figure style={{ width: w, margin: 0 }} data-shot={`${shot.which}:${shot.note}`}>
      <DesktopFrame title={m.title} route={m.route}>
        <OdantaRoot label={`Sample screen: Odanta ${m.label} (sample data)`} still={shot.cue !== undefined}>
          <AppShell
            active={m.nav}
            overlay={
              <>
                {cursor && <TourCursor x={cursor.x} y={cursor.y} down={cursor.down} />}
                {shot.boxes && <BoxLayer boxes={BOXES[shot.which]} />}
              </>
            }
          >
            <Screen shot={shot} uid={uid} />
          </AppShell>
        </OdantaRoot>
      </DesktopFrame>
      <figcaption style={{ marginTop: 8, fontSize: 13, color: "#c3d2e7" }}>{shot.note}</figcaption>
    </figure>
  );
}

const TOUR: readonly Shot[] = [
  { which: "patient", note: "Scene 6, 26.6 s: the Overview lands (p 0.4)", p: 0.4, cue: { k: { family: 0, visits: 0 } } },
  { which: "patient", note: "Scene 6, 26.8 s: 'Alerts', zoom on profile, the allergy rings", cue: { ring: ["allergy"], k: { family: 0.2, visits: 0 } } },
  { which: "patient", note: "Scene 6, 27.2 s: 'family' rings, the members land", cue: { ring: ["family"], k: { family: 1, visits: 0 } } },
  { which: "patient", note: "Scene 6, 27.9 s: 'history', zoom on visits, the rows land", cue: { k: { family: 1, visits: 0.6 } } },
  { which: "patient", note: "Scene 7, 30.4 s: the Chart tab, no tooth yet, the cursor comes", cue: { k: { tab: 1, tooth: 0.2, plan: 0 }, cursor: { x: 780, y: 470 } } },
  { which: "patient", note: "Scene 7, 31.0 s: 'teeth', 36 tapped, its panel opens", cue: { k: { tab: 1, tooth: 0.7, plan: 0 }, ring: ["tooth-36"], cursor: { x: 769, y: 405, down: true } } },
  { which: "patient", note: "Scene 7, 32.0 s: 'treatment', the steps tick", cue: { k: { tab: 1, tooth: 1, plan: 0.55 } } },
  { which: "patient", note: "Scene 7, 33.0 s: 'estimate', the toast", cue: { k: { tab: 1, tooth: 1, plan: 1, sent: 1 }, ring: ["send-estimate"], cursor: { x: 1176, y: 559, down: true } } },
  { which: "accounts", note: "Scene 9, 37.9 s: the cut, nothing drawn yet", cue: { k: { draw: 0 } } },
  { which: "accounts", note: "Scene 9, 38.1 s: 'Expenses', the donut and the age bar draw", cue: { k: { draw: 0.5 }, ring: ["expenses"] } },
  { which: "accounts", note: "Scene 9, 39.5 s: 'profit', counted up", cue: { k: { draw: 1 }, ring: ["profit"] } },
  { which: "stock", note: "Scene 10, 41.6 s: 'Medicine', the table, LA2409 not yet amber", cue: { k: { amber: 0, order: 0 }, ring: ["row-composite-a2"] } },
  { which: "stock", note: "Scene 10, 42.6 s: 'expiry', LA2409 turns amber, the order peeks in", cue: { k: { amber: 1, order: 0.45 }, ring: ["batch-la2409"] } },
  { which: "stock", note: "Scene 10, 44.5 s: settled", cue: { k: { amber: 1, order: 1 }, ring: ["draftOrder"] } },
];

const STATES: readonly Shot[] = [
  { which: "patient", note: "Default with the boxes drawn", boxes: true },
  { which: "patient", note: "Chart tab (s.tab = chart) with the boxes drawn", patient: { tab: "chart" }, boxes: true },
  { which: "patient", note: "Chart: Universal numbers, tooth 46 chosen", patient: { tab: "chart", numbering: "universal", tooth: 46 } },
  { which: "patient", note: "Chart: a tooth with no findings (21)", patient: { tab: "chart", tooth: 21 } },
  { which: "patient", note: "Chart: Gums", patient: { tab: "chart", chartView: "gums" } },
  { which: "patient", note: "Chart: Notes", patient: { tab: "chart", chartView: "notes" } },
  { which: "patient", note: "Chart: Images", patient: { tab: "chart", chartView: "images" } },
  { which: "patient", note: "Chart: estimate sent (toast)", patient: { tab: "chart", toast: true } },
  { which: "patient", note: "Tab: Plan", patient: { tab: "plan" } },
  { which: "patient", note: "Tab: Visits", patient: { tab: "visits" } },
  { which: "patient", note: "Tab: Prescriptions", patient: { tab: "prescriptions" } },
  { which: "patient", note: "Tab: Bills", patient: { tab: "bills" } },
  { which: "patient", note: "Tab: Documents", patient: { tab: "documents" } },
  { which: "patient", note: "Tab: Messages", patient: { tab: "messages" } },
  { which: "patient", note: "Shihab Ali (diabetes)", patient: { patient: "shihab", tooth: 46 } },
  { which: "patient", note: "Shihab Ali, chart", patient: { patient: "shihab", tab: "chart", tooth: 46 } },
  { which: "patient", note: "Ivana Tobin, 7 (records managed by Athira)", patient: { patient: "ivana", dentition: "mixed", tooth: 36 } },
  { which: "patient", note: "Ivana Tobin, mixed chart, sealants 36 and 46", patient: { patient: "ivana", tab: "chart", dentition: "mixed", tooth: 36 } },
  { which: "patient", note: "Johny Kurian (on a blood thinner)", patient: { patient: "johny", tooth: null } },
  { which: "patient", note: "Johny Kurian, chart (no natural teeth)", patient: { patient: "johny", tab: "chart", tooth: null } },
  { which: "accounts", note: "Default with the boxes drawn", boxes: true },
  { which: "accounts", note: "Collected view", accounts: { view: "collected" } },
  { which: "accounts", note: "Tab: Expenses", accounts: { tab: "expenses" } },
  { which: "accounts", note: "Tab: Profit and loss", accounts: { tab: "pnl" } },
  { which: "accounts", note: "Tab: Dentists' share", accounts: { tab: "share" } },
  { which: "accounts", note: "Tab: Cash and bank", accounts: { tab: "cash" } },
  { which: "accounts", note: "Tab: Export", accounts: { tab: "export" } },
  { which: "stock", note: "Default with the boxes drawn", boxes: true },
  { which: "stock", note: "Composite A2 taken off the draft order", stock: { inOrder: ["rotary-files"] } },
];

const grid: CSSProperties = { display: "flex", flexDirection: "column", gap: 40 };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: 56 }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>{title}</h2>
      <div style={{ overflowX: "auto", paddingBottom: 8 }}>
        <div style={grid}>{children}</div>
      </div>
    </section>
  );
}

export default async function DentalOfficeBPage({ searchParams }: { searchParams: Promise<{ only?: string; set?: string; w?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, set, w } = await searchParams;
  const which = (["patient", "accounts", "stock"] as const).filter((x) => !only || x === only);
  const widths = WIDTHS.filter((x) => !w || String(x) === w);
  const show = (name: string) => !set || set === name;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 40px) 16px 96px" }}>
      <div style={{ maxWidth: 1480, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Odanta office screens, group B</h1>
        <p style={{ marginTop: 8, color: "#c3d2e7", maxWidth: 760 }}>
          Patient and tooth chart, accounts and stock on sample data: each in its frame at {WIDTHS.join(", ")} px, the tour moments, the interaction states and a live copy. Dev only.
        </p>
        {show("widths") &&
          widths.map((x) => (
            <Section key={x} title={`Frame ${x} px`}>
              {which.map((wh) => (
                <Desk key={wh} shot={{ which: wh, note: `${META[wh].title}, default` }} w={x} uid={`w${x}-${wh}`} />
              ))}
            </Section>
          ))}
        {show("tour") && (
          <Section title="Tour moments (1280 px; cue.k, rings and the cursor)">
            {TOUR.filter((t) => which.includes(t.which)).map((t, i) => (
              <Desk key={i} shot={t} w={1280} uid={`t${i}`} />
            ))}
          </Section>
        )}
        {show("states") && (
          <Section title="Interaction states (1280 px)">
            {STATES.filter((t) => which.includes(t.which)).map((t, i) => (
              <Desk key={i} shot={t} w={1280} uid={`s${i}`} />
            ))}
          </Section>
        )}
        {show("live") && (
          <Section title="Live (click through the interactions)">
            {which.includes("patient") && <LivePatient w={1280} />}
            {which.includes("accounts") && <LiveAccounts w={1280} />}
            {which.includes("stock") && <LiveStock w={1280} />}
          </Section>
        )}
      </div>
    </div>
  );
}
