/**
 * Dev preview of Lintora's delivery screens (src/components/proposals/construction/screens-projects.tsx): Project and
 * schedule in the laptop frame and Team boards in the browser frame, live with their reducers, plus still frames
 * (the intro at p 0.45, the tour's moves and rings). 404 in production (the /dev layout, and this page on Vercel
 * production).
 *
 *   /dev/cx-projects                    both screens, live
 *   /dev/cx-projects?only=schedule      one screen (schedule or boards)
 *   /dev/cx-projects?still=1            the still frames too
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOARDS_DEFAULT, SCHEDULE_DEFAULT, boardsReduce } from "@/components/proposals/construction/screens-projects";
import { LiveBoards, LiveSchedule, Still } from "./live";

export const metadata: Metadata = { title: "Lintora screens: projects", robots: { index: false, follow: false } };

export default async function CxProjectsPage({ searchParams }: { searchParams: Promise<{ only?: string; still?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, still } = await searchParams;
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  const handed = boardsReduce(BOARDS_DEFAULT, { type: "handoff", id: "C-35" });
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: projects</h1>
        {show("schedule") && (
          <section data-section="schedule">
            <h2 style={h2}>Project and schedule · PM · laptop</h2>
            <LiveSchedule />
          </section>
        )}
        {show("boards") && (
          <section data-section="boards">
            <h2 style={h2}>Team boards · Team lead · browser</h2>
            <LiveBoards />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still screen="schedule" p={0.45} />
            <div style={{ height: 24 }} />
            <Still screen="boards" p={0.45} />
            <h2 style={h2}>Tour moves and rings</h2>
            <Still screen="schedule" cue={{ ring: ["pay-5", "today"], k: { drag: 0.5 } }} />
            <div style={{ height: 24 }} />
            <Still screen="schedule" schedule={{ ...SCHEDULE_DEFAULT, stage: 5 }} cue={{ ring: ["pop"] }} />
            <div style={{ height: 24 }} />
            <Still screen="boards" cue={{ ring: ["readyBtn"], k: { fly: 0.5 } }} />
            <div style={{ height: 24 }} />
            <Still screen="boards" boards={handed} cue={{ ring: ["arrived", "toast", "tab-mep"] }} />
            <h2 style={h2}>Other states</h2>
            <Still screen="schedule" schedule={{ ...SCHEDULE_DEFAULT, shift: 4 }} cue={{ ring: ["note", "today", "kpis"] }} />
            <div style={{ height: 24 }} />
            <Still screen="schedule" schedule={{ ...SCHEDULE_DEFAULT, critical: true, shift: 10 }} />
            <div style={{ height: 24 }} />
            <Still screen="boards" boards={boardsReduce(BOARDS_DEFAULT, { type: "move", id: "C-41", col: "doing" })} cue={{ ring: ["blockNote"] }} />
            <div style={{ height: 24 }} />
            <Still screen="boards" boards={{ ...BOARDS_DEFAULT, view: "List" }} />
            <div style={{ height: 24 }} />
            <Still screen="boards" boards={{ ...BOARDS_DEFAULT, view: "Calendar" }} />
            <div style={{ height: 24 }} />
            <Still screen="boards" boards={{ ...BOARDS_DEFAULT, view: "Gantt", tab: "mep" }} />
          </section>
        )}
      </div>
    </div>
  );
}
