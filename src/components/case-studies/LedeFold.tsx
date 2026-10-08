/**
 * A long intro or note, folded on phones and tablets: the first sentence
 * shows, the rest sits behind "Read more" (native <details>, still in the
 * HTML). From lg up the fold is open and inline (case.module.css
 * .inlineFold, the same breakpoint), so the text reads as one unbroken
 * paragraph, exactly as before. A short rest
 * (≤ 160 characters, about three lines at 390) is left in view: folding it
 * would save less than the "Read more" row costs. Render it inside a <div>,
 * never a <p> (a <details> can't sit inside a paragraph). Zero JS.
 */
import { Disclosure } from "@/components/ui/Disclosure";
import s from "./case.module.css";

/** A rest this short (about three lines at 390) stays in view: folding it saves less than the fold costs */
export const LEDE_MIN_REST = 160;

/** The text's first sentence and the rest ("" when there's nothing worth folding) */
export function splitLede(text: string): [string, string] {
  const m = /^(.+?[.!?]["”’)]*)\s+(\S[\s\S]*)$/.exec(text);
  return m && m[2].length > LEDE_MIN_REST ? [m[1], m[2]] : [text, ""];
}

export function LedeFold({ text }: { text: string }) {
  const [lede, rest] = splitLede(text);
  if (!rest) return <>{text}</>;
  return (
    <>
      {lede}{" "}
      <Disclosure
        variant="more"
        openFrom="lg"
        summary="Read more"
        summaryOpen="Show less"
        className={s.inlineFold}
        contentClassName="pt-1 lg:inline lg:pt-0"
      >
        {rest}
      </Disclosure>
    </>
  );
}
