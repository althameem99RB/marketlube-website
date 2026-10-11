"use client";

/**
 * Dev preview of Lintora's site screens (src/components/proposals/construction/screens-site.tsx): the daily site
 * report and quality, safety and drawings in the rugged site tablet, live with their reducers, plus still frames (the
 * intro at p 0.45, the tour's sync bar half way, every quality tab). Dev only (the /dev layout is a 404 in production).
 *
 *   /dev/cx-site                 both screens, live
 *   /dev/cx-site?only=report     one screen (report or quality)
 *   /dev/cx-site?still=1         the still frames too
 */
import { useReducer, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AppShell, ScreenRoot, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { TabletFrame } from "@/components/proposals/construction/frames";
import { TODAY } from "@/components/proposals/construction/data";
import {
  QUALITY_DEFAULT,
  QualityPage,
  SITE_REPORT_DEFAULT,
  SiteReportPage,
  qualityReduce,
  siteReportReduce,
  type QualityState,
  type QualityTab,
  type SiteReportState,
} from "@/components/proposals/construction/screens-site";

function Frame({ nav, bar, title, children, cue }: { nav: NavKey; bar: string; title: string; children: ReactNode; cue?: TourCue }) {
  return (
    <TabletFrame title={bar} time={TODAY.time.replace(/\s*[ap]m$/i, "")} rugged>
      <ScreenRoot label={`Sample screen: Lintora ${title} (sample data)`}>
        <AppShell active={nav} cue={cue}>
          {children}
        </AppShell>
      </ScreenRoot>
    </TabletFrame>
  );
}

function LiveReport() {
  const [s, d] = useReducer(siteReportReduce, SITE_REPORT_DEFAULT);
  return (
    <div data-live="report">
      <Frame nav="siteReports" bar="Daily site report" title="Daily site report">
        <SiteReportPage uid="live-report" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

function LiveQuality() {
  const [s, d] = useReducer(qualityReduce, QUALITY_DEFAULT);
  return (
    <div data-live="quality">
      <Frame nav="quality" bar="Quality and safety" title="Quality, safety and drawings">
        <QualityPage uid="live-quality" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

function StillReport({ p, cue, s }: { p?: number; cue?: TourCue; s?: SiteReportState }) {
  return (
    <Frame nav="siteReports" bar="Daily site report" title="Daily site report" cue={cue}>
      <SiteReportPage uid="still-report" p={p} s={s} cue={cue} />
    </Frame>
  );
}

function StillQuality({ p, cue, s }: { p?: number; cue?: TourCue; s?: QualityState }) {
  return (
    <Frame nav="quality" bar="Quality and safety" title="Quality, safety and drawings" cue={cue}>
      <QualityPage uid="still-quality" p={p} s={s} cue={cue} />
    </Frame>
  );
}

function Body() {
  const q = useSearchParams();
  const only = q.get("only");
  const still = q.get("still");
  const show = (k: string) => !only || only === k;
  const h2 = { fontSize: 20, fontWeight: 600, margin: "40px 0 12px" } as const;
  const tabs: QualityTab[] = ["safety", "drawings", "snags"];
  return (
    <div style={{ background: "#0b0d12", color: "#ffffff", minHeight: "100vh", padding: "calc(var(--nav-h, 64px) + 24px) 16px 96px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, fontWeight: 600 }}>Lintora screens: site</h1>
        {show("report") && (
          <section data-section="report">
            <h2 style={h2}>Daily site report · Site engineer · rugged tablet</h2>
            <LiveReport />
          </section>
        )}
        {show("quality") && (
          <section data-section="quality">
            <h2 style={h2}>Quality, safety and drawings · QA/QC and safety · rugged tablet</h2>
            <LiveQuality />
          </section>
        )}
        {still && (
          <section data-section="still">
            <h2 style={h2}>Intro at p 0.45</h2>
            <StillReport p={0.45} />
            <h2 style={h2}>Tour: sync half way, rings on the banner and the sync bar</h2>
            <StillReport cue={{ k: { sync: 0.5 }, ring: ["banner"] }} />
            <div style={{ height: 24 }} />
            <StillReport cue={{ k: { sync: 1 }, ring: ["sync"] }} />
            <h2 style={h2}>Report in Hindi, online, changed</h2>
            <StillReport s={{ ...SITE_REPORT_DEFAULT, lang: "hi", online: true, sending: 7, waiting: 0, labour: [6, 10, 2, 3, 2], work: [50, 40, 3, 4], added: 1 }} />
            <h2 style={h2}>Report in Malayalam, offline again after a sync, bright light</h2>
            <StillReport s={{ ...SITE_REPORT_DEFAULT, lang: "ml", online: false, sending: 7, waiting: 0, run: 1, bright: true }} />
            {tabs.map((t) => (
              <div key={t}>
                <h2 style={h2}>Quality: {t}</h2>
                <StillQuality s={{ ...QUALITY_DEFAULT, tab: t }} />
              </div>
            ))}
            <h2 style={h2}>Quality: both ticked and sent, bright light; two RFI drafts on Rev B; closed snags</h2>
            <StillQuality s={{ ...QUALITY_DEFAULT, ticked: ["c06", "c07"], sent: true, bright: true }} />
            <div style={{ height: 24 }} />
            <StillQuality s={{ ...QUALITY_DEFAULT, tab: "drawings", rev: "B", rfis: ["c07", "c06"] }} />
            <div style={{ height: 24 }} />
            <StillQuality s={{ ...QUALITY_DEFAULT, tab: "snags", snags: "closed", pin: "SN-06" }} />
          </section>
        )}
      </div>
    </div>
  );
}

export default function CxSitePage() {
  return (
    <Suspense>
      <Body />
    </Suspense>
  );
}
