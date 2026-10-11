"use client";
/**
 * The dev page's live screens: each office-b page with its reducer, so the
 * viewer's interactions (plan §4.4 rows 6, 8 and 9) can be clicked through
 * before lane J's viewer exists. Dev only (the /dev layout is a 404 in
 * production).
 */
import { useReducer } from "react";
import { AppShell, OdantaRoot, type NavKey } from "@/components/proposals/dental/kit";
import { DesktopFrame } from "@/components/proposals/dental/frames";
import {
  ACCOUNTS_DEFAULT,
  AccountsPage,
  PATIENT_DEFAULT,
  PatientPage,
  STOCK_DEFAULT,
  StockPage,
  accountsReduce,
  patientReduce,
  stockReduce,
} from "@/components/proposals/dental/office-b";

function Frame({ title, route, nav, label, children }: { title: string; route: string; nav: NavKey; label: string; children: React.ReactNode }) {
  return (
    <DesktopFrame title={title} route={route}>
      <OdantaRoot label={`Sample screen: Odanta ${label} (sample data)`}>
        <AppShell active={nav}>{children}</AppShell>
      </OdantaRoot>
    </DesktopFrame>
  );
}

export function LivePatient({ w }: { w: number }) {
  const [s, dispatch] = useReducer(patientReduce, PATIENT_DEFAULT);
  return (
    <div style={{ width: w }} data-live="patient">
      <Frame title="Patient and tooth chart" route="/patients/KKD-2318" nav="patients" label="patient and tooth chart, live">
        <PatientPage uid="live-patient" s={s} on={dispatch} />
      </Frame>
      <pre style={{ marginTop: 8, fontSize: 12, color: "#c3d2e7", whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveAccounts({ w }: { w: number }) {
  const [s, dispatch] = useReducer(accountsReduce, ACCOUNTS_DEFAULT);
  return (
    <div style={{ width: w }} data-live="accounts">
      <Frame title="Accounts" route="/accounts" nav="accounts" label="accounts, live">
        <AccountsPage uid="live-accounts" s={s} on={dispatch} />
      </Frame>
      <pre style={{ marginTop: 8, fontSize: 12, color: "#c3d2e7" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveStock({ w }: { w: number }) {
  const [s, dispatch] = useReducer(stockReduce, STOCK_DEFAULT);
  return (
    <div style={{ width: w }} data-live="stock">
      <Frame title="Stock" route="/stock" nav="stock" label="stock, live">
        <StockPage uid="live-stock" s={s} on={dispatch} />
      </Frame>
      <pre style={{ marginTop: 8, fontSize: 12, color: "#c3d2e7" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}
