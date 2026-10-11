"use client";

/**
 * The finance screens (Accounts, Automations) with their reducers wired, as the viewer will hold them. Dev only.
 */
import { useReducer, type ReactNode } from "react";
import { AppShell, ScreenRoot, TourCursor, type NavKey, type TourCue } from "@/components/proposals/construction/kit";
import { LaptopFrame } from "@/components/proposals/construction/frames";
import {
  ACCOUNTS_DEFAULT,
  AUTOMATIONS_DEFAULT,
  AccountsPage,
  AutomationsPage,
  accountsReduce,
  automationsReduce,
  type AccountsState,
  type AutomationsState,
} from "@/components/proposals/construction/screens-finance";

function Frame({ nav, title, children, cue }: { nav: NavKey; title: string; children: ReactNode; cue?: TourCue }) {
  return (
    <LaptopFrame>
      <ScreenRoot label={`Sample screen: Lintora ${title} (sample data)`}>
        <AppShell active={nav} cue={cue} overlay={cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : undefined}>
          {children}
        </AppShell>
      </ScreenRoot>
    </LaptopFrame>
  );
}

export function LiveAccounts({ init }: { init?: AccountsState }) {
  const [s, d] = useReducer(accountsReduce, init ?? ACCOUNTS_DEFAULT);
  return (
    <div data-live="accounts">
      <Frame nav="accounts" title="Accounts and billing">
        <AccountsPage uid="live-accounts" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

export function LiveAutomations({ init }: { init?: AutomationsState }) {
  const [s, d] = useReducer(automationsReduce, init ?? AUTOMATIONS_DEFAULT);
  return (
    <div data-live="automations">
      <Frame nav="automations" title="Automations and WhatsApp">
        <AutomationsPage uid="live-automations" s={s} on={d} />
      </Frame>
      <pre data-state style={{ color: "#9bacc4", fontSize: 12, marginTop: 8, whiteSpace: "pre-wrap" }}>{JSON.stringify(s)}</pre>
    </div>
  );
}

/** A still frame (no handlers): print, the tour, the intro */
export function Still({ screen, p, cue, accounts, automations }: { screen: "accounts" | "automations"; p?: number; cue?: TourCue; accounts?: AccountsState; automations?: AutomationsState }) {
  return screen === "accounts" ? (
    <Frame nav="accounts" title="Accounts and billing" cue={cue}>
      <AccountsPage uid="still-accounts" p={p} s={accounts} cue={cue} />
    </Frame>
  ) : (
    <Frame nav="automations" title="Automations and WhatsApp" cue={cue}>
      <AutomationsPage uid="still-automations" p={p} s={automations} cue={cue} />
    </Frame>
  );
}
