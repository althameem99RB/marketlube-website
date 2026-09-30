"use client";

/**
 * Code-split entry for the brief form. Header/hero links prefetch /contact
 * on every page; importing ContactForm straight into the page put its chunk
 * (react-hook-form + the lead schema + the form UI) into that prefetch, so
 * every route downloaded it. Behind next/dynamic, the prefetch only carries
 * this tiny wrapper; the form chunk loads when /contact actually renders.
 * SSR stays on: the form's HTML is in the page, and the chunk is preloaded
 * on a direct visit. No `loading` here on purpose: the lazy form suspends
 * to the page's own <Suspense fallback={<BriefShell />}>, a server-rendered
 * inert copy of the idle form built from the same parts, so nothing jumps
 * and the placeholder ships no JavaScript.
 */
import dynamic from "next/dynamic";

export const ContactFormLazy = dynamic(() => import("./ContactForm").then((mod) => mod.ContactForm));
