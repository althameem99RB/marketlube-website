/**
 * TransportScreensPrint: all nine SafarDesk sample screens, drawn still,
 * two to an A4 page, for the proposal's print layout and PDF.
 *
 * Server component, no JavaScript. Hidden on screen by default and shown in
 * print (pass `onScreen` to show it on screen too, for a print preview page).
 * Each A4 sheet is one <section> that starts a new page. Two office
 * screens stack; two phone screens stand side by side; an office screen and
 * a phone screen stack, with the phone's caption beside it. A sheet needs
 * about 150 x 240 mm, so it fits an A4 page with margins up to 20 mm (and
 * the optional `title` on the first sheet). White paper, dark text, the
 * frames drawn flat (a hairline, no shadow).
 */
import { DesktopFrame, PhoneFrame } from "./frames";
import { DEFAULT_SCREENS, SCREEN_DEFS, isScreenId, renderScreen, type ScreenId, type ScreenMeta } from "./registry";
import pr from "./print.module.css";

type Item = ScreenMeta & { id: ScreenId };

function Caption({ item }: { item: Item }) {
  return (
    <figcaption className={pr.cap}>
      <span className={pr.sample}>Sample screen with made-up data</span>
      <span className={pr.title}>
        {item.title} <span className={pr.role}>{item.role}</span>
      </span>
      <span className={pr.text}>{item.caption}</span>
    </figcaption>
  );
}

function Desk({ item }: { item: Item }) {
  return (
    <figure className={pr.desk}>
      <DesktopFrame title={SCREEN_DEFS[item.id].bar} flat>
        {renderScreen(item.id, { uid: `sdp-${item.id}`, role: item.role })}
      </DesktopFrame>
      <Caption item={item} />
    </figure>
  );
}

function Phone({ item, beside }: { item: Item; beside?: boolean }) {
  return (
    <figure className={beside ? pr.phoneBeside : pr.phone}>
      <div className={pr.phoneBox}>
        <PhoneFrame flat>{renderScreen(item.id, { uid: `sdp-${item.id}`, role: item.role })}</PhoneFrame>
      </div>
      <Caption item={item} />
    </figure>
  );
}

export function TransportScreensPrint({
  screens = DEFAULT_SCREENS,
  className,
  onScreen = false,
  title,
}: {
  screens?: ScreenMeta[];
  className?: string;
  onScreen?: boolean;
  /** A heading printed at the top of the first sheet (each sheet starts a new page) */
  title?: string;
}) {
  const list = screens.filter((x): x is Item => isScreenId(x.id));
  const pages: Item[][] = [];
  for (let i = 0; i < list.length; i += 2) pages.push(list.slice(i, i + 2));
  const isPhone = (x: Item) => SCREEN_DEFS[x.id].frame === "phone";

  return (
    <div className={[pr.root, className].filter(Boolean).join(" ")} data-on-screen={onScreen || undefined}>
      {pages.map((pair, i) => (
        <section key={pair.map((x) => x.id).join("+")} className={pr.sheet}>
          {i === 0 && title && <p className={pr.heading}>{title}</p>}
          {pair.length === 2 && pair.every(isPhone) ? (
            <div className={pr.phones}>
              {pair.map((x) => (
                <Phone key={x.id} item={x} />
              ))}
            </div>
          ) : (
            pair.map((x) => (isPhone(x) ? <Phone key={x.id} item={x} beside /> : <Desk key={x.id} item={x} />))
          )}
        </section>
      ))}
    </div>
  );
}
