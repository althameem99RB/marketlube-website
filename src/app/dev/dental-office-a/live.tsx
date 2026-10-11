"use client";

/**
 * The office-a screens with their reducers wired, as lane J's viewer will
 * hold them: the follow-up tabs, Done and "Let AI call now"; the calendar's
 * drag, the M key's slot list, an empty slot's booking drawer and the Week
 * and Month tabs; a bill row's sheet and "Send reminders". Dev only.
 */
import { useReducer } from "react";
import { AppShell, OdantaRoot, type NavKey } from "@/components/proposals/dental/kit";
import { DesktopFrame } from "@/components/proposals/dental/frames";
import {
  BILLS_DEFAULT,
  BillsPage,
  CALENDAR_DEFAULT,
  CalendarPage,
  DASHBOARD_DEFAULT,
  DashboardPage,
  billsReduce,
  calendarReduce,
  dashboardReduce,
} from "@/components/proposals/dental/office-a";

function Frame({ title, route, nav, children }: { title: string; route: string; nav: NavKey; children: React.ReactNode }) {
  return (
    <DesktopFrame title={title} route={route}>
      <OdantaRoot label={`Sample screen: Odanta ${title} (sample data)`}>
        <AppShell active={nav}>{children}</AppShell>
      </OdantaRoot>
    </DesktopFrame>
  );
}

export function Live({ width = 1280 }: { width?: number }) {
  const [d, dd] = useReducer(dashboardReduce, DASHBOARD_DEFAULT);
  const [c, cd] = useReducer(calendarReduce, CALENDAR_DEFAULT);
  const [b, bd] = useReducer(billsReduce, BILLS_DEFAULT);
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 32 }}>
      <div data-live="dashboard">
        <Frame title="Clinic dashboard" route="/today" nav="today">
          <DashboardPage uid="live-d" s={d} on={dd} />
        </Frame>
        <pre style={{ color: "#9bacc4", fontSize: 12, marginTop: 8 }}>{JSON.stringify(d)}</pre>
      </div>
      <div data-live="calendar">
        <Frame title="Calendar" route="/calendar" nav="calendar">
          <CalendarPage uid="live-c" s={c} on={cd} />
        </Frame>
        <pre style={{ color: "#9bacc4", fontSize: 12, marginTop: 8 }}>{JSON.stringify(c)}</pre>
      </div>
      <div data-live="bills">
        <Frame title="Bills and money owed" route="/bills" nav="bills">
          <BillsPage uid="live-b" s={b} on={bd} />
        </Frame>
        <pre style={{ color: "#9bacc4", fontSize: 12, marginTop: 8 }}>{JSON.stringify(b)}</pre>
      </div>
    </div>
  );
}
