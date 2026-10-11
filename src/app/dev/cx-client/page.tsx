/**
 * Dev preview of Lintora's client screens (src/components/proposals/construction/screens-client.tsx): Site cameras in
 * the laptop frame and the client portal in the phone frame, live with their reducers, plus still frames (the intro
 * at p 0.45 and the tour's rings). 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/cx-client                  both screens, live
 *   /dev/cx-client?only=cameras     one screen (cameras or portal)
 *   /dev/cx-client?still=1          the still frames too
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveCameras, LivePortal, Still } from "./live";

export const metadata: Metadata = { title: "Lintora screens: client", robots: { index: false, follow: false } };

export default async function CxClientPage({ searchParams }: { searchParams: Promise<{ only?: string; still?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, still } = await searchParams;
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: client</h1>
        {show("cameras") && (
          <section data-section="cameras">
            <h2 style={h2}>Site cameras · Owner and PM · laptop</h2>
            <LiveCameras />
          </section>
        )}
        {show("portal") && (
          <section data-section="portal">
            <h2 style={h2}>Client portal · Client · phone</h2>
            <LivePortal />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still screen="cameras" p={0.45} />
            <div style={{ height: 24 }} />
            <Still screen="portal" p={0.45} />
            <h2 style={h2}>Tour rings</h2>
            <Still screen="cameras" cue={{ ring: ["video", "privacy", "t-CAM-4"] }} />
            <div style={{ height: 24 }} />
            <Still screen="cameras" cameras={{ cam: "CAM-2", mode: "timelapse", day: 269, playing: false, split: 0.5, view: "staff", access: {}, toast: null }} cue={{ k: { lapse: 0.42 }, ring: ["scrubber"] }} />
            <div style={{ height: 24 }} />
            <Still screen="portal" portal={{ tab: "money", lang: "en", cur: "INR", money: "where", cam: "CAM-2", playing: false, step: "done", code: "", toast: null }} cue={{ ring: ["packages"] }} />
          </section>
        )}
      </div>
    </div>
  );
}
