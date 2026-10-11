"use client";

/**
 * Dev page for Odanta's screen 10, the patient app (src/components/proposals/
 * dental/phone.tsx): a live phone that holds its state the way lane J's
 * viewer will (useReducer with patientAppReduce), every tab and state, the
 * tour's moments (cue.k.tab, cue.k.tap, rings, the cursor), three phone
 * sizes, and MedicineCard on its own (the phone card and the printed sheet).
 * 404 in production (the /dev layout). Sample data throughout.
 */
import { useReducer, type CSSProperties, type ReactNode } from "react";
import { OdantaRoot, px, type TourCue } from "@/components/proposals/dental/kit";
import { PhoneFrame } from "@/components/proposals/dental/frames";
import {
  MedicineCard,
  PATIENT_APP_BOXES,
  PATIENT_APP_DEFAULT,
  PatientAppScreen,
  patientAppReduce,
  type PatientAppState,
} from "@/components/proposals/dental/phone";

const LABEL = "Sample screen: Odanta Patient app (sample data)";

function Phone({ width = 414, s, cue, p, uid, note }: { width?: number; s?: PatientAppState; cue?: TourCue; p?: number; uid: string; note: string }) {
  return (
    <figure style={{ width: "100%", maxWidth: width, margin: 0 }} data-board={uid}>
      <PhoneFrame>
        <OdantaRoot canvas="phone" label={LABEL}>
          <PatientAppScreen uid={uid} s={s} cue={cue} p={p} />
        </OdantaRoot>
      </PhoneFrame>
      <figcaption style={{ marginTop: 10, fontSize: 13, color: "#c3d2e7", lineHeight: 1.4 }}>{note}</figcaption>
    </figure>
  );
}

function Row({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: 56 }}>
      <h2 style={{ fontSize: 20, fontWeight: 600 }}>{title}</h2>
      {sub && <p style={{ marginTop: 6, color: "#c3d2e7", maxWidth: 820, fontSize: 14 }}>{sub}</p>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 32, marginTop: 18, alignItems: "flex-start" }}>{children}</div>
    </section>
  );
}

const st = (patch: Partial<PatientAppState>): PatientAppState => ({ ...PATIENT_APP_DEFAULT, ...patch });
const book = (patch: Partial<PatientAppState["book"]>): PatientAppState => st({ page: "book", book: { ...PATIENT_APP_DEFAULT.book, ...patch } });
const at = (key: string, dx = 0.5, dy = 0.5) => {
  const b = PATIENT_APP_BOXES[key];
  return { x: Math.round(b.x + b.w * dx), y: Math.round(b.y + b.h * dy) };
};

function Live() {
  const [s, dispatch] = useReducer(patientAppReduce, PATIENT_APP_DEFAULT);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>
      <figure style={{ width: "100%", maxWidth: 414, margin: 0 }} data-board="live">
        <PhoneFrame>
          <OdantaRoot canvas="phone" label={LABEL}>
            <PatientAppScreen uid="live" s={s} on={dispatch} />
          </OdantaRoot>
        </PhoneFrame>
      </figure>
      <div style={{ maxWidth: 420, fontSize: 13, color: "#c3d2e7", lineHeight: 1.5 }}>
        <p>Tap the bottom tabs, Confirm, Pay, the quick tiles (Book a visit opens its page), the reason chips, days and times, Save, the switches.</p>
        <pre style={{ marginTop: 12, padding: 12, borderRadius: 12, background: "#151922", color: "#e9eff7", fontSize: 12, whiteSpace: "pre-wrap" }} data-state>
          {JSON.stringify(s, null, 1)}
        </pre>
        <button type="button" onClick={() => dispatch({ type: "tab", tab: "home" })} style={{ marginTop: 12, padding: "8px 14px", borderRadius: 999, background: "#fff", color: "#2a2a2a", fontWeight: 600 }}>
          Home
        </button>
      </div>
    </div>
  );
}

