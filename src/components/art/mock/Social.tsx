/**
 * Social concepts: the brand's profile in a phone — bio, highlights and a
 * 3×3 grid that mixes photos with flat colour type posts — and one post
 * shown large beside it, the way a feed plan is presented.
 */
import s from "./classes";
import { Icon, Photo, PhoneFrame } from "./parts";
import { cx, type MockCtx } from "./util";

type Cell = { kind: "photo"; k: number } | { kind: "type"; tone: "ac" | "bg" | "ink"; text: string; big?: boolean };

function grid(c: MockCtx): Cell[] {
  const words = [c.headline, c.info.cta, "New this week", `“${c.info.sub.split(/[.,]/)[0]}”`];
  const a: Cell[] = [
    { kind: "photo", k: 0 },
    { kind: "type", tone: "ac", text: words[0], big: true },
    { kind: "photo", k: 1 },
    { kind: "type", tone: "bg", text: words[3] },
    { kind: "photo", k: 2 },
    { kind: "type", tone: "ink", text: words[1] },
    { kind: "photo", k: 3 },
    { kind: "type", tone: "ac", text: words[2] },
    { kind: "photo", k: 4 },
  ];
  // shift the pattern per brand so grids differ across the archive
  const shift = c.seed % 3;
  return [...a.slice(shift), ...a.slice(0, shift)];
}

/** Post location line: where a brand in that currency would post from */
function place(c: MockCtx) {
  return c.cur === "AED " ? "Dubai" : c.cur === "SAR " ? "Riyadh" : c.cur === "OMR " ? "Muscat" : "Kochi, Kerala";
}

function Post({ c }: { c: MockCtx }) {
  return (
    <div className={cx(s.post, c.theme === "dark" ? s.themeDark : s.themeLight)}>
      <div className={s.postTop}>
        <span className={s.feedAv}>{c.mark}</span>
        <span className={s.feedWho}>
          <b>{c.handle}</b>
          <small>{place(c)}</small>
        </span>
        <Icon name="more" className={s.feedMore} />
      </div>
      <Photo c={c} k={1} w={0.4} className={s.postMedia}>
        <span className={s.postBlock}>
          <span className={s.postLine}>{c.headline}</span>
          <span className={s.postMark}>{c.brand}</span>
        </span>
      </Photo>
      <div className={s.feedActions}>
        <Icon name="heart" />
        <Icon name="chat" />
        <Icon name="send" />
        <Icon name="bookmark" className={s.feedSave} />
      </div>
      <p className={s.feedCap}>
        <b>{c.handle}</b> {c.info.sub}
      </p>
    </div>
  );
}

export function SocialMock({ c }: { c: MockCtx }) {
  return (
    <div className={cx(s.board, s.bSocial)}>
      <div className={s.slotPost}>
        <Post c={c} />
      </div>
      <div className={s.slotMain}>
        <PhoneFrame tone={c.theme}>
          <div className={cx(s.app, s.ig, c.theme === "dark" ? s.themeDark : s.themeLight)}>
            <div className={s.igTop}>
              <Icon name="back" className={s.appTopIcon} />
              <b>{c.handle}</b>
              <Icon name="more" className={s.appTopIcon} />
            </div>
            <div className={s.igHead}>
              <span className={s.igAv}>{c.mark}</span>
              <span className={s.igBio}>
                <b>{c.brand}</b>
                <span>{c.info.sub}</span>
                <small>{c.domain}</small>
              </span>
            </div>
            <div className={s.igBtns}>
              <span className={s.igFollow}>Follow</span>
              <span>Message</span>
            </div>
            <div className={s.igHi}>
              {c.info.nav.map((n, i) => (
                <span key={n} className={s.igHiItem}>
                  <Photo c={c} k={i + 2} w={0.08} className={s.igHiImg} />
                  <small>{n}</small>
                </span>
              ))}
            </div>
            <div className={s.igGrid}>
              {grid(c).map((cell, i) =>
                cell.kind === "photo" ? (
                  <Photo key={i} c={c} k={cell.k} w={0.2} className={s.igCell} />
                ) : (
                  <span key={i} className={cx(s.igCell, s.igType, s[`ig_${cell.tone}`], cell.big && s.igBig)}>
                    {cell.text}
                  </span>
                ),
              )}
            </div>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
