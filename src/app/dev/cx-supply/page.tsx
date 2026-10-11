"use client";

/**
 * Dev preview of Lintora's supply screens (src/components/proposals/construction/screens-supply.tsx): Procurement
 * and stock and Subcontractors in the laptop frame, live with their reducers, plus still frames (the intro at p 0.45
 * and the tour's rings and moves). 404 in production (the /dev layout).
 *
 *   /dev/cx-supply                       both screens, live
 *   /dev/cx-supply?only=procurement      one screen (procurement or subcontractors)
 *   /dev/cx-supply?still=1               the still frames too
 */
import { useReducer, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AppShell, ScreenRoot, TourCursor, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { LaptopFrame } from "@/components/proposals/construction/frames";
import {
  PROCUREMENT_DEFAULT,
  ProcurementPage,
  SUBCONTRACTORS_DEFAULT,
  SubcontractorsPage,
  procurementReduce,
  subcontractorsReduce,
  type ProcurementState,
  type SubcontractorsState,
} from "@/components/proposals/construction/screens-supply";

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

function LiveProcurement({ init }: { init?: ProcurementState }) {
  const [s, d] = useReducer(procurementReduce, init ?? PROCUREMENT_DEFAULT);
  return (
    <div data-live="procurement">
      <Frame nav="procurement" title="Procurement and stock">
        <ProcurementPage uid="live-procurement" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

function LiveSubcontractors({ init }: { init?: SubcontractorsState }) {
  const [s, d] = useReducer(subcontractorsReduce, init ?? SUBCONTRACTORS_DEFAULT);
  return (
    <div data-live="subcontractors">
      <Frame nav="subcontractors" title="Subcontractors">
        <SubcontractorsPage uid="live-subcontractors" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

function Still({ screen, p, cue, proc, subs, tag }: { screen: "procurement" | "subcontractors"; p?: number; cue?: TourCue; proc?: ProcurementState; subs?: SubcontractorsState; tag: string }) {
  return (
    <div data-still={tag}>
      {screen === "procurement" ? (
        <Frame nav="procurement" title="Procurement and stock" cue={cue}>
          <ProcurementPage uid={`still-${tag}`} p={p} s={proc} cue={cue} />
        </Frame>
      ) : (
        <Frame nav="subcontractors" title="Subcontractors" cue={cue}>
          <SubcontractorsPage uid={`still-${tag}`} p={p} s={subs} cue={cue} />
        </Frame>
      )}
    </div>
  );
}

function Body() {
  const q = useSearchParams();
  const only = q.get("only");
  const still = q.get("still");
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: supply</h1>
        {show("procurement") && (
          <section data-section="procurement">
            <h2 style={h2}>Procurement and stock · Purchase officer · laptop</h2>
            <LiveProcurement />
          </section>
        )}
        {show("subcontractors") && (
          <section data-section="subcontractors">
            <h2 style={h2}>Subcontractors · QS · laptop</h2>
            <LiveSubcontractors />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still tag="proc-intro" screen="procurement" p={0.45} />
            <div style={{ height: 24 }} />
            <Still tag="subs-intro" screen="subcontractors" p={0.45} />
            <h2 style={h2}>Tour</h2>
            <Still tag="proc-ring" screen="procurement" cue={{ ring: ["q-B"], k: { amber: 0 } }} />
            <div style={{ height: 24 }} />
            <Still tag="proc-amber" screen="procurement" cue={{ ring: ["q-C", "chk-cement"], k: { amber: 1 } }} />
            <div style={{ height: 24 }} />
            <Still tag="subs-stack" screen="subcontractors" cue={{ ring: ["deductions"], k: { stack: 0.5 } }} />
            <div style={{ height: 24 }} />
            <Still tag="subs-ring" screen="subcontractors" cue={{ ring: ["net", "approveBtn"], cursor: { x: 1140, y: 716, down: true } }} />
          </section>
        )}
      </div>
    </div>
  );
}

export default function CxSupplyPage() {
  return (
    <Suspense>
      <Body />
    </Suspense>
  );
}
