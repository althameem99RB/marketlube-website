/**
 * Lintora's client-facing screens (docs/research/construction-2026-10-11/screens.md §3.7 and §3.16): Site cameras
 * (screen 7, the owner's and PM's laptop: the camera wall, a live view, the time-lapse, before and after, the privacy
 * panel, the viewing log and a client view switch) and the client portal (screen 16, Faisal K.'s phone in Dubai:
 * progress with stage photos, the live view, money paid and due, where the money went, a change order approved with
 * a one-time code, rupees or dirhams, English or Malayalam). Each exports its page, its state, its actions, its
 * default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 desk canvas, or 390 x 844).
 *
 * Pure and server-safe: no hooks, no clock, no randomness. Every figure comes from data.ts. Every camera picture is the
 * kit's CameraFeed illustration (never footage): a time-lapse steps the same seed's `progress` from digging to today,
 * and "Play" runs a CSS film of 12 frames (stopped in print, the tour's stills and reduced motion, where the last frame,
 * today, shows). Add-ons are labelled where they show: live view at each further site, and the Pay button (online
 * payments). The villa is a lump-sum job, so "where your money went" shows the value of work done by package, never the
 * company's own costs (plan.md, decision PL1).
 */
import type { CSSProperties, KeyboardEvent, MouseEvent, ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeftRight,
  CircleCheck,
  Clock,
  Delete,
  Download,
  Eye,
  EyeOff,
  FileText,
  Film,
  HardDrive,
  Hourglass,
  House,
  Info,
  KeyRound,
  Languages,
  Lock,
  MessageCircleQuestion,
  Palette,
  Pause,
  Play,
  ReceiptText,
  ScanEye,
  ShieldCheck,
  Signpost,
  SkipBack,
  SkipForward,
  Timer,
  Users,
  Video,
  VolumeX,
  Wallet,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import {
  CAMERAS,
  CAMERA_OFFLINE,
  CAMERA_PRIVACY,
  CAMERA_RULES,
  CHANGE_ORDERS,
  CLIENTS,
  COMPANY,
  FX,
  GANTT,
  PORTAL,
  PORTAL_LABELS,
  PROJECTS,
  RULES,
  SITE_REPORT,
  STAFF,
  STAGES,
  TIMELAPSE,
  TODAY,
  VIEW_LOG,
  VILLA,
  VILLA_BILLING,
  VILLA_PACKAGES,
  toAed,
  toAedParts,
  type Camera,
  type ClientSees,
  type ProjectId,
} from "./data";
import { Avatar, CameraFeed } from "./art";
import { addDays, area, clamp01, clock24, countUp, dayShort, easeOutCubic, inr, span, western } from "./format";
import { Btn, Card, Chip, IconBtn, Page, PhoneShell, PhoneTabs, SampleBadge, Segmented, Switch, TONES, Toast, TopBar, cx, ringFor, rise, type Box, type ScreenProps } from "./kit";
import c from "./client.module.css";

/* ———————————————— shared ———————————————— */

const ANIL = STAFF.anil;
const YEAR = TODAY.iso.slice(0, 4);
/** the site's clock as a camera prints it ("10:25") */
const NOW24 = clock24(TODAY.now);
const DAYS = TIMELAPSE.days;
const FAISAL = CLIENTS[PROJECTS[PORTAL.project as ProjectId].client];
const DEEPA = STAFF.deepa;

/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

/** A time-lapse day (Mon 2 Feb is day 1) as a date: "Thu 29 Oct" */
const dayIso = (day: number) => addDays(GANTT.start, day - 1);
const dayLabel = (day: number) => dayShort(dayIso(day));

/**
 * How far the camera art is built on a time-lapse day: the art's own stages (digging to 0.12, the frame to 0.74, the
 * brick infill to 0.86) pinned to the villa's milestones (foundation, the two slabs, brickwork done), today a step on.
 */
const KNOTS: readonly (readonly [number, number])[] = [
  [1, 0],
  [TIMELAPSE.marks[0].day, 0.12],
  [TIMELAPSE.marks[1].day, 0.43],
  [TIMELAPSE.marks[2].day, 0.74],
  [TIMELAPSE.marks[3].day, 0.86],
  [DAYS, 0.87],
];
export function lapseProgress(day: number): number {
  for (let i = 1; i < KNOTS.length; i++) {
    const [d1, p1] = KNOTS[i];
    const [d0, p0] = KNOTS[i - 1];
    if (day <= d1) return p0 + (p1 - p0) * clamp01((day - d0) / (d1 - d0));
  }
  return KNOTS[KNOTS.length - 1][1];
}

/** How far each site's camera art is built today (an art hint, not a figure: P-101 from its time-lapse) */
const ART: Record<ProjectId, number> = { "P-101": lapseProgress(DAYS), "P-102": 0.5, "P-103": 0, "P-104": 0.66 };

const camOf = (id: string): Camera => CAMERAS.find((x) => x.id === id) ?? CAMERAS[0];
const pidOf = (cam: Camera) => cam.project as ProjectId;
const placeOf = (cam: Camera) => PROJECTS[pidOf(cam)].place.split(",")[0];
const LAPSE_CAM = camOf(TIMELAPSE.camera);
/** The before-and-after pair: the milestone named in TIMELAPSE.compare against today */
const BEFORE = TIMELAPSE.marks.find((m) => TIMELAPSE.compare.before.endsWith(m.date)) ?? TIMELAPSE.marks[2];
/** The film's 12 frames, day 1 to today */
const FILM_FRAMES = 12;
const filmDay = (i: number) => Math.round(1 + (i * (DAYS - 1)) / (FILM_FRAMES - 1));

/**
 * A time-lapse film: 12 frames of the same camera, built up to each day, stacked; a CSS animation shows each in turn
 * over the film's length (TIMELAPSE.seconds). Where motion stops (print, the tour's stills, reduced motion) the last
 * frame, today, shows.
 */
function FilmFrames({ cam, small, project, label }: { cam: Camera; small?: boolean; project?: string; label: string }) {
  const dur = TIMELAPSE.seconds;
  return (
    <div className={c.film} role="img" aria-label={label}>
      {Array.from({ length: FILM_FRAMES }, (_, i) => {
        const day = filmDay(i);
        const last = i === FILM_FRAMES - 1;
        return (
          <div
            key={i}
            className={cx(c.frame, last && c.frameLast)}
            style={{ animationDuration: `${dur}s`, animationDelay: `${((i / FILM_FRAMES - 1) * dur).toFixed(3)}s` }}
            aria-hidden
          >
            <CameraFeed name={cam.name} seed={cam.seed} progress={lapseProgress(day)} live={`Day ${day}`} small={small} project={project} label="" />
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════ 7. Site cameras ═══════════════════════════════ */

export type CameraMode = "live" | "timelapse" | "compare";
export type CamerasState = {
  /** the camera in the big player */
  cam: string;
  mode: CameraMode;
  /** the time-lapse's day, 1 (Mon 2 Feb) to TIMELAPSE.days (today) */
  day: number;
  /** the time-lapse film is running */
  playing: boolean;
  /** the before-and-after line, 0.1 to 0.9 of the width */
  split: number;
  /** staff, or a preview of what the client (Faisal K., P-101) sees */
  view: "staff" | "client";
  /** "Client can see" changed in this visit, by camera id */
  access: Readonly<Record<string, ClientSees>>;
  toast: string | null;
};
export type CamerasAction =
  | { type: "cam"; id: string }
  | { type: "mode"; mode: CameraMode }
  | { type: "day"; day: number }
  | { type: "step"; dir: 1 | -1 }
  | { type: "play" }
  | { type: "split"; at: number }
  | { type: "view"; view: CamerasState["view"] }
  | { type: "access"; id: string; to: ClientSees };

export const CAMERAS_DEFAULT: CamerasState = { cam: TIMELAPSE.camera, mode: "live", day: DAYS, playing: false, split: 0.5, view: "staff", access: {}, toast: null };

/** The scrubber's stops: day 1, each milestone, today */
const STOPS = [1, ...TIMELAPSE.marks.map((m) => m.day), DAYS];
const accessOf = (s: CamerasState, cam: Camera): ClientSees => s.access[cam.id] ?? cam.clientSees;
const ACCESS_WORD: Record<ClientSees, string> = { Live: "live", "Time-lapse only": "time-lapse only", Off: "off" };

export function camerasReduce(s: CamerasState, a: CamerasAction): CamerasState {
  switch (a.type) {
    case "cam":
      // the time-lapse is the villa's front camera's; picking another camera goes back to its live view
      return { ...s, cam: a.id, mode: a.id === TIMELAPSE.camera ? s.mode : "live", playing: false, toast: null };
    case "mode":
      return { ...s, mode: a.mode, cam: a.mode === "live" ? s.cam : TIMELAPSE.camera, playing: false, toast: null };
    case "day":
      return { ...s, day: Math.max(1, Math.min(DAYS, Math.round(a.day))), playing: false };
    case "step": {
      const next = a.dir > 0 ? STOPS.find((d) => d > s.day) : [...STOPS].reverse().find((d) => d < s.day);
      return { ...s, day: next ?? s.day, playing: false };
    }
    case "play":
      return { ...s, playing: !s.playing, day: s.playing ? s.day : DAYS };
    case "split":
      return { ...s, split: Math.round(Math.max(0.1, Math.min(0.9, a.at)) * 20) / 20 };
    case "view":
      return a.view === s.view ? s : { ...s, view: a.view, toast: null };
    case "access": {
      const cam = camOf(a.id);
      const client = CLIENTS[PROJECTS[pidOf(cam)].client];
      return { ...s, access: { ...s.access, [a.id]: a.to }, toast: `${client.name} now sees ${cam.name}, ${cam.project}: ${ACCESS_WORD[a.to]}` };
    }
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-client) */
export const CAMERAS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  viewSwitch: { x: 606, y: 29, w: 212, h: 34 },
  wall: { x: 224, y: 92, w: 1040, h: 168 },
  "t-CAM-1": { x: 242, y: 128, w: 133, h: 106 },
  "t-CAM-2": { x: 383, y: 128, w: 133, h: 106 },
  "t-CAM-3": { x: 524, y: 128, w: 133, h: 106 },
  "t-CAM-4": { x: 685, y: 128, w: 133, h: 106 },
  "t-CAM-5": { x: 826, y: 128, w: 133, h: 106 },
  "t-CAM-6": { x: 967, y: 128, w: 133, h: 106 },
  "t-CAM-7": { x: 1113, y: 128, w: 133, h: 106 },
  player: { x: 224, y: 272, w: 626, h: 476 },
  modes: { x: 553, y: 288, w: 279, h: 34 },
  video: { x: 242, y: 334, w: 590, h: 332 },
  controls: { x: 242, y: 676, w: 590, h: 56 },
  scrubber: { x: 242, y: 676, w: 590, h: 56 },
  privacy: { x: 862, y: 272, w: 402, h: 306 },
  access: { x: 880, y: 334, w: 366, h: 96 },
  log: { x: 862, y: 590, w: 402, h: 158 },
};

/* ———————————————— cameras: the wall ———————————————— */

/** The sites with cameras, in the wall's order (P-103 has none: it is inside a family's home) */
const GROUPS = CAMERAS.reduce<ProjectId[]>((acc, x) => (acc.includes(pidOf(x)) ? acc : [...acc, pidOf(x)]), []);
const ACCESS_ICON: Record<ClientSees, LucideIcon> = { Live: Eye, "Time-lapse only": Hourglass, Off: EyeOff };

/** What the client view shows for a camera: his own project's access, or "other" for another client's project */
function clientSees(s: CamerasState, cam: Camera): ClientSees | "other" {
  return cam.project === PORTAL.project ? accessOf(s, cam) : "other";
}

function WallTile({ cam, s, on, cue, col }: { cam: Camera; s: CamerasState; on?: (a: CamerasAction) => void; cue?: ScreenProps["cue"]; col: number }) {
  const chosen = s.cam === cam.id;
  const acc = accessOf(s, cam);
  const vis = s.view === "client" ? clientSees(s, cam) : null;
  const hidden = vis === "other" || vis === "Off";
  const AccI = ACCESS_ICON[acc];
  const pick = on ? () => on({ type: "cam", id: cam.id }) : undefined;
  const body = (
    <>
      <span className={cx(c.tileFeed, chosen && c.tileFeedOn)}>
        <CameraFeed name={cam.id} seed={cam.seed} progress={ART[pidOf(cam)]} small offline={!cam.online} live={cam.online} label={`Sample camera view, an illustration: ${cam.name}, ${cam.project}`} />
        {hidden && (
          <span className={c.veil}>
            <Lock aria-hidden strokeWidth={2} />
            {vis === "other" ? "Other project" : "Hidden"}
          </span>
        )}
      </span>
      <span className={c.tileName}>{cam.name}</span>
      {cam.online ? (
        <span className={c.tileSub}>
          <AccI aria-hidden strokeWidth={2} />
          Client: {ACCESS_WORD[acc]}
        </span>
      ) : (
        <span className={cx(c.tileSub, c.tileBad)}>
          <WifiOff aria-hidden strokeWidth={2} />
          {/* the clock without am, as CAMERA_OFFLINE.text prints it, so the tile's one line fits */}
          Offline since {cam.offlineSince?.replace(/\s*[ap]m$/i, "")}
        </span>
      )}
    </>
  );
  const style: CSSProperties = { gridColumn: col, gridRow: 2, ...ringFor(cue, `t-${cam.id}`) };
  return pick ? (
    <button type="button" className={cx(c.tile, chosen && c.tileOn)} onClick={pick} aria-pressed={chosen} aria-label={`${cam.name}, ${cam.project}${cam.online ? "" : `, offline since ${cam.offlineSince}`}`} data-box={`t-${cam.id}`} style={style}>
      {body}
    </button>
  ) : (
    <div className={cx(c.tile, chosen && c.tileOn)} data-box={`t-${cam.id}`} style={style}>
      {body}
    </div>
  );
}

function Wall({ s, on, p, cue }: { s: CamerasState; on?: (a: CamerasAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const sizes = GROUPS.map((g) => CAMERAS.filter((x) => x.project === g).length);
  const cols = sizes.map((n) => `repeat(${n}, minmax(0, 1fr))`).join(" calc(var(--cku) * 12) ");
  let col = 1;
  const cells: ReactNode[] = [];
  GROUPS.forEach((g, gi) => {
    const pr = PROJECTS[g];
    const core = g === CAMERA_RULES.coreSite;
    const n = sizes[gi];
    cells.push(
      <div key={`h-${g}`} className={c.groupHead} style={{ gridColumn: `${col} / span ${n}`, gridRow: 1 }}>
        <b>{g}</b>
        <span className={c.groupPlace}>{pr.place.split(",")[0]}</span>
        {core ? (
          <span className={c.groupNote}>Live view in the core</span>
        ) : (
          <span className={c.addOn} title="Live view at each further site is an add-on">
            Add-on
          </span>
        )}
        {!core && n > 1 && <span className={c.groupNote}>Live view at a further site</span>}
      </div>,
    );
    CAMERAS.filter((x) => x.project === g).forEach((cam, i) => cells.push(<WallTile key={cam.id} cam={cam} s={s} on={on} cue={cue} col={col + i} />));
    col += n;
    if (gi < GROUPS.length - 1) {
      cells.push(<i key={`d-${g}`} className={c.groupRule} style={{ gridColumn: col, gridRow: "1 / span 2" }} aria-hidden />);
      col += 1;
    }
  });
  return (
    <Card className={c.wall} id="wall" style={{ ...rise(p, 0), ...ringFor(cue, "wall") }}>
      <div className={c.wallGrid} style={{ gridTemplateColumns: cols }} role={on ? "group" : undefined} aria-label={on ? "Camera wall: pick a camera" : undefined}>
        {cells}
      </div>
    </Card>
  );
}

/* ———————————————— cameras: the player ———————————————— */

function Blocked({ title, text }: { title: string; text: string }) {
  return (
    <div className={c.blocked}>
      <span className={c.blockedIcon}>
        <EyeOff aria-hidden strokeWidth={2} />
      </span>
      <b>{title}</b>
      <span>{text}</span>
    </div>
  );
}

function Fact({ icon: I, title, text, tone }: { icon: LucideIcon; title: ReactNode; text: ReactNode; tone?: "red" }) {
  return (
    <div className={cx(c.fact, tone === "red" && c.factRed)}>
      <span className={c.factIcon}>
        <I aria-hidden strokeWidth={2} />
      </span>
      <span className={c.factText}>
        <b>{title}</b>
        <span>{text}</span>
      </span>
    </div>
  );
}

function Scrubber({ day, playing, on, cue }: { day: number; playing: boolean; on?: (a: CamerasAction) => void; cue?: ScreenProps["cue"] }) {
  const frac = (day - 1) / (DAYS - 1);
  const at = (d: number) => `${(((d - 1) / (DAYS - 1)) * 100).toFixed(2)}%`;
  const seek = on
    ? (e: MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        on({ type: "day", day: 1 + clamp01((e.clientX - r.left) / r.width) * (DAYS - 1) });
      }
    : undefined;
  const keys = on
    ? (e: KeyboardEvent<HTMLDivElement>) => {
        const d = e.key === "ArrowRight" ? 7 : e.key === "ArrowLeft" ? -7 : 0;
        if (!d) return;
        e.preventDefault();
        on({ type: "day", day: day + d });
      }
    : undefined;
  return (
    <div className={c.scrub} data-box="scrubber" style={ringFor(cue, "scrubber")}>
      <div className={c.scrubBtns}>
        <IconBtn icon={SkipBack} label="Back to the last mark" kind="ghost" onClick={on ? () => on({ type: "step", dir: -1 }) : undefined} />
        <Btn kind="primary" small icon={playing ? Pause : Play} onClick={on ? () => on({ type: "play" }) : undefined} id="play" style={{ minWidth: "calc(var(--cku) * 78)" }}>
          {playing ? "Pause" : "Play"}
        </Btn>
        <IconBtn icon={SkipForward} label="On to the next mark" kind="ghost" onClick={on ? () => on({ type: "step", dir: 1 }) : undefined} />
      </div>
      <div className={c.track}>
        <div
          className={cx(c.rail, on && c.railLive)}
          onClick={seek}
          onKeyDown={keys}
          role={on ? "slider" : undefined}
          tabIndex={on ? 0 : undefined}
          aria-label={on ? "Time-lapse day" : undefined}
          aria-valuemin={on ? 1 : undefined}
          aria-valuemax={on ? DAYS : undefined}
          aria-valuenow={on ? day : undefined}
          aria-valuetext={on ? `Day ${day}, ${dayLabel(day)}` : undefined}
        >
          <i className={cx(c.railFill, playing && c.railPlay)} style={{ width: playing ? undefined : `${(frac * 100).toFixed(2)}%`, animationDuration: `${TIMELAPSE.seconds}s` }} />
          {TIMELAPSE.marks.map((m) => (
            <i key={m.label} className={cx(c.mark, m.day <= day && !playing && c.markDone)} style={{ left: at(m.day) }} />
          ))}
          <i className={cx(c.head, playing && c.headPlay)} style={{ left: playing ? undefined : `${(frac * 100).toFixed(2)}%`, animationDuration: `${TIMELAPSE.seconds}s` }} />
        </div>
        <div className={c.markLabels}>
          {TIMELAPSE.marks.map((m, i) => {
            const last = i === TIMELAPSE.marks.length - 1;
            const lab = (
              <>
                <b>{m.label}</b> {m.date}
              </>
            );
            const st: CSSProperties = last ? { right: 0 } : { left: at(m.day) };
            return on ? (
              <button key={m.label} type="button" className={cx(c.markLabel, last && c.markLast)} style={st} onClick={() => on({ type: "day", day: m.day })}>
                {lab}
              </button>
            ) : (
              <span key={m.label} className={cx(c.markLabel, last && c.markLast)} style={st}>
                {lab}
              </span>
            );
          })}
        </div>
      </div>
      <div className={c.dayBox}>
        {playing ? (
          <>
            <b>Playing</b>
            <span>
              {TIMELAPSE.label} · {TIMELAPSE.fps} a second
            </span>
          </>
        ) : (
          <>
            <b>
              Day {day} <span>of {DAYS}</span>
            </b>
            <span>{dayLabel(day)}</span>
          </>
        )}
      </div>
    </div>
  );
}

function Compare({ split, on }: { split: number; on?: (a: CamerasAction) => void }) {
  const set = on
    ? (e: MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        on({ type: "split", at: (e.clientX - r.left) / r.width });
      }
    : undefined;
  const keys = on
    ? (e: KeyboardEvent<HTMLDivElement>) => {
        const d = e.key === "ArrowRight" ? 0.05 : e.key === "ArrowLeft" ? -0.05 : 0;
        if (!d) return;
        e.preventDefault();
        on({ type: "split", at: split + d });
      }
    : undefined;
  return (
    <div className={cx(c.compare, on && c.compareLive)} onClick={set}>
      <CameraFeed name={LAPSE_CAM.name} seed={LAPSE_CAM.seed} progress={lapseProgress(DAYS)} live={false} label={`Sample camera view, an illustration: ${LAPSE_CAM.name} today`} />
      <div className={c.before} style={{ clipPath: `inset(0 ${((1 - split) * 100).toFixed(1)}% 0 0)` }}>
        <CameraFeed name={LAPSE_CAM.name} seed={LAPSE_CAM.seed} progress={lapseProgress(BEFORE.day)} live={false} label={`Sample camera view, an illustration: ${LAPSE_CAM.name} on ${TIMELAPSE.compare.before}`} />
      </div>
      <span className={c.cmpTag} style={{ left: "calc(var(--cku) * 10)" }}>
        {TIMELAPSE.compare.before}
      </span>
      <span className={c.cmpTag} style={{ right: "calc(var(--cku) * 10)" }}>
        {TIMELAPSE.compare.after}
      </span>
      <div
        className={c.divider}
        style={{ left: `${(split * 100).toFixed(1)}%` }}
        role={on ? "slider" : undefined}
        tabIndex={on ? 0 : undefined}
        aria-label={on ? "Before and after line" : undefined}
        aria-valuemin={on ? 10 : undefined}
        aria-valuemax={on ? 90 : undefined}
        aria-valuenow={on ? Math.round(split * 100) : undefined}
        onKeyDown={keys}
        onClick={on ? (e) => e.stopPropagation() : undefined}
      >
        <span className={c.knob}>
          <ChevronsLeftRight aria-hidden strokeWidth={2.2} />
        </span>
      </div>
    </div>
  );
}

function Player({ s, on, p, cue }: { s: CamerasState; on?: (a: CamerasAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const cam = camOf(s.cam);
  const lapseCue = cue?.k?.lapse;
  const day = lapseCue !== undefined ? Math.round(1 + clamp01(lapseCue) * (DAYS - 1)) : s.day;
  const playing = s.playing && lapseCue === undefined;
  const client = s.view === "client";
  const vis = client ? clientSees(s, cam) : null;
  const viewer = client ? `Viewed by ${FAISAL.name} · ${NOW24}` : CAMERA_PRIVACY.viewer;
  const pr = PROJECTS[pidOf(cam)];
  const modes = [
    { id: "live" as const, label: "Live", icon: Video },
    { id: "timelapse" as const, label: "Time-lapse", icon: Film },
    { id: "compare" as const, label: "Before and after", icon: ChevronsLeftRight },
  ];
  const sub =
    s.mode === "live"
      ? `${cam.project} · ${pr.name} · ${cam.id}`
      : s.mode === "timelapse"
        ? `${TIMELAPSE.from} to today · ${DAYS} days · ${TIMELAPSE.label} at ${TIMELAPSE.fps} frames a second`
        : `${TIMELAPSE.compare.before} against today · drag the line or tap the picture`;

  let stage: ReactNode;
  let controls: ReactNode;
  if (s.mode === "live") {
    const block =
      vis === "other"
        ? { t: `${FAISAL.name} cannot see this camera`, x: `It is on ${cam.project}, another client's project. ${CAMERA_RULES.ownProject}.` }
        : vis === "Off"
          ? { t: `${FAISAL.name} cannot see this camera`, x: `${cam.reason ?? "Client can see is off"}. Turn it on in the privacy panel.` }
          : vis === "Time-lapse only"
            ? { t: `${FAISAL.name} sees the time-lapse only`, x: `${cam.reason ?? "Live view is off for the client"}, so live view stays staff only.` }
            : null;
    stage = block ? (
      <Blocked title={block.t} text={block.x} />
    ) : (
      <CameraFeed name={cam.name} project={`${cam.project} · ${placeOf(cam)}`} time={cam.online ? viewer : undefined} seed={cam.seed} progress={ART[pidOf(cam)]} offline={!cam.online} live={cam.online} />
    );
    controls = !cam.online ? (
      <div className={c.facts}>
        <Fact icon={WifiOff} tone="red" title={`${cam.project} ${cam.name}: offline since ${CAMERA_OFFLINE.since}`} text={`Site in-charge told at ${CAMERA_OFFLINE.told} by rule ${RULES.find((r) => r.id === "AR-28")?.id ?? "AR-28"}`} />
        <Fact icon={Clock} title="Last picture" text={`Shown dimmed until the camera is back`} />
      </div>
    ) : (
      <div className={c.facts}>
        <Fact icon={VolumeX} title={AUDIO} text="Locked on every camera" />
        <Fact icon={Eye} title={viewer.replace(/ · .*$/, "")} text="Name and time show over the video" />
        <Fact icon={Timer} title={`Stops after ${CAMERA_PRIVACY.stopsAfter} minutes`} text="without a touch, to save data" />
      </div>
    );
  } else if (s.mode === "timelapse") {
    stage = playing ? (
      <FilmFrames cam={LAPSE_CAM} project={`${LAPSE_CAM.project} · ${placeOf(LAPSE_CAM)}`} label={`Sample time-lapse, an illustration: ${LAPSE_CAM.name}, ${TIMELAPSE.from} to today`} />
    ) : (
      <CameraFeed name={LAPSE_CAM.name} project={`${LAPSE_CAM.project} · ${placeOf(LAPSE_CAM)}`} time={dayLabel(day)} seed={LAPSE_CAM.seed} progress={lapseProgress(day)} live={`Day ${day}`} />
    );
    controls = <Scrubber day={day} playing={playing} on={on} cue={cue} />;
  } else {
    stage = <Compare split={s.split} on={on} />;
    controls = (
      <div className={c.cmpBar} data-box="controls">
        <span className={c.cmpSide}>
          <b>Before · {TIMELAPSE.compare.before}</b>
          <span>
            {BEFORE.label} cast · day {BEFORE.day}
          </span>
        </span>
        <span className={c.cmpBtns}>
          <IconBtn icon={ChevronLeft} label="Move the line left" kind="ghost" onClick={on ? () => on({ type: "split", at: s.split - 0.1 }) : undefined} />
          <span className={c.cmpPct}>{Math.round(s.split * 100)}%</span>
          <IconBtn icon={ChevronRight} label="Move the line right" kind="ghost" onClick={on ? () => on({ type: "split", at: s.split + 0.1 }) : undefined} />
        </span>
        <span className={cx(c.cmpSide, c.cmpRight)}>
          <b>After · {TIMELAPSE.compare.after}</b>
          <span>
            Day {DAYS} · {dayLabel(DAYS)}
          </span>
        </span>
      </div>
    );
  }

  return (
    <Card
      className={c.player}
      id="player"
      title={
        <span className={c.playerTitle}>
          {s.mode === "live" ? cam.name : LAPSE_CAM.name}
          {client && <Chip tone="blue">As {FAISAL.name} sees it</Chip>}
        </span>
      }
      sub={sub}
      action={<Segmented label="Live or time-lapse" id="modes" small value={s.mode} items={modes} onChange={on ? (mode) => on({ type: "mode", mode }) : undefined} style={ringFor(cue, "modes")} />}
      style={{ ...rise(p, 0.06), ...ringFor(cue, "player") }}
    >
      <div className={c.stage} data-box="video" style={ringFor(cue, "video")}>
        {stage}
      </div>
      <div className={c.controls} data-box="controls" style={s.mode === "timelapse" ? undefined : ringFor(cue, "controls")}>
        {controls}
      </div>
    </Card>
  );
}

/* ———————————————— cameras: privacy and the viewing log ———————————————— */

const AUDIO = CAMERA_PRIVACY.audio.replace(/\s*\(locked\)$/i, "");
const lower1 = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

function Rule({ icon: I, children, right }: { icon: LucideIcon; children: ReactNode; right?: ReactNode }) {
  return (
    <li className={c.rule}>
      <span className={c.ruleIcon}>
        <I aria-hidden strokeWidth={2} />
      </span>
      <span className={c.ruleText}>{children}</span>
      {right}
    </li>
  );
}

function PrivacyCard({ s, on, p, cue }: { s: CamerasState; on?: (a: CamerasAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const cam = camOf(s.cam);
  const acc = accessOf(s, cam);
  const client = CLIENTS[PROJECTS[pidOf(cam)].client];
  const set = (to: ClientSees) => (on ? () => on({ type: "access", id: cam.id, to }) : undefined);
  const toggle = set(acc === "Off" ? (cam.reason ? "Time-lapse only" : "Live") : "Off");
  const warn = !!cam.reason && acc === "Live";
  return (
    <Card title="Privacy" sub={`${cam.name} · ${cam.project} · client ${client.name}`} id="privacy" style={{ ...rise(p, 0.1), ...ringFor(cue, "privacy") }}>
      <div className={c.access} data-box="access" style={ringFor(cue, "access")}>
        <div className={c.accessTop}>
          <span className={c.accessLabel}>
            <b>Client can see</b>
            <span>{acc === "Off" ? "Off: staff only" : acc === "Live" ? "Live view and time-lapse" : "Time-lapse only"}</span>
          </span>
          {acc !== "Off" && (
            <Segmented
              small
              label="What the client sees"
              value={acc}
              items={[
                { id: "Live" as ClientSees, label: "Live" },
                { id: "Time-lapse only" as ClientSees, label: "Time-lapse only" },
              ]}
              onChange={on ? (to) => on({ type: "access", id: cam.id, to }) : undefined}
            />
          )}
          <Switch on={acc !== "Off"} label={`Client can see ${cam.name}`} onToggle={toggle} />
        </div>
        {cam.reason && (
          <p className={cx(c.reason, warn && c.reasonWarn)}>
            <Info aria-hidden strokeWidth={2} />
            {cam.reason}
            {warn ? ": time-lapse only is safer" : ""}
          </p>
        )}
      </div>
      <ul className={c.rules}>
        <Rule
          icon={VolumeX}
          right={
            <Chip small tone="slate" icon={Lock}>
              Locked
            </Chip>
          }
        >
          <b>{AUDIO}</b>
        </Rule>
        <Rule icon={Users}>
          {CAMERA_RULES.ownProject}, {CAMERA_PRIVACY.clientHours} site time
        </Rule>
        <Rule icon={Signpost}>{CAMERA_RULES.notice}</Rule>
        <Rule icon={ScanEye}>
          {CAMERA_PRIVACY.masks.length} privacy masks: {CAMERA_PRIVACY.masks.map(lower1).join(" and ")}
        </Rule>
        <Rule icon={HardDrive}>
          {CAMERA_RULES.keep}. {CAMERA_PRIVACY.recordings}.
        </Rule>
      </ul>
    </Card>
  );
}

/** Who a viewing log name is: a staff role or the client's line */
function roleOf(name: string): string {
  const st = Object.values(STAFF).find((x) => x.name === name);
  if (st) return st.role;
  const cl = Object.values(CLIENTS).find((x) => x.name === name);
  return cl ? cl.role.replace(/ \(.*\)$/, "") : "";
}

function ViewLog({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  return (
    <Card title="Viewing log" sub={`Today · live view uses about ${CAMERA_PRIVACY.gbPerHour} GB an hour watched`} id="log" style={{ ...rise(p, 0.14), ...ringFor(cue, "log") }}>
      <ul className={c.log}>
        {VIEW_LOG.map((v) => (
          <li key={v.who}>
            <Avatar name={v.who} size={28} />
            <span className={c.logWho}>
              <b>{v.who}</b>
              <span>{roleOf(v.who)}</span>
            </span>
            <span className={c.logAt}>{v.at}</span>
            <span className={c.logMins}>
              {v.mins ? (
                `${v.mins} min`
              ) : (
                <Chip small tone="green">
                  Watching
                </Chip>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ———————————————— cameras: the page ———————————————— */

export function CamerasPage({ p = 1, s = CAMERAS_DEFAULT, on, cue }: ScreenProps<CamerasState, CamerasAction>) {
  const online = CAMERAS.filter((x) => x.online).length;
  const kicker =
    s.view === "client"
      ? `Client view: what ${FAISAL.name} sees for ${PORTAL.project}, ${CAMERA_PRIVACY.clientHours}`
      : `${TODAY.short} ${YEAR} · ${TODAY.time} · ${CAMERAS.length} cameras, ${online} online`;
  const sw = (
    <Segmented
      label="Whose view"
      id="viewSwitch"
      value={s.view}
      items={[
        { id: "staff" as const, label: "Staff view", icon: ShieldCheck },
        { id: "client" as const, label: "Client view", icon: Eye },
      ]}
      onChange={on ? (view) => on({ type: "view", view }) : undefined}
      style={ringFor(cue, "viewSwitch")}
    />
  );
  return (
    <>
      <TopBar kicker={kicker} title="Site cameras" user={ANIL.name} actions={sw} newLabel={null} search="Search cameras and sites" />
      <Page className={c.cams}>
        <Wall s={s} on={on} p={p} cue={cue} />
        <Player s={s} on={on} p={p} cue={cue} />
        <div className={c.side}>
          <PrivacyCard s={s} on={on} p={p} cue={cue} />
          <ViewLog p={p} cue={cue} />
        </div>
        <Toast show={!!s.toast}>
          <CircleCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 16. Client portal ═══════════════════════════════ */

export type PortalTab = "home" | "live" | "money" | "approvals" | "documents";
export type ClientPortalState = {
  tab: PortalTab;
  lang: "en" | "ml";
  /** rupees, or dirhams at the company's sample rate (for reference only) */
  cur: "INR" | "AED";
  /** the money tab: the summary, or where the money went */
  money: "summary" | "where";
  /** the live camera */
  cam: string;
  /** the time-lapse film is running */
  playing: boolean;
  /** CO-03: looking at it, typing the one-time code, approved */
  step: "view" | "otp" | "done";
  /** the code typed so far */
  code: string;
  toast: string | null;
};
export type ClientPortalAction =
  | { type: "tab"; tab: PortalTab }
  | { type: "lang"; lang: ClientPortalState["lang"] }
  | { type: "cur"; cur: ClientPortalState["cur"] }
  | { type: "money"; view: ClientPortalState["money"] }
  | { type: "cam"; id: string }
  | { type: "play" }
  | { type: "approve" }
  | { type: "digit"; d: string }
  | { type: "back" }
  | { type: "cancel" }
  | { type: "confirm" }
  | { type: "ask" }
  | { type: "pay" }
  | { type: "doc"; name: string };

export const CLIENT_PORTAL_DEFAULT: ClientPortalState = {
  tab: "home",
  lang: "en",
  cur: "INR",
  money: "summary",
  cam: PORTAL.live.cameras[0],
  playing: false,
  step: "view",
  code: "",
  toast: null,
};

const OTP = PORTAL.approval.otp;

export function clientPortalReduce(s: ClientPortalState, a: ClientPortalAction): ClientPortalState {
  switch (a.type) {
    case "tab":
      return { ...s, tab: a.tab, toast: null, playing: a.tab === "live" ? s.playing : false };
    case "lang":
      return { ...s, lang: a.lang };
    case "cur":
      return { ...s, cur: a.cur };
    case "money":
      return { ...s, money: a.view, toast: null };
    case "cam":
      return { ...s, cam: a.id };
    case "play":
      return { ...s, playing: !s.playing };
    case "approve":
      return s.step === "view" ? { ...s, step: "otp", code: "", toast: null } : s;
    case "digit":
      return s.step === "otp" && s.code.length < OTP ? { ...s, code: s.code + a.d } : s;
    case "back":
      return { ...s, code: s.code.slice(0, -1) };
    case "cancel":
      return { ...s, step: "view", code: "" };
    case "confirm":
      return s.step === "otp" && s.code.length === OTP ? { ...s, step: "done", code: "", toast: PORTAL.approval.after } : s;
    case "ask":
      return { ...s, toast: `Your question goes to ${DEEPA.name}` };
    case "pay":
      return { ...s, toast: "Online payments are an add-on in this sample" };
    case "doc":
      return { ...s, toast: `${a.name} opens as a PDF (sample)` };
  }
}

/** Camera targets on the 390 x 844 phone canvas (checked against the DOM on /dev/cx-client) */
export const CLIENT_PORTAL_BOXES: Record<string, Box> = {
  title: { x: 16, y: 106, w: 358, h: 52 },
  switches: { x: 292, y: 104, w: 82, h: 56 },
  progress: { x: 16, y: 170, w: 358, h: 172 },
  todo: { x: 16, y: 354, w: 358, h: 122 },
  updates: { x: 16, y: 488, w: 358, h: 262 },
  feed: { x: 16, y: 170, w: 358, h: 201 },
  lapse: { x: 16, y: 523, w: 358, h: 108 },
  moneyTabs: { x: 16, y: 170, w: 358, h: 32 },
  due: { x: 16, y: 214, w: 358, h: 160 },
  money: { x: 16, y: 386, w: 358, h: 222 },
  where: { x: 16, y: 214, w: 358, h: 130 },
  packages: { x: 16, y: 356, w: 358, h: 342 },
  approval: { x: 16, y: 170, w: 358, h: 520 },
  approveBtn: { x: 196, y: 636, w: 164, h: 40 },
  otp: { x: 16, y: 170, w: 358, h: 520 },
  tabs: { x: 0, y: 766, w: 390, h: 78 },
};

/* ———————————————— portal: pieces ———————————————— */

type Cur = ClientPortalState["cur"];
const aedOf = toAed;
/** An amount in the chosen currency: rupees as billed, or dirhams for reference ("AED 192,000") */
const amt = (n: number, cur: Cur) => (cur === "INR" ? inr(n) : `AED ${western(aedOf(n))}`);

/** Small chips in the portal's head: a two-way pick (language, currency) */
function Pick<T extends string>({ items, value, onPick, label, ml }: { items: readonly { id: T; label: string }[]; value: T; onPick?: (id: T) => void; label: string; ml?: T }) {
  return (
    <span className={c.pick} role={onPick ? "radiogroup" : undefined} aria-label={onPick ? label : undefined}>
      {items.map((it) => {
        const on = it.id === value;
        const cls = cx(c.pickItem, on && c.pickOn, ml === it.id && c.ml);
        return onPick ? (
          <button key={it.id} type="button" role="radio" aria-checked={on} className={cls} onClick={() => onPick(it.id)}>
            {it.label}
          </button>
        ) : (
          <span key={it.id} className={cls}>
            {it.label}
          </span>
        );
      })}
    </span>
  );
}

/** The done ring: the villa's % done */
function Ring({ value, p }: { value: number; p: number }) {
  const size = 84;
  const t = 9;
  const r = (size - t) / 2;
  const len = 2 * Math.PI * r;
  const v = (value / 100) * easeOutCubic(span(p, 0.05, 0.85));
  return (
    <span className={c.ring} style={{ width: `calc(var(--cku) * ${size})`, height: `calc(var(--cku) * ${size})` }}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden focusable={false}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEF0F3" strokeWidth={t} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={TONES.blue.solid}
          strokeWidth={t}
          strokeLinecap="round"
          strokeDasharray={`${(len * v).toFixed(2)} ${len.toFixed(2)}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className={c.ringText}>
        <b>{countUp(value, p)}%</b>
        <span>done</span>
      </span>
    </span>
  );
}

/** A stage photo: the camera art zoomed past its own overlays, then the stamp: who and when (rule 8) */
function StagePhoto({ seed, n, date }: { seed: number; n: number; date: string }) {
  return (
    <span className={c.photo}>
      <span className={c.photoArt}>
        <CameraFeed name="" seed={seed} progress={lapseProgress(DAYS)} live={false} sample={false} label={`Sample photo ${n} of 3, an illustration of the plastered ground floor`} />
      </span>
      <span className={c.photoStamp}>
        {SITE_REPORT.photos.stamp} · {date}
      </span>
    </span>
  );
}

const STAGE_TONE = { paid: TONES.green.solid, due: TONES.amber.solid, next: "#9DB5EC", planned: "#E2E5EA" } as const;

/* ———————————————— portal: the tabs ———————————————— */

function HomeTab({ s, on, p, cue }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const paid = STAGES.filter((x) => x.status === "paid").length;
  const due = STAGES.filter((x) => x.status === "due").length;
  const co = CHANGE_ORDERS.find((x) => x.id === PORTAL.approval.id)!;
  const approved = s.step === "done";
  const rows = [...(approved ? [{ date: TODAY.short, what: PORTAL.approval.after, photos: 0, mine: true }] : []), ...PORTAL.timeline.map((t) => ({ ...t, mine: false }))];
  const toApprovals = on ? () => on({ type: "tab", tab: "approvals" }) : undefined;
  return (
    <>
      <section className={c.pCard} data-box="progress" style={{ ...rise(p, 0.04), ...ringFor(cue, "progress") }}>
        <div className={c.progTop}>
          <Ring value={PORTAL.done} p={p} />
          <dl className={c.progText}>
            <div>
              <dt>Now</dt>
              <dd>{PORTAL.now}</dd>
            </div>
            <div>
              <dt>Next</dt>
              <dd>
                {PORTAL.next.what}, {PORTAL.next.date}
              </dd>
            </div>
          </dl>
        </div>
        <p className={c.late}>
          <Chip tone="amber">{PORTAL.late.days} days behind</Chip>
          <span>
            {PORTAL.late.why} {PORTAL.late.plan}
          </span>
        </p>
        <div className={c.stages} role="img" aria-label={`Stage payments: ${paid} paid, ${due} due, ${STAGES.length - paid - due} to come`}>
          {STAGES.map((x) => (
            <i key={x.n} style={{ flex: x.pct, background: STAGE_TONE[x.status] }} />
          ))}
        </div>
        <p className={c.stagesNote}>
          <span>
            <i style={{ background: STAGE_TONE.paid }} />
            {paid} stages paid
          </span>
          <span>
            <i style={{ background: STAGE_TONE.due }} />
            {due} due
          </span>
          <span>
            <i style={{ background: STAGE_TONE.planned }} />
            {STAGES.length - paid - due} to come
          </span>
        </p>
      </section>

      <section className={c.pCard} data-box="todo" style={{ ...rise(p, 0.08), ...ringFor(cue, "todo") }}>
        <p className={c.cardTitle}>For you</p>
        <div className={c.todo}>
          <span className={cx(c.todoIcon, c.iAmber)}>
            <Palette aria-hidden strokeWidth={2} />
          </span>
          <span className={c.todoText}>
            <b>{PORTAL.task.text}</b>
            <span>By {PORTAL.task.by} so flooring starts on time</span>
          </span>
          <Chip tone="amber">Due {PORTAL.task.by.split(" ")[0]}</Chip>
        </div>
        {approved ? (
          <div className={c.todo}>
            <span className={cx(c.todoIcon, c.iGreen)}>
              <CircleCheck aria-hidden strokeWidth={2} />
            </span>
            <span className={c.todoText}>
              <b>{PORTAL.approval.after}</b>
              <span>
                {co.title}, +{inr(co.amount)}
              </span>
            </span>
          </div>
        ) : (
          <div className={cx(c.todo, on && c.todoLive)} role={on ? "button" : undefined} tabIndex={on ? 0 : undefined} onClick={toApprovals} onKeyDown={toApprovals ? press(toApprovals) : undefined}>
            <span className={cx(c.todoIcon, c.iBlue)}>
              <KeyRound aria-hidden strokeWidth={2} />
            </span>
            <span className={c.todoText}>
              <b>Approve a change: {co.title.toLowerCase()}</b>
              <span>
                +{amt(co.amount, s.cur)} · +{co.days} days · {co.id}
              </span>
            </span>
            <ChevronRight className={c.chev} aria-hidden strokeWidth={2} />
          </div>
        )}
      </section>

      <section className={c.pCard} data-box="updates" style={{ ...rise(p, 0.12), ...ringFor(cue, "updates") }}>
        <p className={c.cardTitle}>
          Updates <span>· approved by {DEEPA.name}, your PM</span>
        </p>
        <ul className={c.tl}>
          {rows.slice(0, 4).map((t, i) => (
            <li key={t.what} className={cx(c.tlRow, t.mine && c.tlMine)}>
              <i className={c.tlDot} aria-hidden />
              <span className={c.tlBody}>
                <span className={c.tlDate}>{t.date}</span>
                <b>{t.what}</b>
                {t.photos > 0 && (
                  <span className={c.photos}>
                    {Array.from({ length: t.photos }, (_, k) => (
                      <StagePhoto key={k} seed={k} n={k + 1} date={t.date} />
                    ))}
                  </span>
                )}
              </span>
              {i === 0 && !t.mine && <Chip tone="blue">New</Chip>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function LiveTab({ s, on, p, cue }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const cam = camOf(s.cam);
  const play = on ? () => on({ type: "play" }) : undefined;
  return (
    <>
      <section className={c.pFeed} data-box="feed" style={{ ...rise(p, 0.04), ...ringFor(cue, "feed") }}>
        <CameraFeed name={cam.name} project={cam.project} time={`${FAISAL.name} · ${NOW24}`} seed={cam.seed} progress={ART[pidOf(cam)]} live />
      </section>
      <p className={c.liveFacts}>
        <span>
          <VolumeX aria-hidden strokeWidth={2} />
          {PORTAL.live.audio}
        </span>
        <span>
          <Eye aria-hidden strokeWidth={2} />
          {PORTAL.live.watchingAs}
        </span>
      </p>
      <div className={c.camPick} role={on ? "radiogroup" : undefined} aria-label={on ? "Cameras" : undefined}>
        {PORTAL.live.cameras.map((id) => {
          const x = camOf(id);
          const chosen = id === s.cam;
          const body = (
            <>
              <span className={c.camThumb}>
                <CameraFeed name={x.id} seed={x.seed} progress={ART[pidOf(x)]} small live={false} sample={false} label={`Sample camera view, an illustration: ${x.name}`} />
              </span>
              <span className={c.camText}>
                <b>{x.name}</b>
                <span>
                  <i className={c.liveDot} aria-hidden />
                  Live now
                </span>
              </span>
            </>
          );
          return on ? (
            <button key={id} type="button" role="radio" aria-checked={chosen} className={cx(c.camBtn, chosen && c.camOn)} onClick={() => on({ type: "cam", id })}>
              {body}
            </button>
          ) : (
            <span key={id} className={cx(c.camBtn, chosen && c.camOn)}>
              {body}
            </span>
          );
        })}
      </div>
      <section className={cx(c.pCard, c.lapse)} data-box="lapse" style={{ ...rise(p, 0.1), ...ringFor(cue, "lapse") }}>
        <span className={c.lapseThumb}>
          {s.playing ? (
            <FilmFrames cam={LAPSE_CAM} small label={`Sample time-lapse, an illustration: ${LAPSE_CAM.name}, ${TIMELAPSE.from} to today`} />
          ) : (
            <CameraFeed name={LAPSE_CAM.id} seed={LAPSE_CAM.seed} progress={lapseProgress(DAYS)} small live={`Day ${DAYS}`} sample={false} label={`Sample time-lapse, an illustration: ${LAPSE_CAM.name}, today`} />
          )}
        </span>
        <span className={c.lapseText}>
          <b>Time-lapse</b>
          <span>
            {TIMELAPSE.from} to today · {DAYS} days
          </span>
          <span>
            {LAPSE_CAM.name} · {TIMELAPSE.label}
          </span>
        </span>
        <Btn kind={s.playing ? "soft" : "primary"} small icon={s.playing ? Pause : Play} onClick={play}>
          {s.playing ? "Pause" : "Play"}
        </Btn>
      </section>
      <p className={c.hours}>
        <Clock aria-hidden strokeWidth={2} />
        <span>
          Live view {PORTAL.live.hours}. It stops after {CAMERA_PRIVACY.stopsAfter} minutes without a touch.
        </span>
      </p>
    </>
  );
}

function MoneyRow({ label, sub, value, strong, tone }: { label: string; sub?: string; value: string; strong?: boolean; tone?: "green" }) {
  return (
    <div className={cx(c.mRow, strong && c.mStrong)}>
      <span className={c.mLabel}>
        {label}
        {sub && <span>{sub}</span>}
      </span>
      <b style={tone ? { color: TONES[tone].ink } : undefined}>{value}</b>
    </div>
  );
}

function MoneyTab({ s, on, p, cue }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = PORTAL_LABELS[s.lang];
  const ml = s.lang === "ml";
  const m = PORTAL.money;
  const co = CHANGE_ORDERS.find((x) => x.id === PORTAL.approval.id)!;
  const approved = s.step === "done";
  const changes = m.changes + (approved ? co.amount : 0);
  const total = approved ? PORTAL.approval.totalAfter : m.total;
  const changeIds = CHANGE_ORDERS.filter((x) => x.status === "Approved" || (approved && x.id === co.id)).map((x) => x.id);
  const billedStages = STAGES.filter((x) => x.status === "paid" || x.status === "due").length;
  const gstPct = Math.round(VILLA.gstRate * 100);
  const cur = s.cur;
  const views = [
    { id: "summary" as const, label: "Summary" },
    { id: "where" as const, label: ml ? L.whereMoney : "Where it went" },
  ];
  const fx = cur === "AED" && (
    <p className={c.fx}>
      <Info aria-hidden strokeWidth={2} />
      AED at ₹{FX.inrPerAed.toFixed(2)} for AED 1. {FX.label}.
    </p>
  );
  return (
    <>
      <Segmented label="Money view" id="moneyTabs" value={s.money} items={views} onChange={on ? (view) => on({ type: "money", view }) : undefined} style={{ width: "100%", ...ringFor(cue, "moneyTabs") }} />
      {s.money === "summary" ? (
        <>
          <section className={cx(c.pCard, c.due)} data-box="due" style={{ ...rise(p, 0.04), ...ringFor(cue, "due") }}>
            <div className={c.dueTop}>
              <span>Due by {m.dueBy}</span>
              <Chip tone="amber">{VILLA_BILLING.due.stage} stage</Chip>
            </div>
            <b className={c.dueFig}>{cur === "INR" ? inr(countUp(m.due, p)) : `AED ${western(countUp(aedOf(m.due), p))}`}</b>
            <span className={c.dueSub}>
              {cur === "INR" ? `${inr(VILLA_BILLING.due.amount)} + GST ${gstPct}% ${inr(VILLA_BILLING.due.gst)}` : `${inr(m.due)} with GST, billed in rupees`}
            </span>
            <div className={c.payRow}>
              <Btn kind="primary" icon={Wallet} onClick={on ? () => on({ type: "pay" }) : undefined} style={{ flex: 1 }}>
                <span className={ml ? c.ml : undefined}>{L.pay}</span> {inr(m.due)}
              </Btn>
              <span className={c.addOn} title="Online payments are an add-on">
                Add-on
              </span>
            </div>
            <p className={c.payNote}>Online payments are an add-on. The bill also has the bank details.</p>
          </section>
          <section className={c.pCard} data-box="money" style={{ ...rise(p, 0.08), ...ringFor(cue, "money") }}>
            <MoneyRow label="Contract" sub={`${area(VILLA.sqft)}, fixed price`} value={amt(m.contract, cur)} />
            <MoneyRow label="Approved changes" sub={changeIds.join(", ")} value={`+${amt(changes, cur)}`} />
            <MoneyRow label="Total" strong value={amt(total, cur)} />
            <MoneyRow label="Billed so far" sub={`${billedStages} of ${STAGES.length} stages`} value={amt(m.billed, cur)} />
            <MoneyRow label="Paid so far" sub={`${VILLA_BILLING.receipts} receipts`} value={amt(m.paid, cur)} tone="green" />
            <MoneyRow label="Still to bill" value={amt(total - m.billed, cur)} />
          </section>
          {fx}
        </>
      ) : (
        <WhereMoney s={s} p={p} cue={cue} />
      )}
    </>
  );
}

function WhereMoney({ s, p, cue }: { s: ClientPortalState; p: number; cue?: ScreenProps["cue"] }) {
  const m = PORTAL.money;
  const cur = s.cur;
  const total = s.step === "done" ? PORTAL.approval.totalAfter : m.total;
  const pkgs = VILLA_PACKAGES.filter((x) => !x.internal);
  /** the package values in dirhams, rounded so they add up to the work done in dirhams */
  const pkgAed = toAedParts(pkgs.map((x) => x.value));
  const grow = easeOutCubic(span(p, 0.1, 0.9));
  const bars = [
    { label: "Billed", v: m.billed, color: "#9DB5EC" },
    { label: "Work done", v: m.workDone, color: TONES.blue.solid },
    { label: "Paid", v: m.paid, color: TONES.green.solid },
  ];
  return (
    <>
      <section className={c.pCard} data-box="where" style={{ ...rise(p, 0.04), ...ringFor(cue, "where") }}>
        <p className={c.whereLead}>
          You have paid <b>{amt(m.paid, cur)}</b>. Work done so far is worth <b>{amt(m.workDone, cur)}</b>.
        </p>
        <div className={c.cmpBars}>
          {bars.map((b) => (
            <div key={b.label} className={c.cmpRow}>
              <span>{b.label}</span>
              <span className={c.cmpTrack}>
                <i style={{ width: `${((b.v / total) * 100 * grow).toFixed(1)}%`, background: b.color }} />
              </span>
              <b>{amt(b.v, cur)}</b>
            </div>
          ))}
        </div>
        <p className={c.whereNote}>{VILLA_BILLING.advanceNote}</p>
      </section>
      <section className={c.pCard} data-box="packages" style={{ ...rise(p, 0.08), ...ringFor(cue, "packages") }}>
        <p className={c.cardTitle}>
          Value of work done, by package <span>· fixed price</span>
        </p>
        <ul className={c.pkgs}>
          {pkgs.map((x, i) => (
            <li key={x.id} className={cx(c.pkg, x.done === 0 && c.pkgIdle)}>
              <span className={c.pkgName}>{x.label}</span>
              <span className={c.pkgBar} aria-hidden>
                <i style={{ width: `${(x.done * grow).toFixed(1)}%` }} />
              </span>
              <span className={c.pkgPct}>{x.done}%</span>
              <b className={c.pkgVal}>{x.value ? (cur === "INR" ? inr(x.value) : `AED ${western(pkgAed[i])}`) : "Not started"}</b>
            </li>
          ))}
        </ul>
        <p className={c.pkgFoot}>
          <span>Contract value × % done</span>
          <b>{amt(m.workDone, cur)}</b>
        </p>
      </section>
      {cur === "AED" && (
        <p className={c.fx}>
          <Info aria-hidden strokeWidth={2} />
          AED at ₹{FX.inrPerAed.toFixed(2)} for AED 1. {FX.label}.
        </p>
      )}
    </>
  );
}

/** The CO-03 drawing: the stair and the glass railing, in blueprint lines on a grid */
function RailingDrawing() {
  return (
    <svg viewBox="0 0 160 96" className={c.drawSvg} aria-hidden focusable={false}>
      <rect width="160" height="96" fill="#F4F7FE" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={`v${i}`} x1={i * 10} x2={i * 10} y1="0" y2="96" stroke="#2457D6" strokeOpacity="0.08" />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <line key={`h${i}`} x1="0" x2="160" y1={i * 10} y2={i * 10} stroke="#2457D6" strokeOpacity="0.08" />
      ))}
      <path d="M20 82h18v-9h14v-9h14v-9h14v-9h14v-9h14v-9h28" fill="none" stroke="#2457D6" strokeWidth="1.6" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${40 + i * 18} ${70 - i * 13}l16 -10v-22l-16 10Z`} fill="#2457D6" fillOpacity="0.1" stroke="#2457D6" strokeWidth="1" />
      ))}
      <path d="M40 48 130 -8" stroke="#2457D6" strokeWidth="1.8" />
      <text x="8" y="12" fontSize="8" fill="#1B4FB8" fontWeight="600">
        D-09 · Glass railing
      </text>
    </svg>
  );
}

/** A sample photo of a glass railing (an illustration) */
function RailingPhoto() {
  return (
    <svg viewBox="0 0 160 96" className={c.drawSvg} aria-hidden focusable={false}>
      <rect width="160" height="96" fill="#E8E3D9" />
      <rect y="64" width="160" height="32" fill="#CFC7B8" />
      <path d="M0 96 64 56h96v40Z" fill="#B9AF9E" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${4 + i * 12} ${93 - i * 7}h14v4h-14Z`} fill="#9D978C" />
      ))}
      <path d="M8 70 82 26v28L8 98Z" fill="#A9BEE6" fillOpacity="0.55" stroke="#6F8DC8" strokeWidth="1" />
      <path d="M8 66 84 21" stroke="#5B6270" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M100 30h40v34h-40Z" fill="#F6F5F2" stroke="#C9C3B8" />
      <path d="M0 0h160v8H0Z" fill="#D8D2C6" />
    </svg>
  );
}

function ApprovalsTab({ s, on, p, cue }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = PORTAL_LABELS[s.lang];
  const ml = s.lang === "ml";
  const ap = PORTAL.approval;
  const co = CHANGE_ORDERS.find((x) => x.id === ap.id)!;
  const cur = s.cur;
  if (s.step === "done")
    return (
      <section className={cx(c.pCard, c.doneCard)} data-box="approval" style={{ ...rise(p, 0.04), ...ringFor(cue, "approval") }}>
        <span className={c.doneIcon}>
          <CircleCheck aria-hidden strokeWidth={2} />
        </span>
        <b className={c.doneTitle}>{ap.after}</b>
        <span className={c.doneSub}>
          {co.title} · {TODAY.short}, {TODAY.dubaiTime} your time
        </span>
        <div className={c.doneFacts}>
          <MoneyRow label="Contract now" strong value={amt(ap.totalAfter, cur)} />
          <MoneyRow label="Time" value={`+${ap.days} days`} />
          <MoneyRow label="Billed with" value={`${co.billedWith} stage`} />
        </div>
        <p className={c.doneNote}>
          <ShieldCheck aria-hidden strokeWidth={2} />
          {DEEPA.name} is told, and the change shows in your money tab now.
        </p>
      </section>
    );
  if (s.step === "otp") {
    const full = s.code.length === OTP;
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];
    return (
      <section className={cx(c.pCard, c.otpCard)} data-box="otp" style={{ ...rise(p, 0.04), ...ringFor(cue, "otp") }}>
        <span className={cx(c.todoIcon, c.iBlue)} style={{ alignSelf: "center" }}>
          <KeyRound aria-hidden strokeWidth={2} />
        </span>
        <b className={c.otpTitle}>Enter the {OTP}-digit code</b>
        <span className={c.otpSub}>
          Sent to {ap.otpSentTo} to approve {ap.id}, +{amt(ap.amount, cur)}
        </span>
        <div className={c.otpBoxes} aria-label={on ? `${s.code.length} of ${OTP} digits typed` : undefined}>
          {Array.from({ length: OTP }, (_, i) => (
            <span key={i} className={cx(c.otpBox, i === s.code.length && c.otpNow, i < s.code.length && c.otpFull)}>
              {s.code[i] ?? ""}
            </span>
          ))}
        </div>
        <span className={c.otpHint}>Sample: tap any {OTP} digits</span>
        <div className={c.keypad}>
          {keys.map((k, i) =>
            !k ? (
              <span key={i} />
            ) : on ? (
              <button key={i} type="button" className={c.key} onClick={() => on(k === "del" ? { type: "back" } : { type: "digit", d: k })} aria-label={k === "del" ? "Delete a digit" : k}>
                {k === "del" ? <Delete aria-hidden strokeWidth={2} /> : k}
              </button>
            ) : (
              <span key={i} className={c.key}>
                {k === "del" ? <Delete aria-hidden strokeWidth={2} /> : k}
              </span>
            ),
          )}
        </div>
        <div className={c.btnRow}>
          <Btn kind="ghost" onClick={on ? () => on({ type: "cancel" }) : undefined}>
            Back
          </Btn>
          <Btn kind={full ? "primary" : "soft"} icon={CircleCheck} onClick={on && full ? () => on({ type: "confirm" }) : undefined} id="confirmBtn" style={{ flex: 1, ...ringFor(cue, "confirmBtn") }}>
            <span className={ml ? c.ml : undefined}>{L.approve}</span> {ap.id}
          </Btn>
        </div>
      </section>
    );
  }
  return (
    <section className={c.pCard} data-box="approval" style={{ ...rise(p, 0.04), ...ringFor(cue, "approval") }}>
      <div className={c.apTop}>
        <Chip tone="amber">Waiting for you</Chip>
        <span className={c.apMeta}>
          {ap.id} · from {DEEPA.name} · {co.date.replace(/^Sent /, "")}
        </span>
      </div>
      <b className={c.apTitle}>{co.title}</b>
      <div className={c.apFigs}>
        <span>
          <span>Price</span>
          <b>+{amt(ap.amount, cur)}</b>
        </span>
        <span>
          <span>Time</span>
          <b>+{ap.days} days</b>
        </span>
      </div>
      <div className={c.apPics}>
        <span className={c.apPic}>
          <RailingDrawing />
          <span>
            <FileText aria-hidden strokeWidth={2} />
            Drawing
          </span>
        </span>
        <span className={c.apPic}>
          <RailingPhoto />
          <span>
            <Building2 aria-hidden strokeWidth={2} />
            Sample photo
          </span>
        </span>
      </div>
      <div className={c.apFacts}>
        <MoneyRow label="Contract now" value={amt(PORTAL.money.total, cur)} />
        <MoneyRow label="After this change" strong value={amt(ap.totalAfter, cur)} />
        <MoneyRow label="Billed with" value={`${co.billedWith} stage`} />
      </div>
      <p className={c.apNote}>
        <KeyRound aria-hidden strokeWidth={2} />
        You approve with a one-time code sent to {ap.otpSentTo}
      </p>
      <div className={c.btnRow}>
        <Btn kind="ghost" icon={MessageCircleQuestion} onClick={on ? () => on({ type: "ask" }) : undefined}>
          <span className={ml ? c.ml : undefined}>{L.ask}</span>
        </Btn>
        <Btn kind="primary" iconRight={ArrowRight} onClick={on ? () => on({ type: "approve" }) : undefined} id="approveBtn" style={{ flex: 1, ...ringFor(cue, "approveBtn") }}>
          <span className={ml ? c.ml : undefined}>{L.approve}</span>
        </Btn>
      </div>
    </section>
  );
}

function DocumentsTab({ s, on, p }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number }) {
  const receipts = PORTAL.documents.filter((d) => d.name.startsWith("Receipt"));
  const papers = PORTAL.documents.filter((d) => !d.name.startsWith("Receipt"));
  const paid = STAGES.filter((x) => x.status === "paid");
  const row = (d: (typeof PORTAL.documents)[number], i: number, receipt: boolean) => {
    const stage = receipt ? paid.find((x) => d.name.endsWith(x.name)) : undefined;
    const open = on ? () => on({ type: "doc", name: d.name }) : undefined;
    const body = (
      <>
        <span className={cx(c.docIcon, receipt && c.docReceipt)}>{receipt ? <ReceiptText aria-hidden strokeWidth={2} /> : <FileText aria-hidden strokeWidth={2} />}</span>
        <span className={c.docText}>
          <b>{d.name}</b>
          <span>{stage ? `${amt(stage.amount, s.cur)} · ${stage.note.toLowerCase()}` : `${d.kind} · shared by ${COMPANY.name}`}</span>
        </span>
        <Download className={c.chev} aria-hidden strokeWidth={2} />
      </>
    );
    return open ? (
      <button key={d.name} type="button" className={c.doc} onClick={open}>
        {body}
      </button>
    ) : (
      <span key={`${d.name}${i}`} className={c.doc}>
        {body}
      </span>
    );
  };
  return (
    <>
      <section className={c.pCard} style={rise(p, 0.04)}>
        <p className={c.cardTitle}>
          Papers <span>· {papers.length}</span>
        </p>
        <div className={c.docs}>{papers.map((d, i) => row(d, i, false))}</div>
      </section>
      <section className={c.pCard} style={rise(p, 0.08)}>
        <p className={c.cardTitle}>
          Receipts <span>· {receipts.length}</span>
        </p>
        <div className={c.docs}>{receipts.map((d, i) => row(d, i, true))}</div>
      </section>
    </>
  );
}

/* ———————————————— portal: the page ———————————————— */

export function ClientPortalPage({ p = 1, s = CLIENT_PORTAL_DEFAULT, on, cue }: ScreenProps<ClientPortalState, ClientPortalAction>) {
  const L = PORTAL_LABELS[s.lang];
  const ml = s.lang === "ml";
  const tabs = [
    { id: "home" as const, label: L.home, icon: House },
    { id: "live" as const, label: L.live, icon: Video },
    { id: "money" as const, label: L.money, icon: Wallet },
    { id: "approvals" as const, label: L.approvals, icon: KeyRound },
    { id: "documents" as const, label: L.documents, icon: FileText },
  ];
  const header = (
    <div className={c.pTop}>
      <span className={c.pBrand}>
        <span className={c.pMark} aria-hidden>
          <Building2 strokeWidth={2} />
        </span>
        {COMPANY.name}
      </span>
      <span className={c.pTopRight}>
        {ml && (
          <Chip small tone="amber" icon={Languages}>
            To be checked
          </Chip>
        )}
        <SampleBadge />
      </span>
    </div>
  );
  return (
    <PhoneShell header={header} time={TODAY.dubaiTime.replace(/\s*[ap]m$/i, "")} tabs={<PhoneTabs items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} label="Portal sections" />}>
      <div className={cx(c.pBody, ml && c.mlBody)}>
        <div className={c.pHead} data-box="title" style={{ ...rise(p, 0), ...ringFor(cue, "title") }}>
          <span className={c.pTitleBox}>
            <b className={c.pTitle}>{PORTAL.title}</b>
            <span className={c.pTimes}>
              <Clock aria-hidden strokeWidth={2} />
              {PORTAL.times.local} · {PORTAL.times.site}
            </span>
          </span>
          <span className={c.pSwitches} data-box="switches" style={ringFor(cue, "switches")}>
            <Pick
              label="Language"
              value={s.lang}
              ml="ml"
              items={[
                { id: "en", label: "EN" },
                { id: "ml", label: "മല" },
              ]}
              onPick={on ? (lang) => on({ type: "lang", lang }) : undefined}
            />
            <Pick
              label="Currency"
              value={s.cur}
              items={[
                { id: "INR", label: "₹" },
                { id: "AED", label: "AED" },
              ]}
              onPick={on ? (cur) => on({ type: "cur", cur }) : undefined}
            />
          </span>
        </div>
        {s.tab === "home" && <HomeTab s={s} on={on} p={p} cue={cue} />}
        {s.tab === "live" && <LiveTab s={s} on={on} p={p} cue={cue} />}
        {s.tab === "money" && <MoneyTab s={s} on={on} p={p} cue={cue} />}
        {s.tab === "approvals" && <ApprovalsTab s={s} on={on} p={p} cue={cue} />}
        {s.tab === "documents" && <DocumentsTab s={s} on={on} p={p} />}
      </div>
      <Toast show={!!s.toast}>
        <CircleCheck aria-hidden strokeWidth={2} />
        {s.toast}
      </Toast>
    </PhoneShell>
  );
}
