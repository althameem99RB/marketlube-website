/**
 * Phone screens: the student (or parent) login, the student's record and
 * the driver's day. Drawn at 390 x 844 design pixels inside kit PhoneApp.
 * RecordBody is shared with the office side sheet (student search, tour).
 * DriverDay takes `onToggle` in the interactive viewer: each student chip
 * is then a button that cycles waiting, picked up, absent.
 */
import {
  Bell,
  Bus,
  Check,
  ChevronLeft,
  Clock,
  Eye,
  Fuel,
  Gauge,
  GraduationCap,
  Lock,
  MapPin,
  Flag,
  Smartphone,
  Sunrise,
  Sunset,
  UserRound,
  X,
} from "lucide-react";
import { DRIVER_DAY, DRIVER_DEFAULT, RECORD, TODAY, type StopState } from "./data";
import { easeOutCubic, kwd, num, span } from "./format";
import { FeePill, IconTile, Mark, PhoneApp, cx, ringStyle, tintClass } from "./kit";
import s from "./sd.module.css";

/* ———————————————— Student login ———————————————— */

export function StudentLoginScreen({ typed = 9, dots = 8, ring }: { typed?: number; dots?: number; ring?: number }) {
  const id = RECORD.id.slice(0, typed);
  return (
    <PhoneApp tabs={false} tone="white">
      <div className={s.login}>
        <div className={cx(s.loginHero, tintClass("sky"))}>
          <Mark size={48} />
          <span className={s.loginBrand}>SafarDesk</span>
          <span className={s.loginTag}>Your school bus, fees and attendance</span>
          <svg className={s.loginRoute} viewBox="0 0 300 60" aria-hidden>
            <path d="M12 44 C70 44 70 16 128 16 S186 44 244 44 288 30 288 30" fill="none" stroke="#9DB4FF" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" />
            <circle cx="12" cy="44" r="7" fill="#3448E8" />
            <circle cx="128" cy="16" r="6" fill="#fff" stroke="#3448E8" strokeWidth="3" />
            <circle cx="244" cy="44" r="6" fill="#fff" stroke="#3448E8" strokeWidth="3" />
          </svg>
        </div>
        <div className={s.loginForm}>
          <p className={s.loginTitle}>Sign in</p>
          <p className={s.loginLead}>Use the student ID and password from your transport office.</p>
          <div className={s.field}>
            <span className={s.fieldLabel}>Student ID</span>
            <span className={cx(s.input, typed > 0 && typed < 9 && s.inputOn)}>
              <UserRound aria-hidden className={s.inputIcon} strokeWidth={2} />
              <span className={id ? s.inputVal : s.placeholder}>{id || "For example STU-24017"}</span>
            </span>
          </div>
          <div className={s.field}>
            <span className={s.fieldLabel}>Password</span>
            <span className={cx(s.input, typed >= 9 && dots < 8 && s.inputOn)}>
              <Lock aria-hidden className={s.inputIcon} strokeWidth={2} />
              <span className={s.inputVal}>{"•".repeat(dots)}</span>
              <Eye aria-hidden className={s.inputEye} strokeWidth={2} />
            </span>
          </div>
          <span className={s.signIn} style={ringStyle(ring)}>
            Sign in
          </span>
          <p className={s.forgot}>
            Forgot your password? <span className={s.forgotLink}>Ask your transport office.</span>
          </p>
        </div>
        <div className={cx(s.install, tintClass("mint"))}>
          <IconTile icon={Smartphone} tint="white" size={36} />
          <span>
            <span className={s.installTitle}>Add it to your home screen</span>
            <span className={s.installNote}>It opens like an app. No app store needed.</span>
          </span>
        </div>
      </div>
    </PhoneApp>
  );
}

/* ———————————————— Student record (phone and office side sheet) ———————————————— */

