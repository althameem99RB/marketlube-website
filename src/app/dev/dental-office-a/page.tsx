/**
 * Dev page for Odanta's office-a screens (lane F): the clinic dashboard, the
 * calendar and the bills, each in its desktop frame at 1280, 1440, 768 and
 * 390 px; each tour moment (scenes 2, 3, 5 and 8, with the tour's cursor and
 * rings as lane J will draw them); the other states the reducers reach; the
 * printed bill; and the three screens live with their reducers. "Sample data"
 * on every screen. 404 in production (the /dev layout, and this page on
 * Vercel production).
 *
 *   /dev/dental-office-a                 everything
 *   /dev/dental-office-a?w=1280          one width (1280, 1440, 768 or 390) for the defaults, then the rest
 *   /dev/dental-office-a?only=tour       one section: dashboard, calendar, bills, tour, states, print or live
 */
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell, OdantaRoot, TourCursor, type Box, type NavKey, type TourCue } from "@/components/proposals/dental/kit";
import { DesktopFrame } from "@/components/proposals/dental/frames";
import {
  BILLS_BOXES,
  BILLS_DEFAULT,
  BillSheet,
  BillsPage,
  CALENDAR_BOXES,
  CALENDAR_DEFAULT,
  CalendarPage,
  DASHBOARD_BOXES,
  DASHBOARD_DEFAULT,
  DashboardPage,
  billsReduce,
  calendarDragBox,
  calendarReduce,
  dashboardReduce,
} from "@/components/proposals/dental/office-a";
import { Live } from "./live";

export const metadata: Metadata = {
  title: "Odanta screens: office-a",
  robots: { index: false, follow: false },
};

const WIDTHS = [1280, 1440, 768, 390] as const;
const SECTIONS = ["dashboard", "calendar", "bills", "tour", "states", "print", "live"] as const;

const centre = (b: Box) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

function Screen({
  title,
  route,
  nav,
  children,
  cue,
  still,
  cursor,
  width,
}: {
  title: string;
  route: string;
  nav: NavKey;
  children: ReactNode;
  cue?: TourCue;
  still?: boolean;
  cursor?: { x: number; y: number; down?: boolean };
  width: number;
}) {
  return (
    <div style={{ width }}>
      <DesktopFrame title={title} route={route}>
        <OdantaRoot label={`Sample screen: Odanta ${title} (sample data)`} still={still}>
          <AppShell active={nav} cue={cue} overlay={cursor && <TourCursor x={cursor.x} y={cursor.y} down={cursor.down} />}>
            {children}
          </AppShell>
        </OdantaRoot>
      </DesktopFrame>
    </div>
  );
}

const h2: CSSProperties = { fontSize: 22, fontWeight: 600, margin: "56px 0 6px" };
const h3: CSSProperties = { fontSize: 15, fontWeight: 600, margin: "28px 0 10px", color: "#c3d2e7" };
const note: CSSProperties = { color: "#9bacc4", fontSize: 13, maxWidth: 820, margin: "0 0 14px" };

function Widths({ widths, render }: { widths: readonly number[]; render: (w: number) => ReactNode }) {
  return (
    <>
      {widths.map((w) => (
        <div key={w}>
          <h3 style={h3}>Container {w} px</h3>
          <div style={{ overflowX: "auto", paddingBottom: 8 }}>{render(w)}</div>
        </div>
      ))}
    </>
  );
}

