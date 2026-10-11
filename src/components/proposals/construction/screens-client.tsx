/**
 * Lintora's client-facing screens (docs/research/construction-2026-10-11/screens.md §3.7 and §3.16): Site cameras
 * (screen 7, the owner's and PM's laptop: the camera wall, a live view, the time-lapse, before and after, the privacy
 * panel, the viewing log and a client view switch) and the client portal (screen 16, Faisal K.'s phone in Dubai:
 * progress with stage photos, the live view, money paid and due, where the money went, a change order approved with
 * a one-time code, rupees or dirhams, English or Malayalam). Each exports its page, its state, its actions, its
 * default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 desk canvas, or 390 x 844).
 *
 * Pure and server-safe: no hooks, no clock, no randomness. Every figure comes from data.ts. Every camera picture is an
 * illustration (never footage): the villa's two front cameras draw a G+1 house built up to the time-lapse's day from
 * its own Gantt rows (VILLA_GANTT), the other cameras use the kit's CameraFeed art; the overlays are drawn here so no
 * label sits under 10.5 design pixels. "Play" runs a CSS film of 24 frames (stopped in print, the tour's stills and
 * reduced motion, where the last frame, today, shows). Add-ons carry the kit's AddOn tag where they show: live view
 * at each further site, the Dubai company and the Pay button (online payments). The villa is a lump-sum job, so
 * "where your money went" shows the value of work done by package, never the company's own costs (plan.md, PL1).
 */
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  Camera as CameraIcon,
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
  MapPin,
  MessageCircleQuestion,
  Palette,
  Pause,
  Play,
  ReceiptText,
  ScanEye,
  Send,
  ShieldCheck,
  Signpost,
  Sparkles,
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
  DRAFT_PHOTOS,
  FX,
  GANTT,
  HOURS,
  PORTAL,
  PORTAL_LABELS,
  PROJECTS,
  STAFF,
  STAGES,
  TIMELAPSE,
  TODAY,
  VIEW_LOG,
  VILLA,
  VILLA_BILLING,
  VILLA_GANTT,
  VILLA_PACKAGES,
  VILLA_SCHEDULE,
  toAedParts,
  type Camera,
  type ClientSees,
  type ProjectId,
} from "./data";
import { Avatar, CameraFeed } from "./art";
import { addDays, area, clamp01, clock, clock24, countUp, dayShort, daysBetween, easeOutCubic, inr, money, span, western } from "./format";
import { AddOn, Btn, Card, Chip, Page, PhoneShell, PhoneTabs, SampleBadge, Segmented, Switch, TONES, Toast, TopBar, cx, ringFor, rise, type Box, type ScreenProps } from "./kit";
import c from "./client.module.css";

/* ———————————————— shared ———————————————— */

const ANIL = STAFF.anil;
const DEEPA = STAFF.deepa;
const YEAR = TODAY.iso.slice(0, 4);
/** the site's clock as a camera prints it ("10:25") */
const NOW24 = clock24(TODAY.now);
const DAYS = TIMELAPSE.days;
const FAISAL = CLIENTS[PROJECTS[PORTAL.project as ProjectId].client];

/**
 * A part that scrolls inside the screen (its ref, in the viewer only). The site's smooth scroll takes the mouse wheel
 * for the page, so a part that really runs past its box is marked data-lenis-prevent and the wheel moves it; one
 * that fits is left alone and the page keeps its own scroll.
 */