export function RecordBody({ uid: _uid, p = 1, feesP = 1, variant }: { uid: string; p?: number; /** Tour: the fee months landing, 0 to 1 */ feesP?: number; variant: "phone" | "sheet" }) {
  const present = RECORD.calendar.flat().filter((d) => d && d.s === "p").length;
  const absent = RECORD.calendar.flat().filter((d) => d && d.s === "a").length;
  let k = 0;
  return (
    <div className={cx(s.record, variant === "sheet" && s.recordSheet)}>
      <div className={cx(s.recHead, tintClass("sky"))}>
        <span className={s.recAvatar} aria-hidden>
          <GraduationCap strokeWidth={1.9} />
        </span>
        <span className={s.recId}>
          <span className={s.recIdText}>{RECORD.id}</span>
          <span className={s.recJoined}>Student since {RECORD.joined}</span>
        </span>
        <span className={s.recActive}>Active</span>
        <span className={s.recAddr}>
          <MapPin aria-hidden className={s.recAddrIcon} strokeWidth={2} />
          Block {RECORD.block}, Street {RECORD.street}, {RECORD.area}
        </span>
      </div>
      <div className={s.recTiles}>
        <div className={s.recTile}>
          <span className={s.recTileLabel}>
            <Bus aria-hidden className={s.recTileIcon} strokeWidth={2} />
            Bus and route
          </span>
          <span className={s.recTileValue}>{RECORD.bus}</span>
          <span className={s.recTileNote}>
            {RECORD.route}, {RECORD.routeName}
          </span>
        </div>
        <div className={s.recTile}>
          <span className={s.recTileLabel}>
            <UserRound aria-hidden className={s.recTileIcon} strokeWidth={2} />
            On board
          </span>
          <span className={s.recTileValue}>{RECORD.driver}</span>
          <span className={s.recTileNote}>Attendant {RECORD.attendant}</span>
        </div>
        <div className={cx(s.recTile, tintClass("butter"))}>
          <span className={s.recTileLabel}>
            <Sunrise aria-hidden className={s.recTileIcon} strokeWidth={2} />
            Pickup
          </span>
          <span className={s.recTileValue}>{RECORD.pickup}</span>
          <span className={s.recTileNote}>Sunday to Thursday</span>
        </div>
        <div className={cx(s.recTile, tintClass("lavender"))}>
          <span className={s.recTileLabel}>
            <Sunset aria-hidden className={s.recTileIcon} strokeWidth={2} />
            Drop
          </span>
          <span className={s.recTileValue}>{RECORD.drop}</span>
          <span className={s.recTileNote}>At home, same stop</span>
        </div>
      </div>
      <div className={s.recCard}>
        <div className={s.recCardHead}>
          <span className={s.recCardTitle}>Attendance in October</span>
          <span className={s.recCardMeta}>
            {present} of {present + absent} days
          </span>
        </div>
        <div className={s.cal}>
          {["Sun", "Mon", "Tue", "Wed", "Thu"].map((d) => (
            <span key={d} className={s.calHead}>
              {d}
            </span>
          ))}
          {RECORD.calendar.slice(0, 3).flat().map((d, i) => {
            if (!d) return <span key={i} />;
            const o = easeOutCubic(span(p, 0.1 + (k++ / 30) * 0.6, 0.35 + (k / 30) * 0.6));
            return (
              <span key={i} className={cx(s.calDay, d.s === "p" && s.calP, d.s === "a" && s.calA)} style={{ opacity: d.s === "f" ? 1 : 0.25 + 0.75 * o }}>
                {d.d}
              </span>
            );
          })}
        </div>
      </div>
      <div className={s.recCard}>
        <div className={s.recCardHead}>
          <span className={s.recCardTitle}>Fees by month</span>
          <span className={s.recCardMeta}>KWD {kwd(RECORD.monthly)} a month</span>
        </div>
        <ul className={s.recFees}>
          {RECORD.months.slice(1).map((m, i) => {
            const o = feesP >= 1 ? 1 : easeOutCubic(span(feesP, i * 0.25, i * 0.25 + 0.4));
            return (
              <li key={m.month}>
                <span className={s.recFeeText}>
                  <span className={s.recFeeMonth}>{m.month}</span>
                  <span className={s.recFeeNote}>{m.note}</span>
                </span>
                <span style={o < 1 ? { opacity: o, transform: `scale(${0.8 + 0.2 * o})` } : undefined}>
                  <FeePill state={m.state} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function StudentRecordScreen({ uid, p = 1 }: { uid: string; p?: number }) {
  return (
    <PhoneApp tab="home">
      <div className={s.appBar}>
        <span className={s.appBarBtn} aria-hidden>
          <ChevronLeft strokeWidth={2.2} />
        </span>
        <span className={s.appBarTitle}>My transport</span>
        <span className={s.appBarBtn} aria-hidden>
          <Bell strokeWidth={2} />
        </span>
      </div>
      <RecordBody uid={uid} p={p} variant="phone" />
    </PhoneApp>
  );
}

/* ———————————————— Driver's day ———————————————— */

const NEXT: Record<StopState, StopState> = { wait: "in", in: "absent", absent: "wait" };
export const nextStopState = (x: StopState) => NEXT[x];

export function DriverDayScreen({
  states = DRIVER_DEFAULT,
  onToggle,
  ring,
  press,
  visible = 5,
  scroll = 0,
  overlay,
}: {
  states?: StopState[][];
  onToggle?: (stop: number, idx: number) => void;
  /** Tour: a ring on one stop */
  ring?: { stop: number; o: number };
  /** Tour: the chip being pressed shrinks a touch */
  press?: { stop: number; o: number };
  visible?: number;
  /** Tour: the stop list scrolled up by this many design pixels */
  scroll?: number;
  overlay?: React.ReactNode;
}) {
  const all = states.flat();
  const picked = all.filter((x) => x === "in").length;
  const absent = all.filter((x) => x === "absent").length;
  const waiting = all.length - picked - absent;
  const doneStops = states.filter((st) => st.every((x) => x !== "wait")).length;
  const current = states.findIndex((st) => st.some((x) => x === "wait"));
  return (
    <PhoneApp tab="trips" overlay={overlay}>
      <div className={s.drvHead}>
        <span>
          <span className={s.drvTitle}>{DRIVER_DAY.trip}</span>
          <span className={s.drvSub}>
            {TODAY.short.replace(", 2026", "")}, {DRIVER_DAY.bus}, {DRIVER_DAY.route} {DRIVER_DAY.routeName}
          </span>
        </span>
        <span className={cx(s.avatar, tintClass("butter"))} aria-hidden>
          DR
        </span>
      </div>
      <div className={cx(s.drvTrip, tintClass("sky"))}>
        <div className={s.drvTripTop}>
          <span className={s.drvLive}>
            <i className={s.liveDot} />
            Trip started {DRIVER_DAY.started}
          </span>
          <span className={s.drvStops}>
            {doneStops} of {states.length} stops
          </span>
        </div>
        <div className={s.segBar} aria-hidden>
          {states.map((st, i) => (
            <i
              key={i}
              className={cx(st.every((x) => x !== "wait") ? s.segDone : i === current ? s.segNow : undefined)}
            />
          ))}
        </div>
        <div className={s.drvCounts}>
          <span>
            <b>{picked}</b> picked up
          </span>
          <span>
            <b>{absent}</b> absent
          </span>
          <span>
            <b>{waiting}</b> waiting
          </span>
        </div>
      </div>
      <ol className={s.stops} style={scroll ? ({ "--sd-scroll": `calc(var(--sdpx) * ${-scroll})` } as React.CSSProperties) : undefined}>
        {DRIVER_DAY.stops.slice(0, visible).map((stop, i) => {
          const st = states[i];
          const done = st.every((x) => x !== "wait");
          const isNow = i === current;
          return (
            <li key={stop.time} className={cx(s.stop, isNow && s.stopNow)} style={ring && ring.stop === i ? ringStyle(ring.o) : undefined}>
              <span className={cx(s.stopNo, done && s.stopNoDone, isNow && s.stopNoNow)} aria-hidden>
                {done ? <Check strokeWidth={3} /> : i + 1}
              </span>
              <span className={s.stopBody}>
                <span className={s.stopTop}>
                  <span className={s.stopPlace}>{stop.place}</span>
                  <span className={s.stopTime}>
                    <Clock aria-hidden className={s.stopClock} strokeWidth={2.2} />
                    {stop.time}
                  </span>
                </span>
                <span className={s.chips}>
                  {stop.students.map((id, j) => {
                    const v = st[j];
                    const label = v === "in" ? "Picked up" : v === "absent" ? "Absent" : "Tap to mark";
                    const pressed = press && press.stop === i ? 1 - 0.06 * press.o : 1;
                    const inner = (
                      <>
                        {v === "in" ? (
                          <Check aria-hidden className={s.chipIcon} strokeWidth={3} />
                        ) : v === "absent" ? (
                          <X aria-hidden className={s.chipIcon} strokeWidth={3} />
                        ) : (
                          <i className={s.chipRing} aria-hidden />
                        )}
                        <span className={s.chipId}>{id}</span>
                        <span className={s.chipState}>{label}</span>
                      </>
                    );
                    const cls = cx(s.chip, v === "in" && s.chipIn, v === "absent" && s.chipAbsent);
                    return onToggle ? (
                      <button
                        key={id}
                        type="button"
                        className={cls}
                        onClick={() => onToggle(i, j)}
                        aria-label={`${id}: ${v === "in" ? "picked up" : v === "absent" ? "absent" : "waiting"}. Tap to change.`}
                      >
                        {inner}
                      </button>
                    ) : (
                      <span key={id} className={cls} style={pressed !== 1 ? { transform: `scale(${pressed})` } : undefined}>
                        {inner}
                      </span>
                    );
                  })}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className={s.drvEnd}>
        <div className={s.drvMeters}>
          <span className={s.meter}>
            <Gauge aria-hidden className={s.meterIcon} strokeWidth={2} />
            <span>
              <span className={s.meterLabel}>Odometer at start</span>
              <span className={s.meterValue}>{num(DRIVER_DAY.odometerStart)} km</span>
            </span>
          </span>
          <span className={s.meter}>
            <Fuel aria-hidden className={s.meterIcon} strokeWidth={2} />
            <span>
              <span className={s.meterLabel}>Fuel added</span>
              <span className={s.meterValue}>
                {DRIVER_DAY.fuel.litres} L, KWD {kwd(DRIVER_DAY.fuel.kwd)}
              </span>
            </span>
          </span>
        </div>
        <span className={s.endTrip}>
          <Flag aria-hidden className={s.endTripIcon} strokeWidth={2.2} />
          End trip at school
        </span>
      </div>
    </PhoneApp>
  );
}
