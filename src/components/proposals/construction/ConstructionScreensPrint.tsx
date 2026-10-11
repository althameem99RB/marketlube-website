/**
 * ConstructionScreensPrint: Lintora's sixteen sample screens drawn still, two to an A4 sheet (eight sheets), for the
 * proposal's print layout and its PDF. Server-safe, no JavaScript of its own. Hidden on screen unless `onScreen` (the
 * dev preview). Each sheet is one <section> that starts a new page, headed "Sample data" (white paper, flat frames: a
 * hairline, no shadow). The laptop's screens print in the flat browser frame, so the screen itself is larger on the
 * page; the site tablet keeps its bumpers; the client's phone sits beside its caption. Every caption starts "Sample
 * screen with made-up data".
 */
import type { ReactNode } from "react";
import { PRODUCT } from "./data";
import { cx } from "./kit";
import { DEFAULT_SCREENS, SCREEN_DEFS, framed, isScreenId, renderScreen, screenLabel, type ScreenId, type ScreenMeta } from "./registry";
import pr from "./print.module.css";

type Item = ScreenMeta & { id: ScreenId };

function Caption({ item, beside }: { item: Item; beside?: boolean }) {
  return (
    <figcaption className={cx(pr.cap, beside && pr.capBeside)}>
      <span className={pr.sample}>
        <i aria-hidden />
        Sample screen with made-up data
      </span>
      <span className={pr.title}>
        {item.title}
        {item.addOn && <span className={pr.addOn}>Add-on</span>}
        <span className={pr.role}>{item.role}</span>
      </span>
      <span className={pr.text}>{item.caption}</span>
      {item.proof && <span className={pr.proof}>{item.proof}</span>}
    </figcaption>
  );
}

function Shot({ item }: { item: Item }) {
  const def = SCREEN_DEFS[item.id];
  const screen = renderScreen(item.id, { uid: `lcp-${item.id}`, label: screenLabel(item.title), still: true });
  if (def.frame === "phone")
    return (
      <figure className={pr.phoneBeside}>
        <div className={pr.phoneBox}>{framed(item.id, screen, { paper: true })}</div>
        <Caption item={item} beside />
      </figure>
    );
  return (
    <figure className={def.frame === "tablet" ? pr.tablet : pr.desk}>
      {framed(item.id, screen, { paper: true })}
      <Caption item={item} />
    </figure>
  );
}

function SheetHead({ children }: { children: ReactNode }) {
  return (
    <div className={pr.head}>
      <span className={pr.headText}>{children}</span>
      <span className={pr.badge}>
        <i aria-hidden />
        Sample data
      </span>
    </div>
  );
}

export function ConstructionScreensPrint({
  screens = DEFAULT_SCREENS,
  productName = PRODUCT,
  className,
  onScreen = false,
}: {
  screens?: readonly ScreenMeta[];
  productName?: string;
  className?: string;
  onScreen?: boolean;
}) {
  const list = screens.filter((x): x is Item => isScreenId(x.id));
  const pages: Item[][] = [];
  for (let i = 0; i < list.length; i += 2) pages.push(list.slice(i, i + 2));
  return (
    <div className={cx(pr.root, className)} data-on-screen={onScreen || undefined}>
      {pages.map((pair, i) => (
        <section key={pair.map((x) => x.id).join("+")} className={pr.sheet}>
          <SheetHead>
            {productName} sample screens · {i + 1} of {pages.length}
          </SheetHead>
          {pair.map((x) => (
            <Shot key={x.id} item={x} />
          ))}
        </section>
      ))}
    </div>
  );
}
