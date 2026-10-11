/**
 * Dev preview of Lintora's owner screens (src/components/proposals/construction/screens-owner.tsx): Today and Ask
 * Lintora in the laptop frame, live with their reducers, plus still frames (the intro at p 0.45 and the tour's
 * rings). 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/cx-owner                 both screens, live
 *   /dev/cx-owner?only=today      one screen (today or ask)
 *   /dev/cx-owner?still=1         the still frames too
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TODAY_DEFAULT } from "@/components/proposals/construction/screens-owner";
import { LiveAsk, LiveToday, Still } from "./live";

export const metadata: Metadata = { title: "Lintora screens: owner", robots: { index: false, follow: false } };

export default async function CxOwnerPage({ searchParams }: { searchParams: Promise<{ only?: string; still?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, still } = await searchParams;
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  return (
    // overflow-x clip: the laptop frame's base reaches past its box (frames.module.css), which must not scroll the page sideways
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px", overflowX: "clip" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: owner</h1>
        {show("today") && (
          <section data-section="today">
            <h2 style={h2}>Today · Owner · laptop</h2>
            <LiveToday />
          </section>
        )}
        {show("ask") && (
          <section data-section="ask">
            <h2 style={h2}>Ask Lintora · Owner (add-on) · laptop</h2>
            <LiveAsk />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still screen="today" p={0.45} />
            <div style={{ height: 24 }} />
            <Still screen="ask" p={1} cue={{ k: { typed: 0.6, answer: 0 } }} />
            <div style={{ height: 24 }} />
            <Still screen="ask" p={1} cue={{ k: { typed: 1, answer: 0 } }} />
            <h2 style={h2}>Company views</h2>
            <Still screen="today" today={{ ...TODAY_DEFAULT, company: "india" }} />
            <div style={{ height: 24 }} />
            <Still screen="today" today={{ ...TODAY_DEFAULT, company: "dubai" }} />
            <h2 style={h2}>Tour rings</h2>
            <Still screen="today" cue={{ ring: ["p-P-101", "cash", "al-pour", "ap-CO-03", "switch"] }} />
            <div style={{ height: 24 }} />
            <Still screen="today" today={{ company: "group", filter: null, done: [], acted: [], sheet: "CO-03", approved: [], toast: null, go: null }} cue={{ ring: ["approveBtn"], cursor: { x: 1135, y: 716, down: true } }} />
            <div style={{ height: 24 }} />
            <Still screen="ask" cue={{ ring: ["looked", "confirmBtn"], k: { confirmed: 0 } }} />
          </section>
        )}
      </div>
    </div>
  );
}
