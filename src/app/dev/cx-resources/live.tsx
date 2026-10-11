"use client";

/**
 * The resource screens (Equipment and fleet, Workforce and payroll) with their reducers wired, as the viewer will
 * hold them. Dev only.
 */
import { useReducer, type ReactNode } from "react";
import { AppShell, ScreenRoot, TourCursor, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { LaptopFrame } from "@/components/proposals/construction/frames";
import {
  EQUIPMENT_DEFAULT,
  EquipmentPage,
  WORKFORCE_DEFAULT,
  WorkforcePage,
  equipmentReduce,
  workforceReduce,
  type EquipmentState,
  type WorkforceState,
} from "@/components/proposals/construction/screens-resources";

function Frame({ nav, title, children, cue }: { nav: NavKey; title: string; children: ReactNode; cue?: TourCue }) {
  return (
    <LaptopFrame>
      <ScreenRoot label={`Sample screen: Lintora ${title} (sample data)`}>
        <AppShell active={nav} cue={cue} overlay={cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : undefined}>
          {children}
        </AppShell>
      </ScreenRoot>
    </LaptopFrame>
  );
}

export function LiveEquipment({ init }: { init?: EquipmentState }) {
  const [s, d] = useReducer(equipmentReduce, init ?? EQUIPMENT_DEFAULT);
  return (
    <div data-live="equipment">
      <Frame nav="equipment" title="Equipment and fleet">
        <EquipmentPage uid="live-equipment" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveWorkforce({ init }: { init?: WorkforceState }) {
  const [s, d] = useReducer(workforceReduce, init ?? WORKFORCE_DEFAULT);
  return (
    <div data-live="workforce">
      <Frame nav="workforce" title="Workforce and payroll">
        <WorkforcePage uid="live-workforce" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, equipment, workforce }: { screen: "equipment" | "workforce"; p?: number; cue?: TourCue; equipment?: EquipmentState; workforce?: WorkforceState }) {
  return screen === "equipment" ? (
    <Frame nav="equipment" title="Equipment and fleet" cue={cue}>
      <EquipmentPage uid="still-equipment" p={p} s={equipment} cue={cue} />
    </Frame>
  ) : (
    <Frame nav="workforce" title="Workforce and payroll" cue={cue}>
      <WorkforcePage uid="still-workforce" p={p} s={workforce} cue={cue} />
    </Frame>
  );
}
