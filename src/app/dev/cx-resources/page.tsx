/**
 * Dev preview of Lintora's resource screens (src/components/proposals/construction/screens-resources.tsx): Equipment
 * and fleet, and Workforce and payroll, in the laptop frame, live with their reducers, plus still frames (the intro
 * at p 0.45 and the tour's rings). 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/cx-resources                    both screens, live
 *   /dev/cx-resources?only=equipment     one screen (equipment or workforce)
 *   /dev/cx-resources?still=1            the still frames too
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveEquipment, LiveWorkforce, Still } from "./live";

export const metadata: Metadata = { title: "Lintora screens: resources", robots: { index: false, follow: false } };

export default async function CxResourcesPage({ searchParams }: { searchParams: Promise<{ only?: string; still?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, still } = await searchParams;
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px", overflowX: "clip" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: resources</h1>
        {show("equipment") && (
          <section data-section="equipment">
            <h2 style={h2}>Equipment and fleet · Fleet manager · laptop</h2>
            <LiveEquipment />
          </section>
        )}
        {show("workforce") && (
          <section data-section="workforce">
            <h2 style={h2}>Workforce, attendance and payroll · HR and supervisor · laptop</h2>
            <LiveWorkforce />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still screen="equipment" p={0.45} />
            <div style={{ height: 24 }} />
            <Still screen="workforce" p={0.45} cue={{ k: { ticks: 0.5 } }} />
            <h2 style={h2}>Tour rings</h2>
            <Still screen="equipment" cue={{ ring: ["fuel", "fuelAlert", "m-EQ-01", "filter"] }} />
            <div style={{ height: 24 }} />
            <Still screen="workforce" cue={{ ring: ["gangs", "phone", "sites"] }} />
            <div style={{ height: 24 }} />
            <Still screen="workforce" workforce={{ site: "dubai", lang: "hi", helped: [], sheet: false, wps: true }} cue={{ ring: ["wps"], k: { wps: 0.5 } }} />
            <div style={{ height: 24 }} />
            <Still screen="workforce" workforce={{ site: "P-102", lang: "hi", helped: [], sheet: true, wps: false }} cue={{ ring: ["sheet"] }} />
            <div style={{ height: 24 }} />
            <Still screen="equipment" equipment={{ filter: "all", open: "EQ-10", from: null, day: 5, moved: false }} cue={{ ring: ["moveBtn", "m-EQ-10"] }} />
          </section>
        )}
      </div>
    </div>
  );
}
