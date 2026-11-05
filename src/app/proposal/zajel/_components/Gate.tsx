"use client";

import { useActionState } from "react";
import { unlock, type UnlockState } from "../actions";

/** The password screen: nothing about the proposal beyond whom it is for */
export function Gate() {
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlock, { error: null });
  return (
    <div className="zd-gate" data-lenis-prevent="">
      <p className="zd-gate-brand">
        <span>ZAJEL</span>
        <span aria-hidden>×</span>
        <span className="zd-ml">
          marketlube<span className="zd-ml-dot">.</span>
        </span>
      </p>
      <form action={action} className="zd-gate-form">
        <h1 className="zd-gate-title">A proposal for ZAJEL</h1>
        <p className="zd-gate-lead">Enter the password we sent you to open it.</p>
        <label htmlFor="zd-pw" className="sr-only">
          Password
        </label>
        <div className="zd-gate-row">
          <input
            id="zd-pw"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            autoFocus
            placeholder="Password"
            aria-invalid={state.error ? true : undefined}
            aria-describedby={state.error ? "zd-pw-error" : undefined}
            className="zd-gate-input"
          />
          <button type="submit" className="zd-gate-btn" disabled={pending}>
            {pending ? "Opening…" : "Open"}
          </button>
        </div>
        <p id="zd-pw-error" className="zd-gate-error" role="alert">
          {state.error}
        </p>
      </form>
      <p className="zd-gate-foot">Prepared by Marketlube · hello@marketlube.in</p>
    </div>
  );
}
