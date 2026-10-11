"use client";

/**
 * The owner screens (Today, Ask Lintora) with their reducers wired, as the viewer holds them. Dev only. Like the
 * viewer, a screen's `go` request is answered after a beat with "settle" (the viewer moves to the screen asked for;
 * here we stay and only clear the "Opening ..." toast).
 */
import { useEffect, useReducer, type ReactNode } from "react";
import { AppShell, ScreenRoot, TourCursor, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { LaptopFrame } from "@/components/proposals/construction/frames";
import { ASK_DEFAULT, AskPage, TODAY_DEFAULT, TodayPage, askReduce, todayReduce, type AskState, type TodayState } from "@/components/proposals/construction/screens-owner";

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

/** How long the "Opening ..." toast shows before the viewer would have moved (the viewer waits 650 ms) */
const SETTLE_MS = 1400;

export function LiveToday({ init }: { init?: TodayState }) {
  const [s, d] = useReducer(todayReduce, init ?? TODAY_DEFAULT);
  useEffect(() => {
    if (!s.go) return;
    const t = window.setTimeout(() => d({ type: "settle" }), SETTLE_MS);
    return () => window.clearTimeout(t);
  }, [s.go]);
  return (
    <div data-live="today">
      <Frame nav="today" title="Today">
        <TodayPage uid="live-today" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveAsk({ init }: { init?: AskState }) {
  const [s, d] = useReducer(askReduce, init ?? ASK_DEFAULT);
  useEffect(() => {
    if (!s.go) return;
    const t = window.setTimeout(() => d({ type: "settle" }), SETTLE_MS);
    return () => window.clearTimeout(t);
  }, [s.go]);
  return (
    <div data-live="ask">
      <Frame nav="ask" title="Ask Lintora">
        <AskPage uid="live-ask" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, today, ask }: { screen: "today" | "ask"; p?: number; cue?: TourCue; today?: TodayState; ask?: AskState }) {
  return screen === "today" ? (
    <Frame nav="today" title="Today" cue={cue}>
      <TodayPage uid="still-today" p={p} s={today} cue={cue} />
    </Frame>
  ) : (
    <Frame nav="ask" title="Ask Lintora" cue={cue}>
      <AskPage uid="still-ask" p={p} s={ask} cue={cue} />
    </Frame>
  );
}
