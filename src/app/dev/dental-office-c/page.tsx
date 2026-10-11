"use client";

/**
 * Dev page for lane G's screens (src/components/proposals/dental/office-c.tsx):
 * Ask Odanta (/ask), Odanta Voice, the AI receptionist (/calls), and
 * Automations (/automations), each in its DesktopFrame, on sample data.
 * 404 in production (the /dev layout).
 *
 *   /dev/dental-office-c                  everything
 *   /dev/dental-office-c?view=live        the three screens, interactive, at 1280 (reducers wired)
 *   /dev/dental-office-c?view=widths      the default states at 1440, 1280, 768 and 390
 *   /dev/dental-office-c?view=tour        each tour moment (cue.k), at 1280
 *   /dev/dental-office-c?view=states      the other states the viewer reaches
 *   &boxes=1                              outlines every …_BOXES zoom target
 *   &only=ask|calls|automations           one screen
 *   &w=390                                the widths view at one width (frames never wider than the page)
 */
import { Suspense, useReducer, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { AppShell, OdantaRoot, type Box, type NavKey, type TourCue } from "@/components/proposals/dental/kit";
import { DesktopFrame } from "@/components/proposals/dental/frames";
import {
  ASK_BOXES,
  ASK_DEFAULT,
  AUTOMATIONS_BOXES,
  AUTOMATIONS_DEFAULT,
  AskPage,
  AutomationsPage,
  CALLS_BOXES,
  CALLS_DEFAULT,
  CallsPage,
  askReduce,
  automationsReduce,
  callsReduce,
  type AskState,
  type AutomationsState,
  type CallsState,
} from "@/components/proposals/dental/office-c";

type Which = "ask" | "calls" | "automations";

const META: Record<Which, { title: string; route: string; nav: NavKey; label: string; boxes: Record<string, Box> }> = {
  ask: { title: "Ask Odanta", route: "/ask", nav: "ask", label: "Ask Odanta", boxes: ASK_BOXES },
  calls: { title: "AI receptionist", route: "/calls", nav: "calls", label: "AI receptionist", boxes: CALLS_BOXES },
  automations: { title: "Automations", route: "/automations", nav: "automations", label: "Automations", boxes: AUTOMATIONS_BOXES },
};

/** The zoom targets as dashed outlines with their names (design pixels → % of the 1280 x 760 screen) */
function BoxOverlay({ boxes }: { boxes: Record<string, Box> }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 80 }} aria-hidden>
      {Object.entries(boxes).map(([k, b]) => (
        <div
          key={k}
          data-box={k}
          style={{
            position: "absolute",
            left: `${(b.x / 1280) * 100}%`,
            top: `${(b.y / 760) * 100}%`,
            width: `${(b.w / 1280) * 100}%`,
            height: `${(b.h / 760) * 100}%`,
            outline: "2px dashed #e5484d",
            outlineOffset: -1,
          }}
        >
          <span style={{ position: "absolute", left: 0, top: -16, fontSize: 11, lineHeight: "14px", padding: "0 4px", background: "#e5484d", color: "#fff", whiteSpace: "nowrap" }}>{k}</span>
        </div>
      ))}
    </div>
  );
}

function Screen({ which, children, boxes, theme }: { which: Which; children: ReactNode; boxes?: boolean; theme?: "dark" }) {
  const m = META[which];
  return (
    <DesktopFrame title={m.title} route={m.route}>
      <OdantaRoot theme={theme ?? "light"} label={`Sample screen: Odanta ${m.label} (sample data)`}>
        <AppShell active={m.nav}>{children}</AppShell>
      </OdantaRoot>
      {boxes && <BoxOverlay boxes={m.boxes} />}
    </DesktopFrame>
  );
}

function Moment({ which, title, w = 1280, children, boxes }: { which: Which; title: string; w?: number; children: ReactNode; boxes?: boolean }) {
  return (
    <figure style={{ margin: 0, width: w, maxWidth: "100%" }} data-moment={`${which}:${title}`}>
      <figcaption style={{ fontSize: 13, color: "#c3d2e7", margin: "0 0 8px" }}>
        {META[which].title} · {title}
      </figcaption>
      <Screen which={which} boxes={boxes}>
        {children}
      </Screen>
    </figure>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: 48 }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16 }}>{title}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>{children}</div>
    </section>
  );
}

/* ———————————————— interactive, at 1280 ———————————————— */

