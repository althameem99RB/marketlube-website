/**
 * Dev preview of Lintora's finance screens (src/components/proposals/construction/screens-finance.tsx): Accounts and
 * billing, and Automations and WhatsApp, in the laptop frame, live with their reducers, plus still frames (the intro
 * at p 0.45 and the tour's rings). 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/cx-finance                   both screens, live
 *   /dev/cx-finance?only=accounts     one screen (accounts or automations)
 *   /dev/cx-finance?still=1           the still frames too
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveAccounts, LiveAutomations, Still } from "./live";

export const metadata: Metadata = { title: "Lintora screens: finance", robots: { index: false, follow: false } };

export default async function CxFinancePage({ searchParams }: { searchParams: Promise<{ only?: string; still?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { only, still } = await searchParams;
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: finance</h1>
        {show("accounts") && (
          <section data-section="accounts">
            <h2 style={h2}>Accounts and billing · Accounts and owner · laptop</h2>
            <LiveAccounts />
          </section>
        )}
        {show("automations") && (
          <section data-section="automations">
            <h2 style={h2}>Automations and WhatsApp · Owner and PM · laptop</h2>
            <LiveAutomations />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <Still screen="accounts" p={0.45} />
            <div style={{ height: 24 }} />
            <Still screen="automations" p={0.45} cue={{ k: { preview: 0.3 } }} />
            <h2 style={h2}>Tour rings</h2>
            <Still screen="accounts" cue={{ ring: ["pkg-frame", "week-3"], k: { line: 0.4 } }} />
            <div style={{ height: 24 }} />
            <Still screen="automations" cue={{ ring: ["when", "if", "send", "at"] }} />
          </section>
        )}
      </div>
    </div>
  );
}