export default async function OfficeAPage({ searchParams }: { searchParams: Promise<{ w?: string; only?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { w, only } = await searchParams;
  const one = WIDTHS.find((x) => String(x) === w);
  const widths = one ? [one] : WIDTHS;
  const show = (k: (typeof SECTIONS)[number]) => !only || only === k;

  // states the reducers reach
  const dConfirm = dashboardReduce(DASHBOARD_DEFAULT, { type: "tab", tab: "confirm" });
  const dDone = dashboardReduce(dashboardReduce(DASHBOARD_DEFAULT, { type: "done", id: "kiran" }), { type: "aiCall", id: "bindu" });
  const dCalls = dashboardReduce(DASHBOARD_DEFAULT, { type: "tab", tab: "calls" });
  const cMoved = calendarReduce(CALENDAR_DEFAULT, { type: "moveTo", id: "c1-1500", chair: 1, start: "18:30" });
  const cMenu = calendarReduce(calendarReduce(CALENDAR_DEFAULT, { type: "select", id: "c1-1500" }), { type: "menu", id: "c1-1500" });
  const cDragClash = calendarReduce(calendarReduce(CALENDAR_DEFAULT, { type: "dragStart", id: "c1-1500", grab: 10 }), { type: "dragMove", chair: 1, start: "18:00" });
  const cDrawer = calendarReduce(CALENDAR_DEFAULT, { type: "openDrawer", chair: 3, start: "15:30" });
  const cDrawerNew = calendarReduce(cDrawer, { type: "newPatient", on: true });
  const cWeek = calendarReduce(CALENDAR_DEFAULT, { type: "view", view: "week" });
  const cMonth = calendarReduce(CALENDAR_DEFAULT, { type: "view", view: "month" });
  const cDentist = calendarReduce(CALENDAR_DEFAULT, { type: "view", view: "dentist" });
  const bSheet = billsReduce(BILLS_DEFAULT, { type: "open", bill: "INV-2026-1043" });
  const bOther = billsReduce(BILLS_DEFAULT, { type: "open", bill: "INV-2026-0954" });
  const bPreview = billsReduce(BILLS_DEFAULT, { type: "preview", open: true });
  const bSent = billsReduce(bPreview, { type: "send" });

  const bindu = centre(DASHBOARD_BOXES["row-bindu-action"]);
  const rec = centre(BILLS_BOXES.recordBtn);
  const dragAt = (t: number) => centre(calendarDragBox(t));

  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 40px) 16px 96px" }}>
      <div style={{ maxWidth: 1480, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Odanta screens: office-a</h1>
        <p style={{ ...note, marginTop: 8 }}>
          Screens 1, 3 and 7 (lane F) on the kit and the sample clinic: the clinic dashboard, the calendar and the bills. Every screen says Sample data. The tour moments carry
          the cursor and rings as lane J will draw them. Dev only.
        </p>

        {show("dashboard") && (
          <section>
            <h2 style={h2}>Clinic dashboard · /today · Owner</h2>
            <Widths
              widths={widths}
              render={(x) => (
                <Screen title="Clinic dashboard" route="/today" nav="today" width={x}>
                  <DashboardPage uid={`d${x}`} />
                </Screen>
              )}
            />
          </section>
        )}

        {show("calendar") && (
          <section>
            <h2 style={h2}>Calendar · /calendar · Front desk</h2>
            <Widths
              widths={widths}
              render={(x) => (
                <Screen title="Calendar" route="/calendar" nav="calendar" width={x}>
                  <CalendarPage uid={`c${x}`} />
                </Screen>
              )}
            />
          </section>
        )}

        {show("bills") && (
          <section>
            <h2 style={h2}>Bills and money owed · /bills · Accounts and stock</h2>
            <Widths
              widths={widths}
              render={(x) => (
                <Screen title="Bills and money owed" route="/bills" nav="bills" width={x}>
                  <BillsPage uid={`b${x}`} />
                </Screen>
              )}
            />
          </section>
        )}

        {show("tour") && (
          <section>
            <h2 style={h2}>Tour moments (1280)</h2>
            <p style={note}>Scene 2: the counts run (count 0.35). Scene 3: the Confirm tab ringed, then the tap on Let AI call now (tap 0.5 pressed, tap 1 AI calling…).</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280} still cue={{ k: { count: 0.35 } }}>
                <DashboardPage uid="t-d1" p={1} cue={{ k: { count: 0.35 } }} />
              </Screen>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280} still cue={{ ring: ["tab-confirm"] }}>
                <DashboardPage uid="t-d2" cue={{ k: { count: 1 }, ring: ["tab-confirm"] }} />
              </Screen>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280} still cursor={{ ...bindu, down: true }}>
                <DashboardPage uid="t-d3" cue={{ k: { count: 1, tap: 0.5 }, ring: ["row-bindu-action"] }} />
              </Screen>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280} still cursor={bindu}>
                <DashboardPage uid="t-d4" cue={{ k: { count: 1, tap: 1 } }} />
              </Screen>
            </div>
            <p style={{ ...note, marginTop: 24 }}>Scene 5: Haris&apos;s block drops in (drop 0.5, then 1 with Chair 3 ringed); Aysha&apos;s block lifts (drag 0.3), holds on the busy 6:00 (drag 0.6), lands at 6:30 pm with the toast (drag 1).</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280} still>
                <CalendarPage uid="t-c1" cue={{ k: { drop: 0.5 } }} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280} still>
                <CalendarPage uid="t-c2" cue={{ k: { drop: 1 }, ring: ["chair3", "haris"] }} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280} still cursor={{ ...dragAt(0.3), down: true }}>
                <CalendarPage uid="t-c3" cue={{ k: { drop: 1, drag: 0.3 } }} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280} still cursor={{ ...dragAt(0.6), down: true }}>
                <CalendarPage uid="t-c4" cue={{ k: { drop: 1, drag: 0.6 } }} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280} still cursor={dragAt(1)}>
                <CalendarPage uid="t-c5" cue={{ k: { drop: 1, drag: 1 }, ring: ["slot-chair1-1830"] }} />
              </Screen>
            </div>
            <p style={{ ...note, marginTop: 24 }}>Scene 8: the bill sheet; before the payment (pay 0, the advance ringed), the press (pay 0.35), mid count (pay 0.6), settled (pay 1, the balance ringed).</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280} still>
                <BillsPage uid="t-b1" s={bSheet} cue={{ k: { pay: 0 }, ring: ["advance"] }} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280} still cursor={{ ...rec, down: true }}>
                <BillsPage uid="t-b2" s={bSheet} cue={{ k: { pay: 0.35 }, ring: ["recordPayment"] }} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280} still>
                <BillsPage uid="t-b3" s={bSheet} cue={{ k: { pay: 0.6 } }} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280} still>
                <BillsPage uid="t-b4" s={bSheet} cue={{ k: { pay: 1 }, ring: ["balance"] }} />
              </Screen>
            </div>
          </section>
        )}

        {show("tour") && (
          <section>
            <h2 style={h2}>First view (p 0.45): cards rise, counters count, charts draw</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280} still>
                <DashboardPage uid="i-d" p={0.45} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280} still>
                <BillsPage uid="i-b" p={0.45} />
              </Screen>
            </div>
          </section>
        )}

        {show("states") && (
          <section>
            <h2 style={h2}>States the reducers reach (1280)</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <h3 style={h3}>Dashboard: the Confirm tab</h3>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280}>
                <DashboardPage uid="s-d1" s={dConfirm} />
              </Screen>
              <h3 style={h3}>Dashboard: Kiran Davis marked Done (slid to the bottom), Let AI call now pressed on Bindu Ramesh</h3>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280}>
                <DashboardPage uid="s-d2" s={dDone} />
              </Screen>
              <h3 style={h3}>Dashboard: the Calls tab (two done by Odanta Voice)</h3>
              <Screen title="Clinic dashboard" route="/today" nav="today" width={1280}>
                <DashboardPage uid="s-d3" s={dCalls} />
              </Screen>
              <h3 style={h3}>Calendar: Aysha moved to 6:30 pm (the toast)</h3>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c1" s={cMoved} />
              </Screen>
              <h3 style={h3}>Calendar: Aysha selected, M pressed (the list of free times)</h3>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c2" s={cMenu} />
              </Screen>
              <h3 style={h3}>Calendar: a drag held on the busy 6:00 (the clash)</h3>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c3" s={cDragClash} />
              </Screen>
              <h3 style={h3}>Calendar: the booking drawer from Chair 3 at 3:30 pm, then New patient (the duplicate check)</h3>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c4" s={cDrawer} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c5" s={cDrawerNew} />
              </Screen>
              <h3 style={h3}>Calendar: Week, Month and By dentist</h3>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c6" s={cWeek} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c7" s={cMonth} />
              </Screen>
              <Screen title="Calendar" route="/calendar" nav="calendar" width={1280}>
                <CalendarPage uid="s-c8" s={cDentist} />
              </Screen>
              <h3 style={h3}>Bills: Athira&apos;s sheet, another bill&apos;s sheet, the reminder preview and sent</h3>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280}>
                <BillsPage uid="s-b1" s={bSheet} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280}>
                <BillsPage uid="s-b2" s={bOther} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280}>
                <BillsPage uid="s-b3" s={bPreview} />
              </Screen>
              <Screen title="Bills and money owed" route="/bills" nav="bills" width={1280}>
                <BillsPage uid="s-b4" s={bSent} />
              </Screen>
            </div>
          </section>
        )}

        {show("print") && (
          <section>
            <h2 style={h2}>The printed bill (BillSheet mode print, for lane J&apos;s PDF sheet)</h2>
            <div style={{ width: 1280 }}>
              <DesktopFrame title="Bill INV-2026-1043" route="/bills/INV-2026-1043" flat>
                <OdantaRoot label="Sample screen: Odanta printed bill (sample data)" still>
                  <BillSheet uid="pr" mode="print" />
                </OdantaRoot>
              </DesktopFrame>
            </div>
          </section>
        )}

        {show("live") && (
          <section>
            <h2 style={h2}>Live, with the reducers (1280)</h2>
            <p style={note}>
              Tabs, Done and Let AI call now; drag a visit still to come, or select one and press M; click an empty slot for the booking drawer; Week and Month; a bill row opens its
              sheet; Send reminders shows what will go.
            </p>
            <div style={{ overflowX: "auto" }}>
              <Live />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