const nestedScroll = (el: HTMLElement | null) => {
  if (el) el.toggleAttribute("data-lenis-prevent", el.scrollHeight > el.clientHeight + 1);
};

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
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Mon 26 Oct" (this year) → "2026-10-26" */
function isoOf(short: string): string {
  const [, d, m] = short.split(" ");
  return `${YEAR}-${String(MONTHS.indexOf(m) + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;
}
/** "8:00 am" → 480 */
function minsOf(t: string): number {
  const m = /(\d+):(\d+)\s*(am|pm)/.exec(t);
  if (!m) return 0;
  return ((+m[1] % 12) + (m[3] === "pm" ? 12 : 0)) * 60 + +m[2];
}

const camOf = (id: string): Camera => CAMERAS.find((x) => x.id === id) ?? CAMERAS[0];
const pidOf = (cam: Camera) => cam.project as ProjectId;
const placeOf = (cam: Camera) => PROJECTS[pidOf(cam)].place.split(",")[0];
const clientOf = (cam: Camera) => CLIENTS[PROJECTS[pidOf(cam)].client];
const LAPSE_CAM = camOf(TIMELAPSE.camera);
/** The before-and-after pair: the milestone named in TIMELAPSE.compare against today */
const BEFORE = TIMELAPSE.marks.find((m) => TIMELAPSE.compare.before.endsWith(m.date)) ?? TIMELAPSE.marks[2];

/* ———————————————— the villa's camera art (P-101, a G+1 house) ———————————————— */

/** Muted site colours, as the kit's camera art uses them (a camera sees dust and haze) */
const V = {
  concrete: "#B3AEA4",
  concreteLit: "#C3BEB4",
  slab: "#9D978C",
  slabEdge: "#C9C3B8",
  plaster: "#E2DDD2",
  plasterShade: "#CFC9BD",
  brick: "#A9634A",
  mortar: "#8E5039",
  opening: "#2C3442",
  frame: "#7A5634",
  void: "#3B4352",
  ply: "#C58B3C",
  rebar: "#6B4A2B",
  prop: "#6B7385",
  pole: "#8A7458",
  dirt: "#CDBFA6",
  dirtDark: "#B9A98C",
  pit: "#8F7E62",
  sand: "#D6BE8F",
  bag: "#E7E3DA",
  steel: "#4E5664",
  pants: "#2B3445",
  skin: "#A97352",
  vest: "#FF8A1E",
  vest2: "#D2E047",
  hat: "#FFB81C",
  palm: "#5E7D5A",
  palmFar: "#8FA88B",
  roof: "#B47A60",
  wallOld: "#E6DFD2",
  wall: "#D8CFC0",
  wallLow: "#C4B9A6",
} as const;

const g = (id: string) => VILLA_GANTT.find((x) => x.id === id) ?? VILLA_GANTT[0];
const G_FOUND = g("foundation");
const G_PLINTH = g("plinth");
const G_GF = g("gf");
const G_FF = g("ff");
const G_BRICK = g("brick");
const G_PLASTER = g("plaster");
/** Gantt days (Mon 2 Feb is 0) of the two slab casts and the ground floor plaster finishing (the portal's update) */
const GF_CAST = TIMELAPSE.marks[1].day - 1;
const FF_CAST = TIMELAPSE.marks[2].day - 1;
const GF_PLASTERED = daysBetween(GANTT.start, isoOf(PORTAL.timeline[0].date));

const f1 = (n: number) => Math.round(n * 10) / 10;
const GY = 146;
/** the main block's columns (left edges, 5 wide), the porch's column and end */
const COLS = [92, 129, 166, 203, 239];
const X0 = COLS[0];
const X1 = COLS[COLS.length - 1] + 5;
const PORCH = { col: 284, end: 290 };
/** floor and soffit of each storey; slabs are 5 thick */
const STOREYS = [
  { floor: 140, top: 110 },
  { floor: 105, top: 77 },
] as const;
type Opening = { x: number; y: number; w: number; h: number; door?: boolean };
const OPENINGS: readonly (readonly Opening[])[] = [
  [
    { x: 103, y: 118, w: 18, h: 14 },
    { x: 142, y: 115, w: 16, h: 25, door: true },
    { x: 176, y: 117, w: 22, h: 15 },
    { x: 214, y: 118, w: 18, h: 14 },
  ],
  [
    { x: 103, y: 85, w: 18, h: 13 },
    { x: 142, y: 82, w: 16, h: 23, door: true },
    { x: 176, y: 84, w: 22, h: 14 },
    { x: 214, y: 85, w: 18, h: 13 },
  ],
];

function person(k: string, x: number, y: number, s: number, vest: string = V.vest, arm = false): ReactNode {
  return (
    <g key={k}>
      <rect x={f1(x - 1.7 * s)} y={f1(y - 4.6 * s)} width={f1(1.4 * s)} height={f1(4.6 * s)} fill={V.pants} />
      <rect x={f1(x + 0.3 * s)} y={f1(y - 4.6 * s)} width={f1(1.4 * s)} height={f1(4.6 * s)} fill={V.pants} />
      <rect x={f1(x - 2.1 * s)} y={f1(y - 9.4 * s)} width={f1(4.2 * s)} height={f1(5.2 * s)} rx={f1(0.9 * s)} fill={vest} />
      <rect x={f1(x - 2.1 * s)} y={f1(y - 7 * s)} width={f1(4.2 * s)} height={f1(0.75 * s)} fill="#F4F4EE" />
      {arm && <path d={`M${f1(x + 1.8 * s)} ${f1(y - 8.6 * s)}L${f1(x + 3.6 * s)} ${f1(y - 11.6 * s)}`} stroke={vest} strokeWidth={f1(1.2 * s)} strokeLinecap="round" />}
      <circle cx={f1(x)} cy={f1(y - 10.9 * s)} r={f1(1.5 * s)} fill={V.skin} />
      <path d={`M${f1(x - 1.9 * s)} ${f1(y - 11.2 * s)}a${f1(1.9 * s)} ${f1(1.7 * s)} 0 0 1 ${f1(3.8 * s)} 0Z`} fill={V.hat} />
      <rect x={f1(x - 2.3 * s)} y={f1(y - 11.5 * s)} width={f1(4.6 * s)} height={f1(0.6 * s)} fill={V.hat} />
    </g>
  );
}

/** A coconut palm: a leaning trunk and a crown of fronds */
function palm(k: string, x: number, base: number, h: number, lean: number, color: string): ReactNode {
  const tx = x + lean;
  const ty = base - h;
  const fronds = [-150, -120, -85, -55, -25, 10, 35].map((a, i) => {
    const r = (a * Math.PI) / 180;
    const len = h * (0.34 + (i % 2) * 0.06);
    const ex = tx + Math.cos(r) * len;
    const ey = ty + Math.sin(r) * len * 0.55 + len * 0.32;
    const mx = tx + Math.cos(r) * len * 0.55;
    const my = ty + Math.sin(r) * len * 0.5 - 2;
    return `M${f1(tx)} ${f1(ty)}Q${f1(mx)} ${f1(my)} ${f1(ex)} ${f1(ey)}`;
  });
  return (
    <g key={k}>
      <path d={`M${f1(x)} ${base}Q${f1(x + lean * 0.2)} ${f1(base - h * 0.55)} ${f1(tx)} ${f1(ty)}`} stroke={color} strokeWidth={1.6} fill="none" />
      <path d={fronds.join("")} stroke={color} strokeWidth={1.9} strokeLinecap="round" fill="none" />
    </g>
  );
}

/** The villa on a Gantt day (Mon 2 Feb is 0): dug, footings, plinth, two storeys of frame, brick infill, plaster */
function villaHouse(d: number, uid: string): ReactNode[] {
  const out: ReactNode[] = [];
  const brickFill = `url(#${uid}b)`;
  const dig = span(d, G_FOUND.start, G_FOUND.start + 16);
  const footing = span(d, G_FOUND.start + 16, G_FOUND.end);
  const plinth = span(d, G_PLINTH.start, G_PLINTH.end);
  const casts = [GF_CAST, FF_CAST];
  const rises = [span(d, G_GF.start, GF_CAST - 18), span(d, G_FF.start, FF_CAST - 18)];
  const bricks = [span(d, G_BRICK.start, G_BRICK.start + 34), span(d, G_BRICK.start + 30, G_BRICK.end - 10)];
  const parapet = span(d, G_BRICK.end - 14, G_BRICK.end);
  const plaster = [span(d, G_PLASTER.start, GF_PLASTERED), span(d, GF_PLASTERED, G_PLASTER.end)];

  // excavation and footings, then the plinth beam
  if (d >= G_FOUND.start && plinth < 1) {
    COLS.concat(PORCH.col).forEach((x, i) => {
      const depth = 4 + 8 * dig;
      out.push(<rect key={`pit${i}`} x={x - 6} y={GY} width={17} height={f1(depth)} fill={V.pit} />);
      if (footing > 0) out.push(<rect key={`ft${i}`} x={x - 5} y={f1(GY + depth - 3 * footing)} width={15} height={f1(3 * footing)} fill={V.concrete} />);
    });
    if (dig < 1) out.push(<path key="spoil" d={`M${X1 + 18} ${GY}q14 -${f1(10 * dig + 2)} 30 0Z`} fill={V.dirtDark} />);
  }
  if (plinth > 0) out.push(<rect key="plinth" x={X0} y={GY - 6} width={f1((PORCH.end - X0) * plinth)} height={6} fill={V.concrete} />);

  STOREYS.forEach((st, si) => {
    const rise = rises[si];
    if (rise <= 0) return;
    const cols = si === 0 ? COLS.concat(PORCH.col) : COLS;
    const h = st.floor - st.top;
    const cast = d >= casts[si];
    const shutter = !cast && d >= casts[si] - 18;
    const props = d >= casts[si] - 18 && d < casts[si] + 24;
    const right = si === 0 ? PORCH.end : X1;
    // the bays behind the frame (shadow under the slab) once the slab is on
    if (cast) out.push(<rect key={`void${si}`} x={X0} y={st.top} width={X1 - X0} height={h} fill={V.void} opacity={0.62} />);
    if (cast && si === 0) out.push(<rect key="porchVoid" x={X1} y={st.top} width={PORCH.end - X1} height={h} fill={V.void} opacity={0.32} />);
    // brick infill, course by course, with the openings left in it
    const bk = bricks[si];
    if (bk > 0) {
      const hb = h * bk;
      out.push(<rect key={`bk${si}`} x={X0} y={f1(st.floor - hb)} width={X1 - X0} height={f1(hb)} fill={brickFill} />);
    }
    // the columns rising, starter bars on top until the slab is cast
    cols.forEach((x, i) => {
      const ch = h * rise;
      out.push(<rect key={`c${si}${i}`} x={x} y={f1(st.floor - ch)} width={5} height={f1(ch)} fill={V.concrete} />);
      out.push(<rect key={`cl${si}${i}`} x={x} y={f1(st.floor - ch)} width={1.4} height={f1(ch)} fill={V.concreteLit} />);
      if (!cast) out.push(<path key={`r${si}${i}`} d={`M${x + 1.2} ${f1(st.floor - ch)}v-6M${x + 3.8} ${f1(st.floor - ch)}v-6`} stroke={V.rebar} strokeWidth={0.7} />);
    });
    // props under the deck, the plywood shuttering before the cast, the slab after
    if (props)
      for (let x = X0 + 8; x < right - 3; x += 9) out.push(<rect key={`p${si}${x}`} x={x} y={st.top} width={0.8} height={h} fill={V.prop} opacity={0.9} />);
    if (shutter) out.push(<rect key={`sh${si}`} x={X0 - 2} y={st.top - 2} width={right - X0 + 4} height={3} fill={V.ply} />);
    if (cast) {
      out.push(<rect key={`s${si}`} x={X0 - 3} y={st.top - 5} width={right - X0 + 6} height={5} fill={V.slab} />);
      out.push(<rect key={`se${si}`} x={X0 - 3} y={st.top - 5} width={right - X0 + 6} height={1.2} fill={V.slabEdge} />);
    }
    // the plaster, left to right, over bricks, columns and the slab's edge
    const pl = plaster[si];
    if (pl > 0) {
      out.push(<rect key={`pl${si}`} x={X0 - 3} y={st.top - 5} width={f1((X1 - X0 + 6) * pl)} height={h + 5} fill={V.plaster} />);
      out.push(<rect key={`pls${si}`} x={X0 - 3} y={st.top - 5} width={f1((X1 - X0 + 6) * pl)} height={1.2} fill={V.plasterShade} />);
    }
    // openings and their sunshades, once the bricks reach them
    if (bk > 0)
      OPENINGS[si].forEach((o, i) => {
        const top = st.floor - h * bk;
        if (top >= o.y + o.h) return;
        const y = Math.max(o.y, top);
        const plastered = pl > 0 && o.x + o.w <= X0 - 3 + (X1 - X0 + 6) * pl;
        out.push(<rect key={`o${si}${i}`} x={o.x} y={f1(y)} width={o.w} height={f1(o.y + o.h - y)} fill={V.opening} />);
        if (plastered) out.push(<rect key={`ol${si}${i}`} x={o.x} y={o.y} width={o.w} height={o.h} fill="none" stroke={V.plasterShade} strokeWidth={0.9} />);
        if (o.door && d >= G_BRICK.end - 20) out.push(<rect key={`df${si}${i}`} x={o.x + 1} y={o.y + 1} width={o.w - 2} height={o.h - 1} fill="none" stroke={V.frame} strokeWidth={1.2} />);
        if (!o.door && top <= o.y - 3) out.push(<rect key={`ss${si}${i}`} x={o.x - 2.5} y={o.y - 3.2} width={o.w + 5} height={2} fill={plastered ? V.plasterShade : V.concrete} />);
      });
  });

  // the parapet and the stair room on the roof, the last of the brickwork
  if (parapet > 0) {
    const top = STOREYS[1].top - 5;
    out.push(<rect key="par" x={X0 - 3} y={f1(top - 6 * parapet)} width={X1 - X0 + 6} height={f1(6 * parapet)} fill={brickFill} />);
    out.push(<rect key="mum" x={98} y={f1(top - 22 * parapet)} width={30} height={f1(22 * parapet)} fill={brickFill} />);
    if (parapet >= 1) out.push(<rect key="mumS" x={96} y={top - 25} width={34} height={3} fill={V.slab} />);
    out.push(<rect key="mumD" x={116} y={top - 15} width={8} height={15} fill={V.opening} />);
  }
  return out;
}

/** The site around the house: palms and a neighbour's house behind, the earth, materials and people for the stage */
function villaSite(d: number, inFront: boolean): { back: ReactNode[]; front: ReactNode[] } {
  const back: ReactNode[] = [
    palm("pf1", 18, 118, 52, 6, V.palmFar),
    palm("pf2", 60, 112, 60, -5, V.palmFar),
    palm("pf3", 262, 110, 64, 7, V.palmFar),
    palm("pf4", 306, 116, 50, -4, V.palmFar),
    <path key="nh" d="M6 146V112h44v34Z" fill={V.wallOld} />,
    <path key="nhr" d="M2 113 28 96l26 17Z" fill={V.roof} />,
    <rect key="nhw" x={14} y={122} width={9} height={9} fill="#7C8696" />,
    <rect key="nhd" x={32} y={124} width={9} height={22} fill="#8C6A4E" />,
    <rect key="gr" x={0} y={GY} width={320} height={34} fill={V.dirt} />,
    <path key="gr2" d="M0 158q60 -6 120 -2t200 2v22H0Z" fill={V.dirtDark} opacity={0.45} />,
    palm("pn1", 300, GY + 2, 74, -9, V.palm),
  ];
  const front: ReactNode[] = [];
  const working = d >= G_FOUND.start;
  if (working) {
    front.push(<path key="sand" d="M14 166q14 -16 30 0Z" fill={V.sand} />);
    front.push(<rect key="bg1" x={258} y={160} width={9} height={4} rx={1} fill={V.bag} />, <rect key="bg2" x={267} y={160} width={9} height={4} rx={1} fill={V.bag} />, <rect key="bg3" x={262} y={156} width={9} height={4} rx={1} fill={V.bag} />);
  }
  if (d >= G_BRICK.start - 10 && d < G_BRICK.end) front.push(<rect key="bricks" x={50} y={158} width={22} height={7} fill={V.brick} />, <rect key="bricks2" x={53} y={154} width={16} height={4} fill={V.brick} />);
  // the scaffold for the brickwork and the plaster above the ground floor
  if (d >= G_BRICK.start + 30 && d < G_PLASTER.end) {
    const s: ReactNode[] = [];
    for (let x = X0 + 4; x <= X1 + 2; x += 19) s.push(<rect key={`sp${x}`} x={x} y={STOREYS[1].top - 10} width={1} height={GY - STOREYS[1].top + 10} fill={V.pole} />);
    [STOREYS[1].floor + 2, STOREYS[1].top + 12].forEach((y, i) => s.push(<rect key={`sl${i}`} x={X0} y={y} width={X1 - X0 + 4} height={1} fill={V.pole} />));
    front.push(<g key="scaf" opacity={0.85}>{s}</g>);
  }
  // a drum mixer for the casts and the plaster
  const mixing = Math.abs(d - GF_CAST) < 3 || Math.abs(d - FF_CAST) < 3 || (d >= G_PLASTER.start && d < G_PLASTER.end);
  if (mixing)
    front.push(
      <g key="mixer">
        <rect x={278} y={162} width={16} height={2} fill={V.steel} />
        <circle cx={283} cy={165} r={2} fill={V.steel} />
        <circle cx={292} cy={165} r={2} fill={V.steel} />
        <path d="M280 161l4 -9h9l3 9Z" fill="#D9682E" />
        <path d="M284 152h9" stroke="#8C3E17" strokeWidth={1.2} />
      </g>,
    );
  if (working) {
    const plastering = d >= G_PLASTER.start && d < G_PLASTER.end;
    front.push(person("w1", inFront ? 72 : 76, 164, 1.05, V.vest, true));
    front.push(person("w2", 238, 166, 1.1, V.vest2));
    if (plastering) front.push(person("w3", 150, STOREYS[1].floor + 1, 0.85, V.vest, true), person("w4", 196, STOREYS[1].floor + 1, 0.85, V.vest2, true));
    else if (d >= G_GF.start) front.push(person("w3", 170, STOREYS[0].top - 5, 0.85, V.vest));
  } else front.push(<path key="peg" d="M100 150v-6M240 150v-6" stroke={V.rebar} strokeWidth={1} />);
  return { back, front };
}

/**
 * The villa's camera art: "front" (Front, east face) or "gate" (the gate camera, the house behind the compound wall).
 * `uid` is the screen's own uid plus this picture's place on it, so no two pictures on a page share an SVG id (the
 * same screen is drawn in the hero, the viewer and the print sheets at once, and some of those copies are hidden).
 */
function VillaArt({ uid, view, day, zoom }: { uid: string; view: "front" | "gate"; day: number; zoom?: { x: number; y: number; k: number } }) {
  const d = Math.max(0, day - 1);
  const site = villaSite(d, view === "front");
  const house = villaHouse(d, uid);
  const scene = (
    <>
      {site.back}
      {house}
      {site.front}
    </>
  );
  const gate =
    view === "gate" ? (
      <g key="gateFg">
        <rect x={-4} y={152} width={128} height={30} fill={V.wall} />
        <rect x={-4} y={150} width={128} height={3} fill={V.wallLow} />
        <rect x={210} y={152} width={116} height={30} fill={V.wall} />
        <rect x={210} y={150} width={116} height={3} fill={V.wallLow} />
        <rect x={-4} y={170} width={128} height={12} fill={V.wallLow} opacity={0.6} />
        <rect x={210} y={170} width={116} height={12} fill={V.wallLow} opacity={0.6} />
        <rect x={118} y={140} width={8} height={42} fill={V.wallLow} />
        <rect x={204} y={140} width={8} height={42} fill={V.wallLow} />
        <g stroke={V.steel} strokeWidth={1.1}>
          <path d="M126 150h44M126 177h44" />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M${128 + i * 4} 150v27`} />
          ))}
        </g>
        {person("gw1", 186, 178, 1.9, V.vest, true)}
        {person("gw2", 152, 176, 1.7, V.vest2)}
      </g>
    ) : null;
  const inner = view === "gate" ? <g transform={`translate(170 132) scale(0.72) translate(-170 ${-GY})`}>{scene}</g> : scene;
  const body = zoom ? <g transform={`translate(160 90) scale(${zoom.k}) translate(${-zoom.x} ${-zoom.y})`}>{inner}</g> : inner;
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={c.artSvg} aria-hidden focusable={false}>
      <defs>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9D8F0" />
          <stop offset="1" stopColor="#EEF2F2" />
        </linearGradient>
        <pattern id={`${uid}b`} width="6" height="3" patternUnits="userSpaceOnUse">
          <rect width="6" height="3" fill={V.brick} />
          <path d="M0 2.6h6M3 0v2.6" stroke={V.mortar} strokeWidth="0.5" />
        </pattern>
        <pattern id={`${uid}l`} width="4" height="3" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#0E1726" opacity="0.05" />
        </pattern>
        <radialGradient id={`${uid}v`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#0E1726" stopOpacity="0" />
          <stop offset="1" stopColor="#0E1726" stopOpacity="0.3" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${uid}s)`} />
      {body}
      {gate}
      {!zoom && (
        <>
          <rect width="320" height="180" fill="#5B6270" opacity="0.05" />
          <rect width="320" height="180" fill={`url(#${uid}l)`} />
          <rect width="320" height="180" fill={`url(#${uid}v)`} />
        </>
      )}
    </svg>
  );
}

/* ———————————————— a camera picture with its overlays ———————————————— */

/** The villa's cameras that the house art draws (the terrace camera keeps the kit's overhead slab) */
const VILLA_VIEW: Readonly<Record<string, "front" | "gate">> = { "CAM-1": "gate", "CAM-2": "front" };
/** How far the kit's camera art is built today at the other sites (an art hint, not a figure) */
const ART: Record<ProjectId, number> = { "P-101": 0.87, "P-102": 0.5, "P-103": 0, "P-104": 0.66 };

/** The camera's picture alone: the villa art for P-101's front cameras, the kit's art for the rest */
function CamArt({ uid, cam, day = DAYS, offline }: { uid: string; cam: Camera; day?: number; offline?: boolean }) {
  const view = VILLA_VIEW[cam.id];
  if (view) return <VillaArt uid={uid} view={view} day={day} />;
  return <CameraFeed name="" seed={cam.seed} progress={ART[pidOf(cam)]} live={false} sample={false} offline={offline} label="" />;
}

type FeedSize = "big" | "tile" | "thumb";

/**
 * A camera picture in a 16:9 box with its overlays: LIVE (or a day tag), the camera's name and "Sample" on top, the
 * site and a clock below. The overlays are drawn here (at 10.5 design px and up), so they stay readable when scaled.
 */
function Feed({
  uid,
  cam,
  day = DAYS,
  live = true,
  name,
  sample = true,
  project,
  time,
  offline,
  size = "big",
  label,
  children,
}: {
  /** the screen's uid and this picture's place on it (the art's SVG ids) */
  uid: string;
  cam: Camera;
  day?: number;
  live?: boolean | string;
  name?: string;
  sample?: boolean;
  project?: string;
  time?: string;
  offline?: boolean;
  size?: FeedSize;
  label: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx(c.feed, size !== "big" && c.feedSmall)} role="img" aria-label={label}>
      {children ?? <CamArt uid={uid} cam={cam} day={day} offline={offline} />}
      {offline && VILLA_VIEW[cam.id] && <span className={c.dim} aria-hidden />}
      <span className={c.fTop} aria-hidden>
        {live && !offline && (
          <span className={cx(c.pill, c.pLive, typeof live === "string" && c.pTag)}>
            <i />
            {live === true ? "LIVE" : live}
          </span>
        )}
        {name && <span className={cx(c.pill, c.pName)}>{name}</span>}
        {sample && <span className={cx(c.pill, c.pSample)}>Sample</span>}
      </span>
      {(project || time) && (
        <span className={c.fBottom} aria-hidden>
          {project && <span className={cx(c.pill, c.pName)}>{project}</span>}
          {time && <span className={cx(c.pill, c.pTime)}>{time}</span>}
        </span>
      )}
    </div>
  );
}