function LiveAsk({ boxes }: { boxes?: boolean }) {
  const [st, on] = useReducer(askReduce, ASK_DEFAULT);
  return (
    <Moment which="ask" title={`interactive · topic ${st.topic ?? "none"} · step ${st.step}`} boxes={boxes}>
      <AskPage uid="live-ask" s={st} on={on} />
    </Moment>
  );
}
function LiveCalls({ boxes }: { boxes?: boolean }) {
  const [st, on] = useReducer(callsReduce, CALLS_DEFAULT);
  return (
    <Moment which="calls" title={`interactive · tab ${st.tab}${st.open ? ` · open ${st.open}` : ""}${st.takenOver ? " · taken over" : ""}`} boxes={boxes}>
      <CallsPage uid="live-calls" s={st} on={on} />
    </Moment>
  );
}
function LiveAutomations({ boxes }: { boxes?: boolean }) {
  const [st, on] = useReducer(automationsReduce, AUTOMATIONS_DEFAULT);
  return (
    <Moment which="automations" title={`interactive · tab ${st.tab} · rule ${st.rule}`} boxes={boxes}>
      <AutomationsPage uid="live-auto" s={st} on={on} />
    </Moment>
  );
}

/* ———————————————— the tour's moments ———————————————— */

const ASK_TOUR: readonly [string, TourCue][] = [
  ["typed 0.45", { k: { typed: 0.45 }, ring: ["input"] }],
  ["typed 1, thinking 0.6", { k: { typed: 1, thinking: 0.6 } }],
  ["answer 0.5", { k: { answer: 0.5 } }],
  ["answer 1 (lookedUp ringed)", { k: { answer: 1 }, ring: ["lookedUp"] }],
  ["confirm 0.6", { k: { confirm: 0.6 } }],
  ["tap 0.3 (Confirm pressed)", { k: { tap: 0.3 } }],
  ["tap 1 (Done)", { k: { tap: 1 } }],
];
const CALLS_TOUR: readonly [string, TourCue][] = [
  ["wave 0.3, typed 0.12", { k: { wave: 0.3, typed: 0.12 }, ring: ["live"] }],
  ["typed 0.3, lock 1 (opening rings)", { k: { wave: 1.4, typed: 0.3, lock: 1 } }],
  ["doing 0.5", { k: { wave: 2.2, typed: 0.8, doing: 0.5 } }],
  ["booked 0.5", { k: { wave: 2.9, typed: 1, doing: 1, booked: 0.5 } }],
  ["takeOver 0.3", { k: { wave: 3.4, takeOver: 0.3 } }],
  ["takeOver 1, list 1", { k: { wave: 4, takeOver: 1, list: 1 } }],
];
const AUTO_TOUR: readonly [string, TourCue][] = [
  ["chips 0.1 (WhatsApp)", { k: { chips: 0.1 }, ring: ["channels"] }],
  ["chips 0.6 (Email)", { k: { chips: 0.6 } }],
  ["flow 0.5", { k: { flow: 0.5 } }],
  ["flow 1 (aiStep ringed)", { k: { flow: 1 }, ring: ["aiStep"] }],
  ["log 0 (the earlier two runs)", { k: { log: 0 } }],
  ["log 0.5 (the newest slides in)", { k: { log: 0.5 } }],
  ["log 1", { k: { log: 1 } }],
];

/* ———————————————— other states ———————————————— */

const ASK_STATES: readonly [string, AskState][] = [
  ["recall answer (offers)", { ...ASK_DEFAULT, step: "answer" }],
  ["recall done", { ...ASK_DEFAULT, step: "done" }],
  ["recall, remind all 18", { ...ASK_DEFAULT, offer: "remind" }],
  ["held (Change pressed)", { ...ASK_DEFAULT, held: true }],
  ["payments confirm", { ...ASK_DEFAULT, topic: "payments", step: "confirm" }],
  ["payments done", { ...ASK_DEFAULT, topic: "payments", step: "done" }],
  ["Lijo answer", { ...ASK_DEFAULT, topic: "lijo", step: "answer" }],
  ["Lijo confirm 6:00 pm", { ...ASK_DEFAULT, topic: "lijo", step: "confirm", pick: "6:00 pm" }],
  ["Lijo moved", { ...ASK_DEFAULT, topic: "lijo", step: "done" }],
  ["Athira's prescription", { ...ASK_DEFAULT, topic: "athira", step: "answer" }],
  ["collected today", { ...ASK_DEFAULT, topic: "collected", step: "answer" }],
  ["batches", { ...ASK_DEFAULT, topic: "batches", step: "answer" }],
  ["new question (empty)", { ...ASK_DEFAULT, topic: null, step: "answer" }],
];
const CALLS_STATES: readonly [string, CallsState][] = [
  ["Today's calls tab", { ...CALLS_DEFAULT, tab: "calls" }],
  ["Lined up tab", { ...CALLS_DEFAULT, tab: "linedUp" }],
  ["Settings drawer", { ...CALLS_DEFAULT, tab: "settings" }],
  ["Aysha's summary", { ...CALLS_DEFAULT, open: "10:12" }],
  ["taken over, listening", { ...CALLS_DEFAULT, takenOver: true, listening: true }],
];
const AUTO_STATES: readonly [string, AutomationsState][] = [
  ["Next visit date selected", { ...AUTOMATIONS_DEFAULT, rule: "AR-07" }],
  ["Cleaning recall selected", { ...AUTOMATIONS_DEFAULT, rule: "AR-08" }],
  ["Missed visit selected, Feedback off", { ...AUTOMATIONS_DEFAULT, rule: "AR-04", on: { ...AUTOMATIONS_DEFAULT.on, "AR-19": false } }],
  ["Birthday wishes selected (off)", { ...AUTOMATIONS_DEFAULT, rule: "AR-20" }],
  ["drafted rule", { ...AUTOMATIONS_DEFAULT, drafted: true }],
  ["Run log tab", { ...AUTOMATIONS_DEFAULT, tab: "log" }],
  ["Message templates tab", { ...AUTOMATIONS_DEFAULT, tab: "templates" }],
  ["Schedules tab", { ...AUTOMATIONS_DEFAULT, tab: "schedules" }],
];

