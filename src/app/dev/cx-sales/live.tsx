"use client";

/**
 * The sales screens (Leads, Estimate) with their reducers wired, as the viewer holds them: Leads in the browser
 * frame, the Estimate in the laptop (registry.tsx's frames), each in a ScreenRoot and AppShell. Dev only. It imports
 * only the kit and screens-sales, so another group's file being edited does not break this page.
 */
import { useReducer, type ReactNode } from "react";
import { AppShell, ScreenRoot, TourCursor, navOf, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { DesktopFrame, LaptopFrame } from "@/components/proposals/construction/frames";
import {
  ESTIMATE_DEFAULT,
  EstimatePage,
  LEADS_DEFAULT,
  LeadsPage,
  estimateReduce,
  leadsReduce,
  type EstimateState,
  type LeadsState,
} from "@/components/proposals/construction/screens-sales";

function Frame({ nav, title, children, cue }: { nav: NavKey; title: string; children: ReactNode; cue?: TourCue }) {
  const screen = (
    <ScreenRoot label={`Sample screen: Lintora ${title} (sample data)`}>
      <AppShell active={nav} cue={cue} overlay={cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : undefined}>
        {children}
      </AppShell>
    </ScreenRoot>
  );
  return nav === "leads" ? (
    <DesktopFrame title="Leads" route={navOf("leads").route}>
      {screen}
    </DesktopFrame>
  ) : (
    <LaptopFrame>{screen}</LaptopFrame>
  );
}

export function LiveLeads({ init }: { init?: LeadsState }) {
  const [s, d] = useReducer(leadsReduce, init ?? LEADS_DEFAULT);
  return (
    <div data-live="leads">
      <Frame nav="leads" title="Leads and sales">
        <LeadsPage uid="live-leads" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveEstimate({ init }: { init?: EstimateState }) {
  const [s, d] = useReducer(estimateReduce, init ?? ESTIMATE_DEFAULT);
  return (
    <div data-live="estimate">
      <Frame nav="estimates" title="Estimate and BOQ">
        <EstimatePage uid="live-estimate" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, leads, estimate }: { screen: "leads" | "estimate"; p?: number; cue?: TourCue; leads?: LeadsState; estimate?: EstimateState }) {
  return screen === "leads" ? (
    <Frame nav="leads" title="Leads and sales" cue={cue}>
      <LeadsPage uid="still-leads" p={p} s={leads} cue={cue} />
    </Frame>
  ) : (
    <Frame nav="estimates" title="Estimate and BOQ" cue={cue}>
      <EstimatePage uid="still-estimate" p={p} s={estimate} cue={cue} />
    </Frame>
  );
}