export default function DentalPhonePage() {
  const ringNext: TourCue = { k: { tab: 0 }, ring: ["nextVisit"] };
  const tapDown: TourCue = { k: { tab: 0, tap: 0.3 }, cursor: { ...at("confirm", 0.55, 0.6), down: true } };
  const tapDone: TourCue = { k: { tab: 0, tap: 1 }, cursor: at("confirm", 0.55, 0.6) };
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 40px) 16px 96px" }}>
      <div style={{ maxWidth: 1480, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Odanta patient app (screen 10)</h1>
        <p style={{ marginTop: 8, color: "#c3d2e7", maxWidth: 820 }}>
          The phone at 390 x 844 design pixels inside its frame (frames 414 wide here, so one design pixel is one CSS pixel). Sample data. Dev only.
        </p>

        <Row title="Live (the viewer's interactions)" sub="State held with useReducer(patientAppReduce, PATIENT_APP_DEFAULT), as lane J's viewer holds it.">
          <Live />
        </Row>

        <Row title="Tabs" sub="Home is the default (p = 1), exactly as plan §4.3 draws it; then Visits, Bills, Records and Profile.">
          <Phone uid="home" note="Home (default)" />
          <Phone uid="visits" s={st({ tab: "visits" })} note="Visits" />
          <Phone uid="bills" s={st({ tab: "bills" })} note="Bills" />
          <Phone uid="records" s={st({ tab: "records" })} note="Records: the medicine card and documents" />
          <Phone uid="profile" s={st({ tab: "profile" })} note="Profile" />
        </Row>

        <Row title="States">
          <Phone uid="confirmed" s={st({ confirmed: true })} note="Home, Confirm pressed: Confirmed with a check" />
          <Phone uid="pay" s={st({ pay: true })} note="Pay: the clinic's UPI QR (a drawing)" />
          <Phone uid="book" s={book({})} note="Book a visit (from Home's tile)" />
          <Phone uid="urgent" s={book({ reason: "urgent" })} note="Book a visit: Pain or a broken tooth says Call the clinic now" />
          <Phone uid="requested" s={book({ requested: true })} note="Book a visit: Confirm, then Requested" />
          <Phone uid="visits2" s={st({ tab: "visits", confirmed: true, calendar: true })} note="Visits, after Confirm and Add to my calendar" />
          <Phone uid="records2" s={st({ tab: "records", saved: true })} note="Records, prescription saved" />
          <Phone uid="profile2" s={st({ tab: "profile", reminders: { whatsapp: true, sms: false, email: true, offers: false } })} note="Profile, switches changed" />
        </Row>

        <Row title="Tour moments (scene 13)" sub="cue.k.tab 0 Home, 1 Records, 2 Bills (fractions cross-fade); cue.k.tap presses Confirm; rings and the cursor.">
          <Phone uid="t-rise" p={0.35} cue={{ k: { tab: 0 } }} note="p = 0.35: the cards rising" />
          <Phone uid="t-ring" cue={ringNext} note="tab 0, ring nextVisit" />
          <Phone uid="t-down" cue={tapDown} note="tap 0.3: Confirm held down, cursor down" />
          <Phone uid="t-done" cue={tapDone} note="tap 1: Confirmed" />
          <Phone uid="t-x1" cue={{ k: { tab: 0.5, tap: 1 }, ring: ["ptab-records"], cursor: at("tab-records") }} note="tab 0.5: Home to Records, the tab ringed" />
          <Phone uid="t-rx" cue={{ k: { tab: 1, tap: 1 }, ring: ["prescription"] }} note="tab 1: Records, ring prescription" />
          <Phone uid="t-x2" cue={{ k: { tab: 1.5, tap: 1 }, cursor: at("tab-bills") }} note="tab 1.5: Records to Bills" />
          <Phone uid="t-bill" cue={{ k: { tab: 2, tap: 1 }, ring: ["bill"] }} note="tab 2: Bills, ring bill" />
          <Phone uid="t-pay" cue={{ k: { tab: 2, tap: 1 }, ring: ["pay"], cursor: at("pay", 0.6, 0.55) }} note="tab 2: ring pay, cursor on Pay balance" />
        </Row>

        <Row title="Sizes" sub="The same phone at 300 (the viewer on a 390 px phone), 360 and 520 px frames.">
          <Phone uid="w300" width={300} note="300 px frame" />
          <Phone uid="w360" width={360} s={st({ tab: "records" })} note="360 px frame, Records" />
          <Phone uid="w520" width={520} s={st({ tab: "bills" })} note="520 px frame, Bills" />
        </Row>

        <Row title="MedicineCard on its own" sub="variant phone (the Records card) and variant sheet (lane J's printed prescription), each inside OdantaRoot canvas phone, 390 px wide.">
          <Board>
            <MedicineCard uid="mc-phone" />
          </Board>
          <Board>
            <MedicineCard uid="mc-sheet" variant="sheet" />
          </Board>
        </Row>
      </div>
    </div>
  );
}

function Board({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ width: "100%", maxWidth: 390, containerType: "inline-size", borderRadius: 24, overflow: "hidden", ...style }}>
      <OdantaRoot canvas="phone" board label="Sample: Odanta prescription card (sample data)">
        <div style={{ padding: px(16) }}>{children}</div>
      </OdantaRoot>
    </div>
  );
}
