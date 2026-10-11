/**
 * Dev preview of Lintora's sales screens (src/components/proposals/construction/screens-sales.tsx): Leads in the
 * browser frame and the Estimate in the laptop, live with their reducers, plus still frames (the intro at p 0.45 and
 * the tour's rings). 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/cx-sales                 both screens, live
 *   /dev/cx-sales?only=leads      one screen (leads or estimate)
 *   /dev/cx-sales?still=1         the still frames too
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ESTIMATE_DEFAULT, LEADS_DEFAULT } from "@/components/proposals/construction/screens-sales";
import { LiveEstimate, LiveLeads, Still } from "./live";

export const metadata: Metadata = { title: "Lintora screens: sales", robots: { index: false, follow: false } };

export default async function CxSalesPage({ searchParams }: { searchParams: Promise<{ only?: string; still?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, still } = await searchParams;
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: sales</h1>
        {show("leads") && (
          <section data-section="leads">
            <h2 style={h2}>Leads and sales · Sales · browser</h2>
            <LiveLeads />
          </section>
        )}
        {show("estimate") && (
          <section data-section="estimate">
            <h2 style={h2}>Estimate and BOQ · QS and estimator · laptop</h2>
            <LiveEstimate />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still screen="leads" p={0.45} />
            <div style={{ height: 24 }} />
            <Still screen="estimate" p={0.45} />
            <h2 style={h2}>Tour rings and the lift</h2>
            <Still screen="leads" cue={{ ring: ["sameer", "won"], k: { lift: 1 } }} />
            <div style={{ height: 24 }} />
            <Still screen="leads" leads={{ ...LEADS_DEFAULT, sheet: true }} cue={{ ring: ["createBtn"] }} />
            <div style={{ height: 24 }} />
            <Still screen="estimate" cue={{ ring: ["slider", "marginFig"] }} estimate={{ ...ESTIMATE_DEFAULT, profit: 7 }} />
            <div style={{ height: 24 }} />
            <Still screen="estimate" cue={{ ring: ["rateLink"] }} estimate={{ ...ESTIMATE_DEFAULT, rate: true }} />
          </section>
        )}
      </div>
    </div>
  );
}
