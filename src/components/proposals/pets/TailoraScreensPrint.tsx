/**
 * TailoraScreensPrint: Tailora's twelve sample screens drawn still, two to an A4 sheet (six sheets), for the
 * proposal's print layout and its PDF. Server-safe, no JavaScript of its own. Hidden on screen unless `onScreen`
 * (the dev preview). Each sheet is one <section> that starts a new page, headed "Sample data" (white paper, flat
 * frames: a hairline, no shadow). The parent app sits beside its caption; every caption starts "Sample screen with
 * made-up data".
 */
import type { ReactNode } from "react";
import { PRODUCT } from "./data";
import { DesktopFrame, PhoneFrame, TabletFrame } from "./frames";
import { cx } from "./kit";
import { DEFAULT_SCREENS, SCREEN_DEFS, isScreenId, renderScreen, screenLabel, type ScreenId, type ScreenMeta } from "./registry";
import pr from "./print.module.css";

type Item = ScreenMeta & { id: ScreenId };

function Caption({ item, beside }: { item: Item; beside?: boolean }) {
  return (
    <figcaption className={cx(pr.cap, beside && pr.capBeside)}>
      <span className={pr.sample}>Sample screen with made-up data</span>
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
  const screen = renderScreen(item.id, { uid: `tlp-${item.id}`, label: screenLabel(item.title), still: true });
  if (def.frame === "phone")
    return (
      <figure className={pr.phoneBeside}>
        <div className={pr.phoneBox}>
          <PhoneFrame flat>{screen}</PhoneFrame>
        </div>
        <Caption item={item} beside />
      </figure>
    );
  return (
    <figure className={def.frame === "tablet" ? pr.tablet : pr.desk}>
      {def.frame === "tablet" ? (
        <TabletFrame title={def.bar} flat>
          {screen}
        </TabletFrame>
      ) : (
        <DesktopFrame title={def.bar} route={def.route} flat>
          {screen}
        </DesktopFrame>
      )}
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

export function TailoraScreensPrint({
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
