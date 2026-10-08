"use client";

/**
 * Code-split entry for the consultation form, as /contact's
 * ContactFormLazy: behind next/dynamic, a page that links one of the three
 * consultation pages prefetches only this wrapper, and the form's chunk
 * (react-hook-form, the checks and the form UI) loads where the form
 * renders. SSR stays on, so the form's HTML is in the page. No `loading`
 * here: the lazy form suspends to ConsultSection's own <Suspense
 * fallback={<ConsultShell />}>, a server-rendered inert copy of the idle
 * form at the same size, so nothing jumps and the placeholder ships no
 * JavaScript.
 */
import dynamic from "next/dynamic";

export const ConsultFormLazy = dynamic(() => import("./ConsultForm").then((mod) => mod.ConsultForm));