function Inner() {
  const q = useSearchParams();
  const view = q.get("view");
  const boxes = q.get("boxes") === "1";
  const only = q.get("only") as Which | null;
  const oneW = Number(q.get("w")) || null;
  const show = (w: Which) => !only || only === w;
  const all = !view;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 40px) 16px 96px" }}>
      <div style={{ maxWidth: 1480, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Odanta screens: the AI (office-c)</h1>
        <p style={{ marginTop: 8, color: "#c3d2e7", maxWidth: 760 }}>
          Ask Odanta, the AI receptionist and Automations on sample data. Interactive at 1280; the defaults at every width; the tour&apos;s moments; the other states. Dev only.
        </p>

        {(all || view === "live") && (
          <Section title="Interactive, 1280 (the viewer's reducers)">
            {show("ask") && <LiveAsk boxes={boxes} />}
            {show("calls") && <LiveCalls boxes={boxes} />}
            {show("automations") && <LiveAutomations boxes={boxes} />}
          </Section>
        )}

        {(all || view === "widths") &&
          ([1440, 1280, 768, 390] as const).filter((w) => !oneW || w === oneW).map((w) => (
            <Section key={w} title={`Default states, container ${w} px`}>
              {show("ask") && (
                <Moment which="ask" title={`default, ${w}`} w={w} boxes={boxes}>
                  <AskPage uid={`w${w}-ask`} />
                </Moment>
              )}
              {show("calls") && (
                <Moment which="calls" title={`default, ${w}`} w={w} boxes={boxes}>
                  <CallsPage uid={`w${w}-calls`} />
                </Moment>
              )}
              {show("automations") && (
                <Moment which="automations" title={`default, ${w}`} w={w} boxes={boxes}>
                  <AutomationsPage uid={`w${w}-auto`} />
                </Moment>
              )}
            </Section>
          ))}

        {(all || view === "tour") && (
          <Section title="The tour's moments (cue.k), 1280">
            {show("calls") &&
              CALLS_TOUR.map(([t, cue], i) => (
                <Moment key={`c${i}`} which="calls" title={`scene 4 · ${t}`} boxes={boxes}>
                  <CallsPage uid={`tc${i}`} cue={cue} />
                </Moment>
              ))}
            {show("automations") &&
              AUTO_TOUR.map(([t, cue], i) => (
                <Moment key={`a${i}`} which="automations" title={`scene 11 · ${t}`} boxes={boxes}>
                  <AutomationsPage uid={`ta${i}`} cue={cue} />
                </Moment>
              ))}
            {show("ask") &&
              ASK_TOUR.map(([t, cue], i) => (
                <Moment key={`k${i}`} which="ask" title={`scene 12 · ${t}`} boxes={boxes}>
                  <AskPage uid={`tk${i}`} cue={cue} />
                </Moment>
              ))}
          </Section>
        )}

        {(all || view === "states") && (
          <Section title="Other states, 1280">
            {show("ask") &&
              ASK_STATES.map(([t, s], i) => (
                <Moment key={`k${i}`} which="ask" title={t}>
                  <AskPage uid={`sk${i}`} s={s} />
                </Moment>
              ))}
            {show("calls") &&
              CALLS_STATES.map(([t, s], i) => (
                <Moment key={`c${i}`} which="calls" title={t}>
                  <CallsPage uid={`sc${i}`} s={s} />
                </Moment>
              ))}
            {show("automations") &&
              AUTO_STATES.map(([t, s], i) => (
                <Moment key={`a${i}`} which="automations" title={t}>
                  <AutomationsPage uid={`sa${i}`} s={s} />
                </Moment>
              ))}
          </Section>
        )}
      </div>
    </div>
  );
}

export default function DentalOfficeCPage() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
