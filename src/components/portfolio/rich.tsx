/**
 * A headline with its bold words between asterisks ("Brands we've *named and drawn*."), as the portfolios' content
 * writes it (src/content/portfolios/types.ts Rich). No hooks: server and client components both draw it.
 */
import { Fragment, type ReactNode } from "react";

export function rich(text: string): ReactNode {
  return text.split("*").map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>));
}

/** The same headline as plain words (a slide's title, an aria-label) */
export const plain = (text: string) => text.replace(/\*/g, "");