/** The time-lapse film: 24 frames of the villa's front camera from day 1 to today, each shown in turn by CSS */
const FILM_FRAMES = 24;
const filmDay = (i: number) => Math.round(1 + (i * (DAYS - 1)) / (FILM_FRAMES - 1));
function FilmFrames({ uid, withTags = true }: { uid: string; withTags?: boolean }) {
  const dur = TIMELAPSE.seconds;
  return (
    <span className={c.film} aria-hidden>
      {Array.from({ length: FILM_FRAMES }, (_, i) => {
        const day = filmDay(i);
        return (
          <span key={i} className={cx(c.frame, i === FILM_FRAMES - 1 && c.frameLast)} style={{ animationDuration: `${dur}s`, animationDelay: `${((i / FILM_FRAMES - 1) * dur).toFixed(3)}s` }}>
            <VillaArt uid={`${uid}f${i}`} view="front" day={day} />
            {withTags && (
              <span className={c.fTop}>
                <span className={cx(c.pill, c.pLive, c.pTag)}>
                  <i />
                  Day {day}
                </span>
              </span>
            )}
            {withTags && (
              <span className={c.fBottom}>
                <span />
                <span className={cx(c.pill, c.pTime)}>{dayLabel(day)}</span>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}

/* ═══════════════════════════════ 7. Site cameras ═══════════════════════════════ */

export type CameraMode = "live" | "timelapse" | "compare";
/** A short message after an action: what was done, or why not */
export type Note = { text: string; icon: "ok" | "send" | "info" | "snap" };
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
  toast: Note | null;
};
export type CamerasAction =
  | { type: "cam"; id: string }
  | { type: "mode"; mode: CameraMode }
  | { type: "day"; day: number }
  | { type: "step"; dir: 1 | -1 }
  | { type: "play" }
  | { type: "split"; at: number }
  | { type: "view"; view: CamerasState["view"] }
  | { type: "access"; id: string; to: ClientSees }
  | { type: "snap" }
  | { type: "send" };

export const CAMERAS_DEFAULT: CamerasState = { cam: TIMELAPSE.camera, mode: "live", day: DAYS, playing: false, split: 0.5, view: "staff", access: {}, toast: null };

/** The scrubber's stops: day 1, each milestone, today */
const STOPS = [1, ...TIMELAPSE.marks.map((m) => m.day), DAYS];
const accessOf = (s: CamerasState, cam: Camera): ClientSees => s.access[cam.id] ?? cam.clientSees;
const ACCESS_WORD: Record<ClientSees, string> = { Live: "live", "Time-lapse only": "time-lapse only", Off: "off" };
/** the wall's short form, so a tile's one line fits */
const ACCESS_TILE: Record<ClientSees, string> = { Live: "live", "Time-lapse only": "time-lapse", Off: "off" };
/** a camera's site time when a snapshot is taken: "10:25 am" */
const GPS = DRAFT_PHOTOS.gps;

export function camerasReduce(s: CamerasState, a: CamerasAction): CamerasState {
  switch (a.type) {
    case "cam":
      // the time-lapse is the villa's front camera's; picking another camera goes back to its live view
      return { ...s, cam: a.id, mode: a.id === TIMELAPSE.camera ? s.mode : "live", playing: false, toast: null };
    case "mode": {
      if (a.mode === "live") return { ...s, mode: "live", playing: false, toast: null };
      const moved = s.cam !== TIMELAPSE.camera;
      return {
        ...s,
        mode: a.mode,
        cam: TIMELAPSE.camera,
        playing: false,
        toast: moved ? { text: `This sample has one time-lapse: ${LAPSE_CAM.name}, ${LAPSE_CAM.project}`, icon: "info" } : null,
      };
    }
    case "day":
      return { ...s, day: Math.max(1, Math.min(DAYS, Math.round(a.day))), playing: false };
    case "step": {
      const next = a.dir > 0 ? STOPS.find((d) => d > s.day) : [...STOPS].reverse().find((d) => d < s.day);
      return { ...s, day: next ?? s.day, playing: false };
    }
    case "play":
      return { ...s, playing: !s.playing, day: s.playing ? s.day : DAYS, toast: null };
    case "split":
      return { ...s, split: Math.round(Math.max(0.1, Math.min(0.9, a.at)) * 100) / 100 };
    case "view":
      return a.view === s.view ? s : { ...s, view: a.view, toast: null };
    case "access": {
      const cam = camOf(a.id);
      const who = clientOf(cam).name;
      const text =
        a.to === "Off" ? `${who} can no longer see ${cam.name}, ${cam.project}` : a.to === "Live" ? `${who} can now watch ${cam.name} live` : `${who} now sees only the time-lapse of ${cam.name}`;
      return { ...s, access: { ...s.access, [a.id]: a.to }, toast: { text, icon: "ok" } };
    }
    case "snap": {
      const cam = camOf(s.cam);
      if (!cam.online) return { ...s, toast: { text: `${cam.name}, ${cam.project} is offline: no picture to save`, icon: "info" } };
      return { ...s, toast: { text: `Snapshot saved to today's report: ${TODAY.time}, ${GPS}, ${ANIL.initials}`, icon: "snap" } };
    }
    case "send": {
      const cam = camOf(s.mode === "live" ? s.cam : TIMELAPSE.camera);
      const pr = PROJECTS[pidOf(cam)];
      const who = clientOf(cam).name;
      if (accessOf(s, cam) === "Off") return { ...s, toast: { text: `Client can see is off for ${cam.name}. Turn it on first.`, icon: "info" } };
      const what = s.mode === "live" ? "The live view link" : s.mode === "timelapse" ? "The time-lapse" : "Before and after";
      return { ...s, toast: { text: `${what} waits for ${pr.pm} to approve, then goes to ${who}`, icon: "send" } };
    }
  }
}

/** Camera targets on the 1280 x 760 canvas (measured from the DOM in the viewer, 11 Oct 2026; the scrubber in time-lapse) */
export const CAMERAS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  viewSwitch: { x: 841, y: 27, w: 221, h: 34 },
  wall: { x: 224, y: 84, w: 1040, h: 188 },
  "t-CAM-1": { x: 242, y: 147, w: 131, h: 112 },
  "t-CAM-2": { x: 381, y: 147, w: 131, h: 112 },
  "t-CAM-3": { x: 520, y: 147, w: 131, h: 112 },
  "t-CAM-4": { x: 679, y: 147, w: 131, h: 112 },
  "t-CAM-5": { x: 817, y: 147, w: 131, h: 112 },
  "t-CAM-6": { x: 956, y: 147, w: 131, h: 112 },
  "t-CAM-7": { x: 1115, y: 147, w: 131, h: 112 },
  player: { x: 224, y: 284, w: 630, h: 464 },
  modes: { x: 529, y: 300, w: 307, h: 30 },
  video: { x: 242, y: 348, w: 594, h: 334 },
  controls: { x: 242, y: 694, w: 594, h: 44 },
  scrubber: { x: 292, y: 694, w: 391, h: 46 },
  mainBtn: { x: 726, y: 698, w: 110, h: 36 },
  privacy: { x: 866, y: 284, w: 398, h: 464 },
  access: { x: 884, y: 348, w: 362, h: 88 },
  log: { x: 884, y: 609, w: 362, h: 127 },
};

/* ———————————————— cameras: the wall ———————————————— */

/** The sites with cameras, in the wall's order (P-103 has none: it is inside a family's home) */
const GROUPS = CAMERAS.reduce<ProjectId[]>((acc, x) => (acc.includes(pidOf(x)) ? acc : [...acc, pidOf(x)]), []);
const ACCESS_ICON: Record<ClientSees, LucideIcon> = { Live: Eye, "Time-lapse only": Hourglass, Off: EyeOff };
/** P-104 belongs to the second company (Sample Builders LLC, Dubai): an add-on of its own */
const DUBAI_PROJECT: ProjectId = "P-104";

/** What the client view shows for a camera: his own project's access, or "other" for another client's project */
function clientSees(s: CamerasState, cam: Camera): ClientSees | "other" {
  return cam.project === PORTAL.project ? accessOf(s, cam) : "other";
}

function WallTile({ uid, cam, s, on, cue, col }: { uid: string; cam: Camera; s: CamerasState; on?: (a: CamerasAction) => void; cue?: ScreenProps["cue"]; col: number }) {
  const chosen = s.cam === cam.id;
  const acc = accessOf(s, cam);
  const vis = s.view === "client" ? clientSees(s, cam) : null;
  const hidden = vis === "other" || vis === "Off";
  const AccI = ACCESS_ICON[acc];
  const pick = on ? () => on({ type: "cam", id: cam.id }) : undefined;
  const body = (
    <>
      <span className={cx(c.tileFeed, chosen && c.tileFeedOn)}>
        <Feed uid={`${uid}-t${cam.id}`} cam={cam} size="tile" offline={!cam.online} label={`Sample camera view, an illustration: ${cam.name}, ${cam.project}`} />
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
          Client: {ACCESS_TILE[acc]}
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
  const name = `${cam.name}, ${cam.project}, client ${ACCESS_WORD[acc]}${cam.online ? "" : `, offline since ${cam.offlineSince}`}`;
  return pick ? (
    <button type="button" className={cx(c.tile, chosen && c.tileOn)} onClick={pick} aria-pressed={chosen} aria-label={name} data-box={`t-${cam.id}`} style={style}>
      {body}
    </button>
  ) : (
    <div className={cx(c.tile, chosen && c.tileOn)} data-box={`t-${cam.id}`} style={style}>
      {body}
    </div>
  );
}

function Wall({ uid, s, on, p, cue }: { uid: string; s: CamerasState; on?: (a: CamerasAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const sizes = GROUPS.map((gr) => CAMERAS.filter((x) => x.project === gr).length);
  const cols = sizes.map((n) => `repeat(${n}, minmax(0, 1fr))`).join(" calc(var(--cku) * 12) ");
  let col = 1;
  const cells: ReactNode[] = [];
  GROUPS.forEach((gr, gi) => {
    const pr = PROJECTS[gr];
    const core = gr === CAMERA_RULES.coreSite;
    const n = sizes[gi];
    const live = CAMERAS.filter((x) => x.project === gr && x.online).length;
    cells.push(
      <div key={`h-${gr}`} className={c.groupHead} style={{ gridColumn: `${col} / span ${n}`, gridRow: 1 }}>
        <span className={c.groupLine}>
          <b>{gr}</b>
          <span className={c.groupPlace}>{pr.place.split(",")[0]}</span>
          {n > 1 && (
            <span className={c.groupCount}>
              {live} of {n} live
            </span>
          )}
        </span>
        <span className={c.groupLine}>
          {core ? (
            <span className={c.groupNote}>
              <CircleCheck aria-hidden strokeWidth={2} />
              Live view in the core
            </span>
          ) : (
            <>
              <AddOn />
              <span className={c.groupNote}>{gr === DUBAI_PROJECT ? "Dubai LLC" : "Live view at a further site"}</span>
            </>
          )}
        </span>
      </div>,
    );
    CAMERAS.filter((x) => x.project === gr).forEach((cam, i) => cells.push(<WallTile key={cam.id} uid={uid} cam={cam} s={s} on={on} cue={cue} col={col + i} />));
    col += n;
    if (gi < GROUPS.length - 1) {
      cells.push(<i key={`d-${gr}`} className={c.groupRule} style={{ gridColumn: col, gridRow: "1 / span 2" }} aria-hidden />);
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

function Fact({ icon: I, title, text, tone }: { icon: LucideIcon; title: ReactNode; text?: ReactNode; tone?: "red" }) {
  return (
    <span className={cx(c.fact, tone === "red" && c.factRed)}>
      <span className={c.factIcon}>
        <I aria-hidden strokeWidth={2} />
      </span>
      <span className={c.factText}>
        <b>{title}</b>
        {text && <span>{text}</span>}
      </span>
    </span>
  );
}

/** A pointer drag on a strip: the fraction across it, on press and while the button is held */
function dragAt(fn: (at: number) => void) {
  const at = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    fn(clamp01((e.clientX - r.left) / r.width));
  };
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      at(e);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (e.buttons & 1) at(e);
    },
  };
}

function Scrubber({ day, playing, on }: { day: number; playing: boolean; on?: (a: CamerasAction) => void }) {
  const frac = (day - 1) / (DAYS - 1);
  const at = (d: number) => `${(((d - 1) / (DAYS - 1)) * 100).toFixed(2)}%`;
  const keys = on
    ? (e: KeyboardEvent<HTMLDivElement>) => {
        const d = e.key === "ArrowRight" ? 7 : e.key === "ArrowLeft" ? -7 : 0;
        if (e.key === "PageUp" || e.key === "PageDown") {
          e.preventDefault();
          on({ type: "step", dir: e.key === "PageUp" ? 1 : -1 });
          return;
        }
        if (!d) return;
        e.preventDefault();
        on({ type: "day", day: day + d });
      }
    : undefined;
  const drag = on ? dragAt((x) => on({ type: "day", day: 1 + x * (DAYS - 1) })) : undefined;
  return (
    <div className={c.scrub} data-box="scrubber">
      <div className={c.track}>
        <div
          className={cx(c.rail, on && c.railLive)}
          {...drag}
          onKeyDown={keys}
          role={on ? "slider" : undefined}
          tabIndex={on ? 0 : undefined}
          aria-label={on ? "Time-lapse day" : undefined}
          aria-valuemin={on ? 1 : undefined}
          aria-valuemax={on ? DAYS : undefined}
          aria-valuenow={on ? day : undefined}
          aria-valuetext={on ? `Day ${day}, ${dayLabel(day)}` : undefined}
        >
          <i className={c.railBg} />
          <i className={cx(c.railFill, playing && c.railPlay)} style={{ width: playing ? undefined : `${(frac * 100).toFixed(2)}%`, animationDuration: `${TIMELAPSE.seconds}s` }} />
          {TIMELAPSE.marks.map((m) => (
            <i key={m.label} className={cx(c.mark, (playing || m.day <= day) && c.markDone)} style={{ left: at(m.day) }} />
          ))}
          <i className={cx(c.head, playing && c.headPlay)} style={{ left: playing ? undefined : `${(frac * 100).toFixed(2)}%`, animationDuration: `${TIMELAPSE.seconds}s` }} />
        </div>
        <div className={c.markLabels}>
          {TIMELAPSE.marks.map((m, i) => {
            const last = i === TIMELAPSE.marks.length - 1;
            const lab = (
              <>
                <b>{m.label}</b>
                <span>{m.date}</span>
              </>
            );
            const st: CSSProperties = last ? { right: 0 } : { left: at(m.day) };
            return on ? (
              <button key={m.label} type="button" className={cx(c.markLabel, last && c.markLast)} style={st} onClick={() => on({ type: "day", day: m.day })} aria-label={`Go to ${m.label}, ${m.date}`}>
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
    </div>
  );
}

function Compare({ uid, split, on, cue }: { uid: string; split: number; on?: (a: CamerasAction) => void; cue?: ScreenProps["cue"] }) {
  const at = cue?.k?.split ?? split;
  const keys = on
    ? (e: KeyboardEvent<HTMLDivElement>) => {
        const d = e.key === "ArrowRight" ? 0.05 : e.key === "ArrowLeft" ? -0.05 : 0;
        if (!d) return;
        e.preventDefault();
        on({ type: "split", at: split + d });
      }
    : undefined;
  const drag = on ? dragAt((x) => on({ type: "split", at: x })) : undefined;
  return (
    // data-drag: a drag that starts on the picture moves the line; the viewer's swipe to the next screen leaves it alone
    <div className={cx(c.compare, on && c.compareLive)} data-drag="" {...drag}>
      <Feed uid={`${uid}-now`} cam={LAPSE_CAM} live={false} sample={false} label={`Sample camera view, an illustration: ${LAPSE_CAM.name} today`} />
      <div className={c.before} style={{ clipPath: `inset(0 ${((1 - at) * 100).toFixed(1)}% 0 0)` }}>
        <Feed uid={`${uid}-then`} cam={LAPSE_CAM} day={BEFORE.day} live={false} sample={false} label={`Sample camera view, an illustration: ${LAPSE_CAM.name} on ${TIMELAPSE.compare.before}`} />
      </div>
      <span className={cx(c.pill, c.cmpTag)} style={{ left: "calc(var(--cku) * 10)" }}>
        {TIMELAPSE.compare.before}
      </span>
      <span className={cx(c.pill, c.cmpTag)} style={{ right: "calc(var(--cku) * 10)" }}>
        {TIMELAPSE.compare.after}
      </span>
      <span className={cx(c.pill, c.pSample, c.cmpSample)}>Sample</span>
      <div
        className={c.divider}
        style={{ left: `${(at * 100).toFixed(1)}%` }}
        role={on ? "slider" : undefined}
        tabIndex={on ? 0 : undefined}
        aria-label={on ? "Before and after line" : undefined}
        aria-valuemin={on ? 10 : undefined}
        aria-valuemax={on ? 90 : undefined}
        aria-valuenow={on ? Math.round(split * 100) : undefined}
        onKeyDown={keys}
      >
        <span className={c.knob}>
          <ChevronsLeftRight aria-hidden strokeWidth={2.2} />
        </span>
      </div>
    </div>
  );
}

const AUDIO = CAMERA_PRIVACY.audio.replace(/\s*\(locked\)$/i, "");

function Player({ uid, s, on, p, cue }: { uid: string; s: CamerasState; on?: (a: CamerasAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const cam = s.mode === "live" ? camOf(s.cam) : LAPSE_CAM;
  const lapseCue = cue?.k?.lapse;
  const day = lapseCue !== undefined ? Math.round(1 + clamp01(lapseCue) * (DAYS - 1)) : s.day;
  const playing = s.playing && lapseCue === undefined;
  // the tour steps the film's days itself (the "lapse" cue), so the picture is a day's frame; when its state is
  // playing, the controls say so: no big Play glyph over the picture, and Pause on the button (the review, TOUR-3)
  const stepped = s.playing && lapseCue !== undefined;
  const client = s.view === "client";
  const vis = client ? clientSees(s, cam) : null;
  const viewer = client ? `Viewed by ${FAISAL.name} · ${NOW24}` : CAMERA_PRIVACY.viewer;
  const pr = PROJECTS[pidOf(cam)];
  const where = `${cam.project} · ${placeOf(cam)}`;
  const modes = [
    { id: "live" as const, label: "Live", icon: Video },
    { id: "timelapse" as const, label: "Time-lapse", icon: Film },
    { id: "compare" as const, label: "Before and after", icon: ChevronsLeftRight },
  ];
  const sub =
    s.mode === "live"
      ? `${pr.name} · ${cam.id}`
      : s.mode === "timelapse"
        ? `${TIMELAPSE.from} to today · ${DAYS} days in ${TIMELAPSE.label}`
        : `${TIMELAPSE.compare.before} against today · drag the line`;

  // what the client may see here (client view only)
  const block =
    vis === "other"
      ? { t: `${FAISAL.name} cannot see this camera`, x: `It is on ${cam.project}, another client's project. ${CAMERA_RULES.ownProject}.` }
      : vis === "Off"
        ? { t: `${FAISAL.name} cannot see this camera`, x: `${cam.reason ?? "Client can see is off"}. Turn it on in the privacy panel.` }
        : vis === "Time-lapse only" && s.mode === "live"
          ? { t: `${FAISAL.name} sees the time-lapse only`, x: `${cam.reason ?? "Live view is off for the client"}, so live view stays staff only.` }
          : null;

  let stage: ReactNode;
  if (block) stage = <Blocked title={block.t} text={block.x} />;
  else if (s.mode === "live")
    stage = (
      <Feed
        uid={`${uid}-live`}
        cam={cam}
        name={cam.name}
        project={where}
        time={cam.online ? viewer : undefined}
        offline={!cam.online}
        label={`Sample camera view, an illustration: ${cam.name}, ${cam.project}${cam.online ? ", live" : ", offline"}`}
      />
    );
  else if (s.mode === "timelapse")
    stage = playing ? (
      <Feed uid={`${uid}-film`} cam={cam} live={false} project={where} label={`Sample time-lapse, an illustration: ${cam.name}, ${TIMELAPSE.from} to today`}>
        <FilmFrames uid={`${uid}-film`} />
      </Feed>
    ) : (
      <>
        <Feed uid={`${uid}-lapse`} cam={cam} day={day} live={`Day ${day}`} name={cam.name} project={where} time={dayLabel(day)} label={`Sample time-lapse, an illustration: ${cam.name} on ${dayLabel(day)}`} />
        {stepped ? null : on ? (
          <button type="button" className={c.bigPlay} onClick={() => on({ type: "play" })} aria-label={`Play the time-lapse, ${TIMELAPSE.label}`}>
            <Play aria-hidden strokeWidth={2} />
          </button>
        ) : (
          <span className={c.bigPlay} aria-hidden>
            <Play strokeWidth={2} />
          </span>
        )}
      </>
    );
  else stage = <Compare uid={uid} split={s.split} on={on} cue={cue} />;

  // the footer: the mode's own controls on the left, the screen's one main action on the right
  let left: ReactNode;
  if (block) left = <Fact icon={Info} title={client ? `As ${FAISAL.name} sees it` : "Staff only"} text="Change it in the privacy panel on the right" />;
  else if (s.mode === "live")
    left = cam.online ? (
      <>
        <Fact icon={VolumeX} title={AUDIO} text="Locked on every camera" />
        <Fact icon={Timer} title={`Stops after ${CAMERA_PRIVACY.stopsAfter} minutes`} text="without a touch" />
      </>
    ) : (
      <Fact icon={WifiOff} tone="red" title={`Offline since ${CAMERA_OFFLINE.since}`} text={`Site in-charge told at ${CAMERA_OFFLINE.told} (AR-28)`} />
    );
  else if (s.mode === "timelapse")
    left = (
      <>
        <Btn kind="dark" small icon={playing || stepped ? Pause : Play} onClick={on ? () => on({ type: "play" }) : undefined} id="play" label={playing || stepped ? "Pause" : `Play, ${TIMELAPSE.label}`} style={{ width: "calc(var(--cku) * 32)", padding: 0 }} />
        <Scrubber day={day} playing={playing} on={on} />
      </>
    );
  else
    left = (
      <span className={c.cmpBar}>
        <span className={c.cmpSide}>
          <b>{TIMELAPSE.compare.before}</b>
          <span>
            {BEFORE.label} cast · day {BEFORE.day}
          </span>
        </span>
        <ChevronsLeftRight className={c.cmpIcon} aria-hidden strokeWidth={2} />
        <span className={c.cmpSide}>
          <b>{TIMELAPSE.compare.after}</b>
          <span>
            Day {DAYS} · {dayLabel(DAYS)}
          </span>
        </span>
      </span>
    );
  const snap = s.mode === "live";
  const main = (
    <Btn
      kind="primary"
      icon={snap ? CameraIcon : Send}
      onClick={on ? () => on({ type: snap ? "snap" : "send" }) : undefined}
      id="mainBtn"
      style={{ marginLeft: "auto", ...ringFor(cue, "mainBtn") }}
    >
      {snap ? "Snapshot" : "Send to client"}
    </Btn>
  );

  return (
    <Card
      className={c.player}
      id="player"
      title={
        <span className={c.playerTitle}>
          {cam.name}
          {client && (
            <Chip tone="blue" small>
              As {FAISAL.name} sees it
            </Chip>
          )}
        </span>
      }
      sub={sub}
      action={<Segmented label="Live or time-lapse" id="modes" small value={s.mode} items={modes} onChange={on ? (mode) => on({ type: "mode", mode }) : undefined} style={ringFor(cue, "modes")} />}
      style={{ ...rise(p, 0.06), ...ringFor(cue, "player") }}
    >
      <div className={c.stage} data-box="video" style={ringFor(cue, "video")}>
        {stage}
        <span className={c.toastBox}>
          <Toast show={!!s.toast} style={{ bottom: "calc(var(--cku) * 40)" }}>
            {s.toast && <NoteIcon icon={s.toast.icon} />}
            {s.toast?.text}
          </Toast>
        </span>
      </div>
      <div className={c.controls} data-box={s.mode === "timelapse" ? undefined : "controls"} style={s.mode === "timelapse" ? ringFor(cue, "scrubber") : ringFor(cue, "controls")}>
        {left}
        {main}
      </div>
    </Card>
  );
}

function NoteIcon({ icon }: { icon: Note["icon"] }) {
  const I = icon === "send" ? Send : icon === "info" ? Info : icon === "snap" ? CameraIcon : CircleCheck;
  return <I aria-hidden strokeWidth={2} />;
}

/* ———————————————— cameras: privacy and the viewing log ———————————————— */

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

/** Who a viewing log name is: a staff role or the client's line */
function roleOf(name: string): string {
  const st = Object.values(STAFF).find((x) => x.name === name);
  if (st) return st.role.replace(/^Project manager/, "PM");
  const cl = Object.values(CLIENTS).find((x) => x.name === name);
  return cl ? cl.role.replace(/ \(.*\)$/, "") : "";
}

/** The viewing log always has room for this many rows (today's longest list), so the card never changes shape */
const LOG_ROWS = VIEW_LOG.length;

/**
 * Today's viewing log for a camera's project. VIEW_LOG names people, not cameras: each viewer's role names their
 * project (the PM and the client of P-101), so they are listed under that project's cameras only; the person at this
 * screen ("Now") is watching the camera that is picked, and nobody watches a camera with no signal.
 */
const viewsOf = (cam: Camera) => VIEW_LOG.filter((v) => (v.mins ? roleOf(v.who).includes(cam.project) : cam.online));

function SidePanel({ s, on, p, cue }: { s: CamerasState; on?: (a: CamerasAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const cam = s.mode === "live" ? camOf(s.cam) : LAPSE_CAM;
  const acc = accessOf(s, cam);
  const client = clientOf(cam);
  const views = viewsOf(cam);
  const toggle = on ? () => on({ type: "access", id: cam.id, to: acc === "Off" ? (cam.reason ? "Time-lapse only" : "Live") : "Off" }) : undefined;
  const warn = !!cam.reason && acc === "Live";
  return (
    <Card title="Privacy" sub={`${cam.name} · ${cam.project} · client ${client.name}`} id="privacy" className={c.side} style={{ ...rise(p, 0.1), ...ringFor(cue, "privacy") }}>
      <div className={c.access} data-box="access" style={ringFor(cue, "access")}>
        <div className={c.accessTop}>
          <span className={c.accessLabel}>
            <b>Client can see</b>
            <span>{acc === "Off" ? "Off: staff only" : `${client.name}, ${CAMERA_PRIVACY.clientHours}`}</span>
          </span>
          <Switch on={acc !== "Off"} label={`Client can see ${cam.name}`} onToggle={toggle} />
        </div>
        <Segmented
          small
          label="What the client sees"
          value={acc === "Off" ? ("Off" as ClientSees) : acc}
          items={[
            { id: "Live" as ClientSees, label: "Live view", icon: Eye },
            { id: "Time-lapse only" as ClientSees, label: "Time-lapse only", icon: Hourglass },
          ]}
          onChange={on && acc !== "Off" ? (to) => on({ type: "access", id: cam.id, to }) : undefined}
          style={{ width: "100%", ...(acc === "Off" ? { opacity: 0.5 } : null) }}
        />
        {cam.reason && (
          <p className={cx(c.reason, warn && c.reasonWarn)}>
            <Info aria-hidden strokeWidth={2} />
            {cam.reason}
            {warn ? ": time-lapse is safer" : ""}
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
        <Rule icon={Users}>Clients see only their own project's cameras</Rule>
        <Rule icon={ScanEye}>
          {CAMERA_PRIVACY.masks.length} privacy masks: {CAMERA_PRIVACY.masks.map(lower1).join(" and ")}
        </Rule>
        <Rule icon={HardDrive}>{CAMERA_PRIVACY.recordings}</Rule>
        <Rule icon={Signpost}>Gate notice boards in English, Malayalam and Hindi</Rule>
      </ul>
      <div className={c.logBox} data-box="log" style={ringFor(cue, "log")}>
        <p className={c.logHead}>
          <b>Viewing log</b>
          <span>
            {cam.project} today · about {CAMERA_PRIVACY.gbPerHour} GB an hour watched
          </span>
        </p>
        <ul className={c.log} style={{ height: `calc(var(--cku) * ${LOG_ROWS * 32})` }}>
          {views.map((v) => (
            <li key={v.who}>
              <Avatar name={v.who} size={26} />
              <span className={c.logWho}>
                <b>{v.who}</b>
                <span>{roleOf(v.who)}</span>
              </span>
              <span className={c.logAt}>{v.at}</span>
              <span className={c.logMins}>
                {v.mins ? (
                  `${v.mins} min`
                ) : (
                  <span className={c.watching}>
                    <i />
                    Watching
                  </span>
                )}
              </span>
            </li>
          ))}
          {views.length < LOG_ROWS && (
            <li className={c.logNone}>
              <Eye aria-hidden strokeWidth={2} />
              No one {views.length ? "else " : ""}has watched {cam.project}&apos;s cameras today
            </li>
          )}
        </ul>
      </div>
    </Card>
  );
}

/* ———————————————— cameras: the page ———————————————— */

export function CamerasPage({ uid, p = 1, s = CAMERAS_DEFAULT, on, cue }: ScreenProps<CamerasState, CamerasAction>) {
  const online = CAMERAS.filter((x) => x.online).length;
  const kicker =
    s.view === "client" ? (
      `Client view: what ${FAISAL.name} sees for ${PORTAL.project}, ${CAMERA_PRIVACY.clientHours} site time`
    ) : (
      <>
        {CAMERAS.length} cameras, {online} online ·{" "}
        <span className={c.kickAlert}>
          <WifiOff aria-hidden strokeWidth={2.2} />
          {CAMERA_OFFLINE.text}
        </span>
      </>
    );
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
      <TopBar kicker={kicker} title="Site cameras" user={ANIL.name} actions={sw} newLabel={null} search={null} />
      <Page>
        <div className={c.cams} data-box="page">
          <Wall uid={uid} s={s} on={on} p={p} cue={cue} />
          <Player uid={uid} s={s} on={on} p={p} cue={cue} />
          <SidePanel s={s} on={on} p={p} cue={cue} />
        </div>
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
  toast: Note | null;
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
const CO3 = CHANGE_ORDERS.find((x) => x.id === PORTAL.approval.id) ?? CHANGE_ORDERS[CHANGE_ORDERS.length - 1];
/** changes waiting for the client (CO-03), and the stage bills due (brickwork) */
const WAITING = CHANGE_ORDERS.filter((x) => x.status === "Waiting for the client").length;
const BILLS_DUE = STAGES.filter((x) => x.status === "due").length;

/* ———————————————— portal: the words (Malayalam to be checked by a native speaker) ———————————————— */

type Lang = ClientPortalState["lang"];
const ML_STAGE: Record<string, string> = {
  Advance: "മുൻകൂർ",
  "Foundation and plinth": "അടിത്തറയും പ്ലിന്തും",
  "Ground floor roof slab": "താഴത്തെ നില മേൽക്കൂര സ്ലാബ്",
  "First floor roof slab": "ഒന്നാം നില മേൽക്കൂര സ്ലാബ്",
  Brickwork: "ഇഷ്ടികപ്പണി",
  "Doors and windows": "വാതിലുകളും ജനലുകളും",
  "Painting and finishing": "പെയിന്റിംഗ്",
  "Flooring and tiling": "ഫ്ലോറിംഗ്",
};
const ML_CO: Record<string, string> = {
  "Rooftop pergola and solar provision": "ടെറസ് പെർഗോളയും സോളാർ സൗകര്യവും",
  "Floor tile upgrade to 1200 × 1200 vitrified": "1200 × 1200 വിട്രിഫൈഡ് ഫ്ലോർ ടൈൽ",
  "Glass stair railing": "ഗ്ലാസ് സ്റ്റെയർ റെയിലിംഗ്",
};
const ML_TIMELINE: Record<string, string> = {
  "Ground floor plaster finished": "താഴത്തെ നിലയുടെ പ്ലാസ്റ്ററിംഗ് പൂർത്തിയായി",
  "All brickwork done": "എല്ലാ ഇഷ്ടികപ്പണിയും പൂർത്തിയായി",
  "Wiring pipes started on the ground floor": "താഴത്തെ നിലയിൽ വയറിംഗ് പൈപ്പുകൾ തുടങ്ങി",
  "First floor roof slab cast": "ഒന്നാം നിലയുടെ മേൽക്കൂര സ്ലാബ് വാർത്തു",
};
const ML_DOC: Record<string, string> = {
  Agreement: "കരാർ",
  "Building permit": "കെട്ടിട പെർമിറ്റ്",
  "Released drawings (current)": "അംഗീകൃത ഡ്രോയിംഗുകൾ (ഇപ്പോഴത്തേത്)",
};
const RAIN = VILLA_SCHEDULE.delays[0].days;
const MASONS = VILLA_SCHEDULE.delays[1].days;
/** Site camera hours in the client's own time (Dubai is TODAY.now − TODAY.dubaiNow minutes behind) */
const OFFSET = TODAY.now - TODAY.dubaiNow;
const [CAM_FROM, CAM_TO] = HOURS.cameras.split(" to ").map(minsOf);
const YOUR_HOURS = `${clock(CAM_FROM - OFFSET)} to ${clock(CAM_TO - OFFSET)}`;
const FAISAL_VIEW = VIEW_LOG.find((v) => v.who === FAISAL.name);
/**
 * A viewing log time ("9:05 to 9:12 am", site time) on the client's own clock: "7:35 to 7:42 am". The phone shows
 * Dubai time, so the site's 9:05 would read as ten minutes from now.
 */
function yourTime(at: string): string {
  const m = /(\d+:\d+)\s*(am|pm)?\s+to\s+(\d+:\d+)\s*(am|pm)/.exec(at);
  if (!m) return at;
  const from = clock(minsOf(`${m[1]} ${m[2] ?? m[4]}`) - OFFSET);
  const to = clock(minsOf(`${m[3]} ${m[4]}`) - OFFSET);
  return from.slice(-2) === to.slice(-2) ? `${from.slice(0, -3)} to ${to}` : `${from} to ${to}`;
}
const YOUR_VIEW = FAISAL_VIEW ? yourTime(FAISAL_VIEW.at) : "";

const T = {
  en: {
    title: PORTAL.title,
    times: [PORTAL.times.local, PORTAL.times.site],
    done: "done",
    now: "Now",
    nowWhat: PORTAL.now,
    next: "Next",
    nextWhat: `${PORTAL.next.what}, ${PORTAL.next.date}`,
    behind: (n: number) => `${n} days behind`,
    why: `${PORTAL.late.why} ${PORTAL.late.plan}`,
    forYou: "For you",
    task: PORTAL.task.text,
    taskBy: `By ${PORTAL.task.by}, so flooring starts on time`,
    approveRow: `Approve a change: ${CO3.title.toLowerCase()}`,
    updates: "Updates",
    fromPm: `from ${DEEPA.name}, your PM`,
    item: (t: string) => t,
    youApproved: PORTAL.approval.after,
    you: "You",
    today: "Today",
    isNew: "New",
    liveNow: "Live now",
    audio: PORTAL.live.audio,
    watching: PORTAL.live.watchingAs,
    lapse: "Time-lapse",
    play: "Play",
    pause: "Pause",
    hoursTitle: "Viewing hours",
    hours: `${CAMERA_PRIVACY.clientHours} site time, ${YOUR_HOURS} your time`,
    stops: `Live view stops after ${CAMERA_PRIVACY.stopsAfter} minutes without a touch`,
    yourView: FAISAL_VIEW ? `You watched today ${YOUR_VIEW} your time, ${FAISAL_VIEW.mins} min` : "",
    summary: "Summary",
    dueBy: `Due by ${PORTAL.money.dueBy}`,
    stage: (st: string) => `${st} stage`,
    billedIn: `${inr(PORTAL.money.due)} with GST, billed in rupees`,
    payNote: "The bill also has the bank details.",
    contract: "Contract",
    contractSub: `${area(VILLA.sqft)}, fixed price`,
    changes: "Approved changes",
    total: "Total",
    billed: "Billed so far",
    billedSub: (a: number, b: number) => `${a} of ${b} stages`,
    paid: "Paid so far",
    paidSub: (n: number) => `${n} receipts`,
    toBill: "Still to bill",
    stagesTitle: "Stage payments",
    stages: "Stages",
    legend: { paid: "paid", due: "due", next: "next", planned: "to come" } as Record<string, string>,
    fx: `AED at ₹${FX.inrPerAed.toFixed(2)} for AED 1. ${FX.label}.`,
    lead: (paid: string, work: string) => (
      <>
        You have paid <b>{paid}</b>. Work done so far is worth <b>{work}</b>.
      </>
    ),
    bars: { billed: "Billed", work: "Work done", paid: "Paid" },
    advance: (a: string, pct: number) => `Billed is ${a} ahead: the first ${pct}% was an advance.`,
    pkgTitle: "Value of work done, by package",
    pkgSub: "fixed price",
    pkgFoot: "Contract value × % done",
    notStarted: "Not started yet",
    waiting: "Waiting for you",
    from: `from ${DEEPA.name}`,
    co: (t: string) => t,
    price: "Price",
    time: "Time",
    days: (n: number) => `+${n} days`,
    drawing: "Drawing",
    samplePhoto: "Sample photo",
    contractNow: "Contract now",
    afterChange: "After this change",
    billedWith: "Billed with",
    otpNote: `Approve with a one-time code sent to ${PORTAL.approval.otpSentTo}`,
    approvedBefore: "Approved before",
    approvedOn: (d: string) => `Approved ${d}`,
    otpTitle: `Enter the ${OTP}-digit code`,
    otpSub: `Sent to ${PORTAL.approval.otpSentTo} to approve ${PORTAL.approval.id}`,
    otpHint: `Sample: tap any ${OTP} digits`,
    back: "Back",
    doneSub: `${CO3.title} · ${TODAY.short}, ${TODAY.dubaiTime} your time`,
    doneNote: `${DEEPA.name} is told, and the change shows in your money tab now.`,
    bills: "Bills",
    papers: "Papers",
    receipts: "Receipts",
    doc: (n: string) => n,
    receipt: (st: string) => `Receipt: ${st}`,
    paidOn: (note: string) => note,
    billName: `Bill: ${VILLA_BILLING.due.stage} stage`,
    billSub: `${inr(VILLA_BILLING.due.total)} with GST · due ${VILLA_BILLING.due.dueOn}`,
    shared: (k: string) => `${k} · shared by ${COMPANY.name}`,
    ask: `Your question goes to ${DEEPA.name}`,
    pay: "Online payments are an add-on in this sample",
    opens: (n: string) => `${n} opens as a PDF (sample)`,
  },
  ml: {
    title: "ചേവായൂരിലെ നിങ്ങളുടെ വീട്",
    times: [`നിങ്ങളുടെ സമയം ${TODAY.dubaiTime}`, `സൈറ്റിൽ ${TODAY.time}`],
    done: "പൂർത്തിയായി",
    now: "ഇപ്പോൾ",
    nowWhat: "പ്ലാസ്റ്ററിംഗും വയറിംഗും",
    next: "അടുത്തത്",
    nextWhat: `പ്ലാസ്റ്ററിംഗ് പൂർത്തിയാകും, ${PORTAL.next.date}`,
    behind: (n: number) => `${n} ദിവസം വൈകി`,
    why: `മഴ ${RAIN} ദിവസം, മേസൺമാരുടെ കുറവ് ${MASONS} ദിവസം. ഫ്ലോറിംഗ് ഘട്ടത്തോടെ സമയം തിരിച്ചുപിടിക്കും.`,
    forYou: "നിങ്ങൾക്കായി",
    task: "കിടപ്പുമുറിയുടെ ഫ്ലോർ ടൈലിന്റെ നിറം തിരഞ്ഞെടുക്കുക",
    taskBy: `${PORTAL.task.by}-നകം, ഫ്ലോറിംഗ് സമയത്ത് തുടങ്ങാൻ`,
    approveRow: `മാറ്റം അംഗീകരിക്കുക: ${ML_CO[CO3.title] ?? CO3.title}`,
    updates: "പുതിയ വിവരങ്ങൾ",
    fromPm: `${DEEPA.name}, നിങ്ങളുടെ PM`,
    item: (t: string) => ML_TIMELINE[t] ?? t,
    youApproved: `നിങ്ങൾ ${PORTAL.approval.id} അംഗീകരിച്ചു`,
    you: "നിങ്ങൾ",
    today: "ഇന്ന്",
    isNew: "പുതിയത്",
    liveNow: "ഇപ്പോൾ ലൈവ്",
    audio: "ശബ്ദം ഓഫ്",
    watching: `നിങ്ങൾ ${FAISAL.name} ആയി കാണുന്നു`,
    lapse: "ടൈം-ലാപ്സ്",
    play: "പ്ലേ",
    pause: "നിർത്തുക",
    hoursTitle: "കാണാവുന്ന സമയം",
    hours: `സൈറ്റ് സമയം ${CAMERA_PRIVACY.clientHours}, നിങ്ങളുടെ സമയം ${YOUR_HOURS}`,
    stops: `${CAMERA_PRIVACY.stopsAfter} മിനിറ്റ് തൊടാതിരുന്നാൽ ലൈവ് നിൽക്കും`,
    yourView: FAISAL_VIEW ? `ഇന്ന് നിങ്ങൾ കണ്ടത് നിങ്ങളുടെ സമയം ${YOUR_VIEW}, ${FAISAL_VIEW.mins} മിനിറ്റ്` : "",
    summary: "ചുരുക്കം",
    dueBy: `${PORTAL.money.dueBy}-നകം അടയ്ക്കേണ്ടത്`,
    stage: (st: string) => `${ML_STAGE[st] ?? st} ഘട്ടം`,
    billedIn: `GST ഉൾപ്പെടെ ${inr(PORTAL.money.due)}, ബിൽ രൂപയിൽ`,
    payNote: "ബില്ലിൽ ബാങ്ക് വിവരങ്ങളും ഉണ്ട്.",
    contract: "കരാർ തുക",
    contractSub: `${area(VILLA.sqft)}, നിശ്ചിത വില`,
    changes: "അംഗീകരിച്ച മാറ്റങ്ങൾ",
    total: "ആകെ",
    billed: "ഇതുവരെ ബിൽ ചെയ്തത്",
    billedSub: (a: number, b: number) => `${b}-ൽ ${a} ഘട്ടങ്ങൾ`,
    paid: "ഇതുവരെ അടച്ചത്",
    paidSub: (n: number) => `${n} രസീതുകൾ`,
    toBill: "ഇനി ബിൽ ചെയ്യാനുള്ളത്",
    stagesTitle: "ഘട്ടം തിരിച്ചുള്ള പേയ്മെന്റുകൾ",
    stages: "ഘട്ടങ്ങൾ",
    legend: { paid: "അടച്ചു", due: "അടയ്ക്കാനുള്ളത്", next: "അടുത്തത്", planned: "വരാനുള്ളവ" } as Record<string, string>,
    fx: `AED 1-ന് ₹${FX.inrPerAed.toFixed(2)} നിരക്കിൽ. റഫറൻസിന് മാത്രം, ${COMPANY.name} നിശ്ചയിച്ചത്.`,
    lead: (paid: string, work: string) => (
      <>
        നിങ്ങൾ <b>{paid}</b> അടച്ചു. ഇതുവരെ ചെയ്ത പണിയുടെ മൂല്യം <b>{work}</b>.
      </>
    ),
    bars: { billed: "ബിൽ ചെയ്തത്", work: "ചെയ്ത പണി", paid: "അടച്ചത്" },
    advance: (a: string, pct: number) => `ആദ്യത്തെ ${pct}% മുൻകൂർ തുക ആയതിനാൽ, ബിൽ ചെയ്തത് ചെയ്ത പണിയേക്കാൾ ${a} കൂടുതലാണ്.`,
    pkgTitle: "ഓരോ ഭാഗത്തും ചെയ്ത പണിയുടെ മൂല്യം",
    pkgSub: "നിശ്ചിത വില",
    pkgFoot: "കരാർ തുക × പൂർത്തിയായ %",
    notStarted: "ഇനിയും തുടങ്ങാത്തവ",
    waiting: "നിങ്ങളുടെ അംഗീകാരം കാത്ത്",
    from: `${DEEPA.name} അയച്ചത്`,
    co: (t: string) => ML_CO[t] ?? t,
    price: "വില",
    time: "സമയം",
    days: (n: number) => `+${n} ദിവസം`,
    drawing: "ഡ്രോയിംഗ്",
    samplePhoto: "മാതൃകാ ഫോട്ടോ",
    contractNow: "ഇപ്പോഴത്തെ കരാർ തുക",
    afterChange: "ഈ മാറ്റത്തിന് ശേഷം",
    billedWith: "ബിൽ ചെയ്യുന്നത്",
    otpNote: `${PORTAL.approval.otpSentTo} എന്ന നമ്പറിലേക്ക് വരുന്ന ഒറ്റത്തവണ കോഡ് കൊണ്ട് അംഗീകരിക്കാം`,
    approvedBefore: "മുമ്പ് അംഗീകരിച്ചവ",
    approvedOn: (d: string) => `അംഗീകരിച്ചത് ${d}`,
    otpTitle: `${OTP} അക്ക കോഡ് നൽകുക`,
    otpSub: `${PORTAL.approval.id} അംഗീകരിക്കാൻ ${PORTAL.approval.otpSentTo} എന്ന നമ്പറിലേക്ക് അയച്ചു`,
    otpHint: `സാമ്പിൾ: ഏതെങ്കിലും ${OTP} അക്കങ്ങൾ അമർത്തുക`,
    back: "തിരികെ",
    doneSub: `${ML_CO[CO3.title] ?? CO3.title} · ${TODAY.short}, നിങ്ങളുടെ സമയം ${TODAY.dubaiTime}`,
    doneNote: `${DEEPA.name}-നെ അറിയിച്ചു. മാറ്റം ഇപ്പോൾ പണം ടാബിൽ കാണാം.`,
    bills: "ബില്ലുകൾ",
    papers: "രേഖകൾ",
    receipts: "രസീതുകൾ",
    doc: (n: string) => ML_DOC[n] ?? n,
    receipt: (st: string) => `രസീത്: ${ML_STAGE[st] ?? st}`,
    paidOn: (note: string) => note.replace(/^Paid /, "അടച്ചത് "),
    billName: `ബിൽ: ${ML_STAGE[VILLA_BILLING.due.stage] ?? VILLA_BILLING.due.stage} ഘട്ടം`,
    billSub: `GST ഉൾപ്പെടെ ${inr(VILLA_BILLING.due.total)} · ${VILLA_BILLING.due.dueOn}-നകം`,
    shared: (k: string) => `${k} · ${COMPANY.name} പങ്കിട്ടത്`,
    ask: `നിങ്ങളുടെ ചോദ്യം ${DEEPA.name}-ന് അയച്ചു`,
    pay: "ഈ സാമ്പിളിൽ ഓൺലൈൻ പേയ്മെന്റ് ഒരു ആഡ്-ഓൺ ആണ്",
    opens: (n: string) => `${n} PDF ആയി തുറക്കും (സാമ്പിൾ)`,
  },
} satisfies Record<Lang, unknown>;

export function clientPortalReduce(s: ClientPortalState, a: ClientPortalAction): ClientPortalState {
  const t = T[s.lang];
  switch (a.type) {
    case "tab":
      return { ...s, tab: a.tab, toast: null, playing: a.tab === "live" ? s.playing : false };
    case "lang":
      return { ...s, lang: a.lang, toast: null };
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
      // the done card says it; no toast on top of it
      return s.step === "otp" && s.code.length === OTP ? { ...s, step: "done", code: "", toast: null } : s;
    case "ask":
      return { ...s, toast: { text: t.ask, icon: "send" } };
    case "pay":
      return { ...s, toast: { text: t.pay, icon: "info" } };
    case "doc":
      return { ...s, toast: { text: t.opens(a.name), icon: "info" } };
  }
}

/** Camera targets on the 390 x 844 phone canvas (measured from the DOM in the viewer, 11 Oct 2026, each in the tab or step that shows it) */
export const CLIENT_PORTAL_BOXES: Record<string, Box> = {
  title: { x: 16, y: 102, w: 358, h: 65 },
  switches: { x: 262, y: 102, w: 112, h: 65 },
  progress: { x: 16, y: 177, w: 358, h: 165 },
  todo: { x: 16, y: 352, w: 358, h: 145 },
  updates: { x: 16, y: 507, w: 358, h: 241 },
  feed: { x: 16, y: 177, w: 358, h: 201 },
  lapse: { x: 16, y: 472, w: 358, h: 140 },
  moneyTabs: { x: 16, y: 177, w: 358, h: 34 },
  due: { x: 16, y: 221, w: 358, h: 186 },
  money: { x: 16, y: 417, w: 358, h: 310 },
  where: { x: 16, y: 221, w: 358, h: 161 },
  packages: { x: 16, y: 392, w: 358, h: 348 },
  approval: { x: 16, y: 177, w: 358, h: 389 },
  approveBtn: { x: 184, y: 507, w: 176, h: 44 },
  otp: { x: 16, y: 177, w: 358, h: 492 },
  confirmBtn: { x: 99, y: 611, w: 261, h: 44 },
  tabs: { x: 0, y: 766, w: 390, h: 78 },
};

/* ———————————————— portal: pieces ———————————————— */

type Cur = ClientPortalState["cur"];
/** Rupees as reference dirhams, two decimals (rule 3): "AED 411,923.08" */
const aed = (rupees: number) => money(rupees / FX.inrPerAed, "AED");
/** An amount in the chosen currency: rupees as billed, or dirhams for reference */
const amt = (n: number, cur: Cur) => (cur === "INR" ? inr(n) : aed(n));

/** The done ring: the villa's % done */
function Ring({ value, p, label }: { value: number; p: number; label: string }) {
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
        <span>{label}</span>
      </span>
    </span>
  );
}

/** Where on the villa each of the update's three photos looks (design units of the 320 x 180 art) */
const PHOTO_ZOOM = [
  { x: 118, y: 124, k: 2.6 },
  { x: 160, y: 122, k: 2.4 },
  { x: 214, y: 124, k: 2.6 },
];

/**
 * The picture alone of one of the update's stage photos: the villa's ground floor on that day. The Automations screen
 * draws the same three in its WhatsApp draft, so the photos the client gets are the photos the portal shows.
 */
export function StagePhotoArt({ n, date, uid }: { n: number; date: string; uid: string }) {
  const day = daysBetween(GANTT.start, isoOf(date)) + 1;
  return <VillaArt uid={uid} view="front" day={day} zoom={PHOTO_ZOOM[n % PHOTO_ZOOM.length]} />;
}

/** A stage photo: the villa's ground floor that day, then the stamp: GPS, the engineer's initials and the time (rule 8) */
function StagePhoto({ n, date, uid }: { n: number; date: string; uid: string }) {
  const ph = DRAFT_PHOTOS.photos[n];
  return (
    <span className={c.photo} role="img" aria-label={`Sample photo ${n + 1} of ${DRAFT_PHOTOS.photos.length}, an illustration: ${ph.what}, ${ph.at}, ${DRAFT_PHOTOS.gps}, ${DRAFT_PHOTOS.stamp}`}>
      <StagePhotoArt n={n} date={date} uid={uid} />
      <span className={c.photoStamp} aria-hidden>
        <MapPin strokeWidth={2.2} />
        {DRAFT_PHOTOS.stamp} · {ph.at}
      </span>
    </span>
  );
}

const STAGE_TONE = { paid: TONES.green.solid, due: TONES.amber.solid, next: "#9DB5EC", planned: "#E2E5EA" } as const;

function MoneyRow({ label, sub, value, under, strong, tone, onClick }: { label: ReactNode; sub?: ReactNode; value: ReactNode; under?: ReactNode; strong?: boolean; tone?: "green"; onClick?: () => void }) {
  const body = (
    <>
      <span className={c.mLabel}>
        {label}
        {sub && <span>{sub}</span>}
      </span>
      <b style={tone ? { color: TONES[tone].ink } : undefined}>
        {value}
        {under}
      </b>
      {onClick && <ChevronRight className={c.mChev} aria-hidden strokeWidth={2} />}
    </>
  );
  return onClick ? (
    <button type="button" className={cx(c.mRow, strong && c.mStrong, c.mLink)} onClick={onClick}>
      {body}
    </button>
  ) : (
    <div className={cx(c.mRow, strong && c.mStrong)}>{body}</div>
  );
}

function FxNote({ lang }: { lang: Lang }) {
  return (
    <p className={c.fx}>
      <Info aria-hidden strokeWidth={2} />
      {T[lang].fx}
    </p>
  );
}

/* ———————————————— portal: the tabs ———————————————— */

function HomeTab({ uid, s, on, p, cue }: { uid: string; s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const t = T[s.lang];
  const approved = s.step === "done";
  const rows = [...(approved ? [{ date: t.today, what: t.youApproved, photos: 0, mine: true }] : []), ...PORTAL.timeline.map((x) => ({ ...x, what: t.item(x.what), mine: false }))];
  const toApprovals = on ? () => on({ type: "tab", tab: "approvals" }) : undefined;
  return (
    <>
      <section className={c.pCard} data-box="progress" style={{ ...rise(p, 0.04), ...ringFor(cue, "progress") }}>
        <div className={c.progTop}>
          <Ring value={PORTAL.done} p={p} label={t.done} />
          <dl className={c.progText}>
            <div>
              <dt>{t.now}</dt>
              <dd>{t.nowWhat}</dd>
            </div>
            <div>
              <dt>{t.next}</dt>
              <dd>{t.nextWhat}</dd>
            </div>
          </dl>
        </div>
        <div className={c.late}>
          <Chip tone="amber">{t.behind(PORTAL.late.days)}</Chip>
          <span>{t.why}</span>
        </div>
      </section>

      <section className={c.pCard} data-box="todo" style={{ ...rise(p, 0.08), ...ringFor(cue, "todo") }}>
        <p className={c.cardTitle}>{t.forYou}</p>
        <div className={c.todo}>
          <span className={cx(c.todoIcon, c.iAmber)}>
            <Palette aria-hidden strokeWidth={2} />
          </span>
          <span className={c.todoText}>
            <b>{t.task}</b>
            <span>{t.taskBy}</span>
          </span>
        </div>
        {!approved && (
          <div className={cx(c.todo, on && c.todoLive)} role={on ? "button" : undefined} tabIndex={on ? 0 : undefined} onClick={toApprovals} onKeyDown={toApprovals ? press(toApprovals) : undefined}>
            <span className={cx(c.todoIcon, c.iBlue)}>
              <KeyRound aria-hidden strokeWidth={2} />
            </span>
            <span className={c.todoText}>
              <b>{t.approveRow}</b>
              <span>
                +{inr(CO3.amount)} · {t.days(CO3.days)} · {CO3.id}
              </span>
            </span>
            <ChevronRight className={c.chev} aria-hidden strokeWidth={2} />
          </div>
        )}
      </section>

      <section className={c.pCard} data-box="updates" style={{ ...rise(p, 0.12), ...ringFor(cue, "updates") }}>
        <p className={c.cardTitle}>
          {t.updates} <span>{t.fromPm}</span>
        </p>
        <ul className={c.tl}>
          {rows.map((r, i) => (
            <li key={r.what} className={cx(c.tlRow, r.mine && c.tlMine)}>
              <i className={c.tlDot} aria-hidden>
                {r.mine && <CircleCheck strokeWidth={2.4} />}
              </i>
              <span className={c.tlDate}>{r.date}</span>
              <span className={c.tlBody}>
                <b>
                  {r.what}
                  {r.mine && <span className={c.youTag}>{t.you}</span>}
                  {!r.mine && i === (approved ? 1 : 0) && <span className={c.newTag}>{t.isNew}</span>}
                </b>
              </span>
              {r.photos > 0 && (
                <span className={c.photos}>
                  {Array.from({ length: r.photos }, (_, k) => (
                    <StagePhoto key={k} n={k} date={r.date} uid={`${uid}-ph${k}`} />
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function LiveTab({ uid, s, on, p, cue }: { uid: string; s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const t = T[s.lang];
  const cam = camOf(s.cam);
  const play = on ? () => on({ type: "play" }) : undefined;
  return (
    <>
      <section className={c.pFeed} data-box="feed" style={{ ...rise(p, 0.04), ...ringFor(cue, "feed") }}>
        <Feed uid={`${uid}-live`} cam={cam} name={cam.name} project={`${cam.project} · ${placeOf(cam)}`} time={`${FAISAL.name} · ${NOW24} site time`} label={`Sample camera view, an illustration: ${cam.name}, live`} />
      </section>
      <p className={c.liveFacts}>
        <span>
          <VolumeX aria-hidden strokeWidth={2} />
          {t.audio}
        </span>
        <span>
          <Eye aria-hidden strokeWidth={2} />
          {t.watching}
        </span>
      </p>
      <div className={c.camPick} role={on ? "radiogroup" : undefined} aria-label={on ? "Cameras" : undefined}>
        {PORTAL.live.cameras.map((id) => {
          const x = camOf(id);
          const chosen = id === s.cam;
          const body = (
            <>
              <span className={c.camThumb}>
                <Feed uid={`${uid}-th${id}`} cam={x} size="thumb" live={false} sample={false} label={`Sample camera view, an illustration: ${x.name}`} />
              </span>
              <span className={c.camText}>
                <b>{x.name}</b>
                <span>
                  <i className={c.liveDot} aria-hidden />
                  {t.liveNow}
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
        <div className={c.lapseTop}>
          <span className={c.lapseThumb}>
            {s.playing ? (
              <Feed uid={`${uid}-film`} cam={LAPSE_CAM} size="thumb" live={false} sample={false} label={`Sample time-lapse, an illustration: ${LAPSE_CAM.name}, ${TIMELAPSE.from} to today`}>
                <FilmFrames uid={`${uid}-film`} withTags={false} />
              </Feed>
            ) : (
              <Feed uid={`${uid}-lapse`} cam={LAPSE_CAM} size="thumb" live={`Day ${DAYS}`} sample={false} label={`Sample time-lapse, an illustration: ${LAPSE_CAM.name}, today`} />
            )}
          </span>
          <span className={c.lapseText}>
            <b>
              {t.lapse} · {TIMELAPSE.label}
            </b>
            <span>
              {TIMELAPSE.from} to today, {DAYS} days
            </span>
            <span>{LAPSE_CAM.name}</span>
          </span>
          <Btn kind={s.playing ? "soft" : "primary"} small icon={s.playing ? Pause : Play} onClick={play}>
            <span className={s.lang === "ml" ? c.ml : undefined}>{s.playing ? t.pause : t.play}</span>
          </Btn>
        </div>
        <div className={c.miniMarks} aria-hidden>
          <i className={c.miniRail} />
          {TIMELAPSE.marks.map((m, i) => (
            <span key={m.label} className={c.miniMark} style={{ left: `${(((m.day - 1) / (DAYS - 1)) * 100).toFixed(1)}%`, ...(i === TIMELAPSE.marks.length - 1 ? { transform: "translateX(-82%)" } : null) }}>
              <i />
              <b>{m.label}</b>
              <span>{m.date}</span>
            </span>
          ))}
        </div>
      </section>
      <section className={cx(c.pCard, c.hoursCard)}>
        <p className={c.hRow}>
          <Clock aria-hidden strokeWidth={2} />
          <span>
            <b>{t.hoursTitle}</b>
            <span>{t.hours}</span>
          </span>
        </p>
        <p className={c.hRow}>
          <Timer aria-hidden strokeWidth={2} />
          <span>
            <span>{t.stops}</span>
          </span>
        </p>
        {t.yourView && (
          <p className={c.hRow}>
            <Eye aria-hidden strokeWidth={2} />
            <span>
              <span>{t.yourView}</span>
            </span>
          </p>
        )}
      </section>
    </>
  );
}

function MoneyTab({ s, on, p, cue }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = PORTAL_LABELS[s.lang];
  const t = T[s.lang];
  const ml = s.lang === "ml";
  const m = PORTAL.money;
  const approved = s.step === "done";
  const changes = m.changes + (approved ? CO3.amount : 0);
  const total = approved ? PORTAL.approval.totalAfter : m.total;
  const changeIds = CHANGE_ORDERS.filter((x) => x.status === "Approved" || (approved && x.id === CO3.id)).map((x) => x.id);
  const billedStages = STAGES.filter((x) => x.status === "paid" || x.status === "due").length;
  const gstPct = Math.round(VILLA.gstRate * 100);
  const cur = s.cur;
  const toDocs = on ? () => on({ type: "tab", tab: "documents" }) : undefined;
  const views = [
    { id: "summary" as const, label: <span className={ml ? c.ml : undefined}>{t.summary}</span> },
    { id: "where" as const, label: <span className={ml ? c.ml : undefined}>{L.whereMoney}</span> },
  ];
  const counts = (st: keyof typeof STAGE_TONE) => STAGES.filter((x) => x.status === st).length;
  return (
    <>
      <Segmented label="Money view" id="moneyTabs" value={s.money} items={views} onChange={on ? (view) => on({ type: "money", view }) : undefined} style={{ width: "100%", ...ringFor(cue, "moneyTabs") }} />
      {s.money === "summary" ? (
        <>
          <section className={cx(c.pCard, c.due)} data-box="due" style={{ ...rise(p, 0.04), ...ringFor(cue, "due") }}>
            <div className={c.dueTop}>
              <span>{t.dueBy}</span>
              <Chip tone="amber">{t.stage(VILLA_BILLING.due.stage)}</Chip>
            </div>
            <b className={c.dueFig}>{cur === "INR" ? inr(countUp(m.due, p)) : aed(countUp(m.due, p))}</b>
            <span className={c.dueSub}>{cur === "INR" ? `${inr(VILLA_BILLING.due.amount)} + GST ${gstPct}% ${inr(VILLA_BILLING.due.gst)}` : t.billedIn}</span>
            <div className={c.payRow}>
              <Btn kind="primary" icon={Wallet} onClick={on ? () => on({ type: "pay" }) : undefined} style={{ flex: 1 }}>
                <span className={ml ? c.ml : undefined}>{L.pay}</span> {inr(m.due)}
              </Btn>
              <AddOn />
            </div>
            <p className={c.payNote}>{t.payNote}</p>
          </section>
          <section className={c.pCard} data-box="money" style={{ ...rise(p, 0.08), ...ringFor(cue, "money") }}>
            <MoneyRow label={t.contract} sub={t.contractSub} value={amt(m.contract, cur)} />
            <MoneyRow label={t.changes} sub={changeIds.join(", ")} value={`+${amt(changes, cur)}`} />
            <MoneyRow label={t.total} strong value={amt(total, cur)} />
            <MoneyRow label={t.billed} sub={t.billedSub(billedStages, STAGES.length)} value={amt(m.billed, cur)} onClick={toDocs} />
            <MoneyRow label={t.paid} sub={t.paidSub(VILLA_BILLING.receipts)} value={amt(m.paid, cur)} tone="green" onClick={toDocs} />
            <MoneyRow label={t.toBill} value={amt(total - m.billed, cur)} />
            {/* the stage payments, as a strip at the card's foot: every stage a block as wide as its share of the contract */}
            <div className={c.stageStrip}>
              <p className={c.stagesNote}>
                <b>{t.stages}</b>
                {(["paid", "due", "next", "planned"] as const).map((k) => (
                  <span key={k}>
                    <i style={{ background: STAGE_TONE[k] }} />
                    {counts(k)} {t.legend[k]}
                  </span>
                ))}
              </p>
              <div className={c.stages} role="img" aria-label={`${t.stagesTitle}: ${(["paid", "due", "next", "planned"] as const).map((k) => `${counts(k)} ${t.legend[k]}`).join(", ")}`}>
                {STAGES.map((x) => (
                  <i key={x.n} style={{ flex: x.pct, background: STAGE_TONE[x.status] }} />
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <WhereMoney s={s} p={p} cue={cue} />
      )}
    </>
  );
}

function WhereMoney({ s, p, cue }: { s: ClientPortalState; p: number; cue?: ScreenProps["cue"] }) {
  const t = T[s.lang];
  const m = PORTAL.money;
  const cur = s.cur;
  const total = s.step === "done" ? PORTAL.approval.totalAfter : m.total;
  const pkgs = VILLA_PACKAGES.filter((x) => !x.internal);
  /** the package values in fils (1/100 AED), rounded so they add up to the work done in AED to the fil */
  const fils = toAedParts(pkgs.map((x) => x.value * 100));
  const started = pkgs.map((x, i) => ({ ...x, fils: fils[i] })).filter((x) => x.value > 0);
  const idle = pkgs.filter((x) => x.value === 0);
  const grow = easeOutCubic(span(p, 0.1, 0.9));
  const bars = [
    { label: t.bars.billed, v: m.billed, color: "#9DB5EC" },
    { label: t.bars.work, v: m.workDone, color: TONES.blue.solid },
    { label: t.bars.paid, v: m.paid, color: TONES.green.solid },
  ];
  return (
    <>
      <section className={cx(c.pCard, c.tight)} data-box="where" style={{ ...rise(p, 0.04), ...ringFor(cue, "where") }}>
        <p className={c.whereLead}>{t.lead(amt(m.paid, cur), amt(m.workDone, cur))}</p>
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
        <p className={c.whereNote}>{t.advance(amt(VILLA_BILLING.billedAheadOfWork, cur), STAGES[0].pct)}</p>
      </section>
      <section className={cx(c.pCard, c.tight)} data-box="packages" style={{ ...rise(p, 0.08), ...ringFor(cue, "packages") }}>
        <p className={c.cardTitle}>
          {t.pkgTitle} <span>· {t.pkgSub}</span>
        </p>
        <ul className={c.pkgs}>
          {started.map((x) => (
            <li key={x.id} className={c.pkg}>
              <span>{x.label}</span>
              <span className={c.pkgBar} aria-hidden>
                <i style={{ width: `${(x.done * grow).toFixed(1)}%` }} />
              </span>
              <span className={c.pkgPct}>{x.done}%</span>
              <b className={c.pkgVal}>{cur === "INR" ? inr(x.value) : western(x.fils / 100, 2)}</b>
            </li>
          ))}
        </ul>
        <p className={c.pkgIdle}>
          <b>{t.notStarted}:</b> {idle.map((x) => lower1(x.label)).join(", ")}
        </p>
        <p className={c.pkgFoot}>
          <span>{t.pkgFoot}</span>
          <b>{amt(m.workDone, cur)}</b>
        </p>
      </section>
    </>
  );
}

/** The CO-03 drawing: the stair and the glass railing, in blueprint lines on a grid (no drawing number: data has none) */
function RailingDrawing() {
  return (
    <svg viewBox="0 0 160 96" preserveAspectRatio="xMidYMax slice" className={c.drawSvg} aria-hidden focusable={false}>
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
      <path d="M22 90h44M22 88v4M66 88v4" stroke="#1B4FB8" strokeWidth="0.8" />
    </svg>
  );
}

/** A sample photo of a glass railing (an illustration) */
function RailingPhoto() {
  return (
    <svg viewBox="0 0 160 96" preserveAspectRatio="xMidYMax slice" className={c.drawSvg} aria-hidden focusable={false}>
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

/** The changes Faisal K. approved before (and CO-03 once he has) */
function ApprovedList({ s, p }: { s: ClientPortalState; p: number }) {
  const t = T[s.lang];
  const done = CHANGE_ORDERS.filter((x) => x.status === "Approved" || (s.step === "done" && x.id === CO3.id)).reverse();
  return (
    <section className={c.pCard} style={rise(p, 0.1)}>
      <p className={c.cardTitle}>
        {t.approvedBefore} <span>· {done.length}</span>
      </p>
      {/* the change's name takes the whole first line (it wraps, it is never cut); its id, date and amount share the second */}
      <div className={c.docs}>
        {done.map((x) => (
          <div key={x.id} className={c.coRow}>
            <b className={c.coTitle}>{t.co(x.title)}</b>
            <span className={c.coSub}>
              <CircleCheck aria-hidden strokeWidth={2.2} />
              {x.id} · {t.approvedOn(x.id === CO3.id && s.step === "done" ? TODAY.short : x.date)}
            </span>
            <b className={c.coAmt}>+{inr(x.amount)}</b>
          </div>
        ))}
      </div>
    </section>
  );
}

function ApprovalsTab({ s, on, p, cue }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const L = PORTAL_LABELS[s.lang];
  const t = T[s.lang];
  const ml = s.lang === "ml";
  const ap = PORTAL.approval;
  const ref = (n: number) => (s.cur === "AED" ? <span className={c.ref}>≈ {aed(n)}</span> : null);
  if (s.step === "done")
    return (
      <>
        <section className={cx(c.pCard, c.doneCard)} data-box="approval" style={{ ...rise(p, 0.04), ...ringFor(cue, "approval") }}>
          <span className={c.doneIcon}>
            <CircleCheck aria-hidden strokeWidth={2} />
          </span>
          <b className={c.doneTitle}>{t.youApproved}</b>
          <span className={c.doneSub}>{t.doneSub}</span>
          <div className={c.doneFacts}>
            <MoneyRow label={t.contractNow} strong value={inr(ap.totalAfter)} sub={ref(ap.totalAfter)} />
            <MoneyRow label={t.time} value={t.days(ap.days)} />
            <MoneyRow label={t.billedWith} value={t.stage(CO3.billedWith)} />
          </div>
          <p className={c.doneNote}>
            <ShieldCheck aria-hidden strokeWidth={2} />
            {t.doneNote}
          </p>
        </section>
        <ApprovedList s={s} p={p} />
      </>
    );
  if (s.step === "otp") {
    const full = s.code.length === OTP;
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];
    return (
      <section className={cx(c.pCard, c.otpCard)} data-box="otp" style={{ ...rise(p, 0.04), ...ringFor(cue, "otp") }}>
        <span className={cx(c.todoIcon, c.iBlue)} style={{ alignSelf: "center" }}>
          <KeyRound aria-hidden strokeWidth={2} />
        </span>
        <b className={c.otpTitle}>{t.otpTitle}</b>
        <span className={c.otpSub}>
          {t.otpSub}, +{inr(ap.amount)}
        </span>
        <div className={c.otpBoxes} aria-label={on ? `${s.code.length} of ${OTP} digits typed` : undefined}>
          {Array.from({ length: OTP }, (_, i) => (
            <span key={i} className={cx(c.otpBox, i === s.code.length && c.otpNow, i < s.code.length && c.otpFull)}>
              {s.code[i] ?? ""}
            </span>
          ))}
        </div>
        <span className={c.otpHint}>{t.otpHint}</span>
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
            <span className={ml ? c.ml : undefined}>{t.back}</span>
          </Btn>
          <Btn kind={full ? "primary" : "soft"} icon={CircleCheck} onClick={on && full ? () => on({ type: "confirm" }) : undefined} id="confirmBtn" style={{ flex: 1, ...(full ? null : { opacity: 0.6 }), ...ringFor(cue, "confirmBtn") }}>
            <span className={ml ? c.ml : undefined}>{L.approve}</span> {ap.id}
          </Btn>
        </div>
      </section>
    );
  }
  return (
    <>
      <section className={cx(c.pCard, c.tight)} data-box="approval" style={{ ...rise(p, 0.04), ...ringFor(cue, "approval") }}>
        <div className={c.apTop}>
          <Chip tone="amber">
            <span className={ml ? c.ml : undefined}>{t.waiting}</span>
          </Chip>
          <span className={c.apMeta}>
            {ap.id} · {t.from} · {CO3.date.replace(/^Sent /, "")}
          </span>
        </div>
        <b className={c.apTitle}>{t.co(CO3.title)}</b>
        <div className={c.apFigs}>
          <span>
            <span>{t.price}</span>
            <b>+{inr(ap.amount)}</b>
            {ref(ap.amount)}
          </span>
          <span>
            <span>{t.time}</span>
            <b>{t.days(ap.days)}</b>
          </span>
        </div>
        <div className={c.apPics}>
          <span className={c.apPic}>
            <RailingDrawing />
            <span>
              <FileText aria-hidden strokeWidth={2} />
              {t.drawing}
            </span>
          </span>
          <span className={c.apPic}>
            <RailingPhoto />
            <span>
              <Building2 aria-hidden strokeWidth={2} />
              {t.samplePhoto}
            </span>
          </span>
        </div>
        <div className={c.apFacts}>
          <MoneyRow label={t.afterChange} strong value={inr(ap.totalAfter)} under={ref(ap.totalAfter)} sub={`${t.contractNow} ${inr(PORTAL.money.total)}`} />
          <MoneyRow label={t.billedWith} value={t.stage(CO3.billedWith)} />
        </div>
        <p className={c.apNote}>
          <KeyRound aria-hidden strokeWidth={2} />
          <span>{t.otpNote}</span>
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
      <ApprovedList s={s} p={p} />
    </>
  );
}

function DocumentsTab({ s, on, p }: { s: ClientPortalState; on?: (a: ClientPortalAction) => void; p: number }) {
  const t = T[s.lang];
  const receipts = PORTAL.documents.filter((d) => d.name.startsWith("Receipt"));
  const papers = PORTAL.documents.filter((d) => !d.name.startsWith("Receipt"));
  const paid = STAGES.filter((x) => x.status === "paid");
  const row = (key: string, name: string, sub: string, kind: "bill" | "paper" | "receipt") => {
    const open = on ? () => on({ type: "doc", name }) : undefined;
    const I = kind === "paper" ? FileText : ReceiptText;
    const body = (
      <>
        <span className={cx(c.docIcon, kind === "receipt" && c.docReceipt, kind === "bill" && c.docBill)}>
          <I aria-hidden strokeWidth={2} />
        </span>
        <span className={c.docText}>
          <b>{name}</b>
          <span>{sub}</span>
        </span>
        <Download className={c.chev} aria-hidden strokeWidth={2} />
      </>
    );
    return open ? (
      <button key={key} type="button" className={c.doc} onClick={open}>
        {body}
      </button>
    ) : (
      <span key={key} className={c.doc}>
        {body}
      </span>
    );
  };
  return (
    <>
      <section className={c.pCard} style={rise(p, 0.02)}>
        <p className={c.cardTitle}>
          {t.bills} <span>· {BILLS_DUE}</span>
        </p>
        <div className={c.docs}>{row("bill", t.billName, t.billSub, "bill")}</div>
      </section>
      <section className={c.pCard} style={rise(p, 0.05)}>
        <p className={c.cardTitle}>
          {t.papers} <span>· {papers.length}</span>
        </p>
        <div className={c.docs}>{papers.map((d) => row(d.name, t.doc(d.name), t.shared(d.kind), "paper"))}</div>
      </section>
      <section className={c.pCard} style={rise(p, 0.08)}>
        <p className={c.cardTitle}>
          {t.receipts} <span>· {receipts.length}</span>
        </p>
        <div className={c.docs}>
          {receipts.map((d) => {
            const stage = paid.find((x) => d.name.endsWith(x.name));
            return row(d.name, stage ? t.receipt(stage.name) : t.doc(d.name), stage ? `${amt(stage.amount, s.cur)} · ${t.paidOn(stage.note)}` : t.shared(d.kind), "receipt");
          })}
        </div>
      </section>
    </>
  );
}

/* ———————————————— portal: the page ———————————————— */

export function ClientPortalPage({ uid, p = 1, s = CLIENT_PORTAL_DEFAULT, on, cue }: ScreenProps<ClientPortalState, ClientPortalAction>) {
  const L = PORTAL_LABELS[s.lang];
  const t = T[s.lang];
  const ml = s.lang === "ml";
  const tabs = [
    { id: "home" as const, label: L.home, icon: House },
    { id: "live" as const, label: L.live, icon: Video },
    { id: "money" as const, label: L.money, icon: Wallet },
    { id: "approvals" as const, label: L.approvals, icon: KeyRound },
    { id: "documents" as const, label: L.documents, icon: FileText },
  ];
  const waiting = s.step === "done" ? WAITING - 1 : WAITING;
  /** the rate's label shows wherever a dirham figure does: money, approvals and documents */
  const fx = s.cur === "AED" && (s.tab === "money" || s.tab === "approvals" || s.tab === "documents");
  const header = (
    <div className={c.pTop}>
      <span className={c.pBrand}>
        <span className={c.pMark} aria-hidden>
          <Building2 strokeWidth={2} />
        </span>
        {COMPANY.name}
      </span>
      <SampleBadge />
    </div>
  );
  return (
    <PhoneShell
      header={header}
      time={TODAY.dubaiTime.replace(/\s*[ap]m$/i, "")}
      tabs={
        <div className={cx(c.tabsWrap, ml && c.ml)} data-box="tabs" style={ringFor(cue, "tabs")}>
          <PhoneTabs items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} label="Portal sections" />
          {waiting > 0 && (
            <span className={c.tabBadge} aria-label={`${waiting} waiting`}>
              {waiting}
            </span>
          )}
        </div>
      }
    >
      <div className={cx(c.pBody, ml && c.mlBody)}>
        <div className={c.pHead} data-box="title" style={{ ...rise(p, 0), ...ringFor(cue, "title") }}>
          <span className={c.pTitleBox}>
            <b className={c.pTitle}>{t.title}</b>
            <span className={c.pTimes}>
              <Clock aria-hidden strokeWidth={2} />
              {/* two parts that break only between them, so a long line (Malayalam) never runs into the switches */}
              <span>
                <span>{t.times[0]} ·</span> <span>{t.times[1]}</span>
              </span>
            </span>
            {ml && (
              <span className={c.checkTag}>
                <Languages aria-hidden strokeWidth={2} />
                Malayalam: to be checked
              </span>
            )}
            {fx && <FxNote lang={s.lang} />}
          </span>
          <span className={c.pSwitches} data-box="switches" style={ringFor(cue, "switches")}>
            <Segmented
              small
              label="Language"
              value={s.lang}
              items={[
                { id: "en" as const, label: "EN" },
                { id: "ml" as const, label: <span className={c.ml}>മലയാളം</span> },
              ]}
              onChange={on ? (lang) => on({ type: "lang", lang }) : undefined}
              style={{ width: "100%" }}
            />
            <Segmented
              small
              label="Currency"
              value={s.cur}
              items={[
                { id: "INR" as const, label: "₹" },
                { id: "AED" as const, label: "AED" },
              ]}
              onChange={on ? (cur) => on({ type: "cur", cur }) : undefined}
              style={{ width: "100%" }}
            />
          </span>
        </div>
        {/*
          The tab's content scrolls under the title when it is taller than the phone (the Malayalam words run longer,
          and each phone has its own Malayalam font). English fits without a scroll in every tab and both currencies.
          A new tab starts at its top (the key); the ref is the viewer's (see nestedScroll).
        */}
        <div key={`${s.tab} ${s.money} ${s.step}`} className={c.pScroll} ref={on ? (el) => nestedScroll(el) : undefined}>
          {s.tab === "home" && <HomeTab uid={uid} s={s} on={on} p={p} cue={cue} />}
          {s.tab === "live" && <LiveTab uid={uid} s={s} on={on} p={p} cue={cue} />}
          {s.tab === "money" && <MoneyTab s={s} on={on} p={p} cue={cue} />}
          {s.tab === "approvals" && <ApprovalsTab s={s} on={on} p={p} cue={cue} />}
          {s.tab === "documents" && <DocumentsTab s={s} on={on} p={p} />}
        </div>
      </div>
      <Toast show={!!s.toast}>
        {s.toast && <NoteIcon icon={s.toast.icon} />}
        <span className={ml ? c.ml : undefined}>{s.toast?.text}</span>
      </Toast>
    </PhoneShell>
  );
}
