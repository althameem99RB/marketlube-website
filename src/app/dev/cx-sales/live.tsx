"use client";

/**
 * The sales screens (Leads, Estimate) with their reducers wired, drawn through the registry's own renderScreen and
 * framed (so the frames match the viewer's). Dev only.
 */
import { useReducer } from "react";
import { framed, renderScreen } from "@/components/proposals/construction/registry";
import type { TourCue } from "@/components/proposals/construction/kit";
import {
  ESTIMATE_DEFAULT,
  LEADS_DEFAULT,
  estimateReduce,
  leadsReduce,
  type EstimateState,
  type LeadsState,
} from "@/components/proposals/construction/screens-sales";

export function LiveLeads({ init }: { init?: LeadsState }) {
  const [s, d] = useReducer(leadsReduce, init ?? LEADS_DEFAULT);
  return (
    <div data-live="leads">
      {framed("leads", renderScreen("leads", { uid: "live-leads", s, on: d }))}
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveEstimate({ init }: { init?: EstimateState }) {
  const [s, d] = useReducer(estimateReduce, init ?? ESTIMATE_DEFAULT);
  return (
    <div data-live="estimate">
      {framed("estimate", renderScreen("estimate", { uid: "live-estimate", s, on: d }))}
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, leads, estimate }: { screen: "leads" | "estimate"; p?: number; cue?: TourCue; leads?: LeadsState; estimate?: EstimateState }) {
  return screen === "leads"
    ? framed("leads", renderScreen("leads", { uid: "still-leads", p, cue, s: leads }))
    : framed("estimate", renderScreen("estimate", { uid: "still-estimate", p, cue, s: estimate }));
}
