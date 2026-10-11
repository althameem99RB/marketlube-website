"use client";

/**
 * The delivery screens (Project and schedule, Team boards) with their reducers wired, as the viewer will hold them.
 * Dev only.
 */
import { useReducer, type ReactNode } from "react";
import { AppShell, ScreenRoot, TourCursor, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { DesktopFrame, LaptopFrame } from "@/components/proposals/construction/frames";
import {
  BOARDS_DEFAULT,
  BoardsPage,
  SCHEDULE_DEFAULT,
  SchedulePage,
  boardsReduce,
  scheduleReduce,
  type BoardsState,
  type ScheduleState,
} from "@/components/proposals/construction/screens-projects";

function Shell({ nav, title, children, cue }: { nav: NavKey; title: string; children: ReactNode; cue?: TourCue }) {
  return (
    <ScreenRoot label={`Sample screen: Lintora ${title} (sample data)`}>
      <AppShell active={nav} cue={cue} overlay={cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : undefined}>
        {children}
      </AppShell>
    </ScreenRoot>
  );
}

export function LiveSchedule({ init }: { init?: ScheduleState }) {
  const [s, d] = useReducer(scheduleReduce, init ?? SCHEDULE_DEFAULT);
  return (
    <div data-live="schedule">
      <LaptopFrame>
        <Shell nav="projects" title="Project and schedule">
          <SchedulePage uid="live-schedule" s={s} on={d} />
        </Shell>
      </LaptopFrame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveBoards({ init }: { init?: BoardsState }) {
  const [s, d] = useReducer(boardsReduce, init ?? BOARDS_DEFAULT);
  return (
    <div data-live="boards">
      <DesktopFrame title="Team boards" route="/boards">
        <Shell nav="boards" title="Team boards">
          <BoardsPage uid="live-boards" s={s} on={d} />
        </Shell>
      </DesktopFrame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, schedule, boards }: { screen: "schedule" | "boards"; p?: number; cue?: TourCue; schedule?: ScheduleState; boards?: BoardsState }) {
  return screen === "schedule" ? (
    <LaptopFrame>
      <Shell nav="projects" title="Project and schedule" cue={cue}>
        <SchedulePage uid="still-schedule" p={p} s={schedule} cue={cue} />
      </Shell>
    </LaptopFrame>
  ) : (
    <DesktopFrame title="Team boards" route="/boards">
      <Shell nav="boards" title="Team boards" cue={cue}>
        <BoardsPage uid="still-boards" p={p} s={boards} cue={cue} />
      </Shell>
    </DesktopFrame>
  );
}
