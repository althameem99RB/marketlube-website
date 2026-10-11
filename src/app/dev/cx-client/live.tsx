"use client";

/**
 * The client screens (Site cameras, the client portal) with their reducers wired, as the viewer will hold them. Dev only.
 */
import { useReducer, type ReactNode } from "react";
import { AppShell, ScreenRoot, TourCursor, type TourCue } from "@/components/proposals/construction/kit";
import { LaptopFrame, PhoneFrame } from "@/components/proposals/construction/frames";
import {
  CAMERAS_DEFAULT,
  CLIENT_PORTAL_DEFAULT,
  CamerasPage,
  ClientPortalPage,
  camerasReduce,
  clientPortalReduce,
  type CamerasState,
  type ClientPortalState,
} from "@/components/proposals/construction/screens-client";

function Desk({ children, cue }: { children: ReactNode; cue?: TourCue }) {
  return (
    <div style={{ maxWidth: 1340, margin: "0 auto" }}>
      <LaptopFrame>
        <ScreenRoot label="Sample screen: Lintora Site cameras (sample data)">
          <AppShell active="cameras" cue={cue} overlay={cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : undefined}>
            {children}
          </AppShell>
        </ScreenRoot>
      </LaptopFrame>
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div style={{ width: "min(100%, 414px)" }}>
      <PhoneFrame>
        <ScreenRoot canvas="phone" label="Sample screen: Lintora Client portal (sample data)">
          {children}
        </ScreenRoot>
      </PhoneFrame>
    </div>
  );
}

export function LiveCameras({ init }: { init?: CamerasState }) {
  const [s, d] = useReducer(camerasReduce, init ?? CAMERAS_DEFAULT);
  return (
    <div data-live="cameras">
      <Desk>
        <CamerasPage uid="live-cameras" s={s} on={d} />
      </Desk>
      <pre
        data-state
        style={{
          color: "#9bacc4",
          fontSize: 12,
          marginTop: 8,
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
        }}
      >
        {JSON.stringify(s)}
      </pre>
    </div>
  );
}

export function LivePortal({ init }: { init?: ClientPortalState }) {
  const [s, d] = useReducer(clientPortalReduce, init ?? CLIENT_PORTAL_DEFAULT);
  return (
    <div data-live="portal">
      <Phone>
        <ClientPortalPage uid="live-portal" s={s} on={d} />
      </Phone>
      <pre
        data-state
        style={{
          color: "#9bacc4",
          fontSize: 12,
          marginTop: 8,
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
        }}
      >
        {JSON.stringify(s)}
      </pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, cameras, portal }: { screen: "cameras" | "portal"; p?: number; cue?: TourCue; cameras?: CamerasState; portal?: ClientPortalState }) {
  return screen === "cameras" ? (
    <Desk cue={cue}>
      <CamerasPage uid="still-cameras" p={p} s={cameras} cue={cue} />
    </Desk>
  ) : (
    <Phone>
      <ClientPortalPage uid="still-portal" p={p} s={portal} cue={cue} />
    </Phone>
  );
}
