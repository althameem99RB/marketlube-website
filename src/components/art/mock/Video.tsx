/**
 * Film concepts: a paused 16:9 player with a letterboxed still, title in
 * the bar and plain controls, plus the vertical cut-down as a reel in a
 * phone. Stills are placeholder photos, never presented as client footage.
 */
import s from "./classes";
import { Icon, Photo, PhoneFrame } from "./parts";
import { cx, type MockCtx } from "./util";

export function VideoMock({ c }: { c: MockCtx }) {
  const played = 22 + (c.seed % 30);
  const total = 30 + (c.seed % 4) * 15;
  const at = Math.round((total * played) / 100);
  const t = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;

  return (
    <div className={cx(s.board, s.bVideo)}>
      <div className={s.slotPlayer}>
        <div className={s.player}>
          <Photo c={c} k={0} w={0.9} className={s.fill} />
          <span className={s.lbTop} />
          <span className={s.lbBottom}>
            <small>{c.brand}</small>
            {c.headline}
          </span>
          <span className={s.playBtn}>
            <Icon name="play" fill className={s.playIcon} />
          </span>
          <span className={s.controls}>
            <Icon name="play" fill className={s.ctrlIcon} />
            <span className={s.track}>
              <i style={{ width: `${played}%` }} />
            </span>
            <span className={s.tc}>
              {t(at)} / {t(total)}
            </span>
            <b className={s.hd}>HD</b>
          </span>
        </div>
      </div>
      <div className={s.slotPhone}>
        <PhoneFrame tone="photo">
          <div className={s.reel}>
            <Photo c={c} k={1} w={0.6} className={s.fill} />
            <span className={s.reelShade} />
            <span className={s.reelSide}>
              <Icon name="heart" />
              <Icon name="chat" />
              <Icon name="send" />
              <Icon name="more" />
            </span>
            <span className={s.reelInfo}>
              <span className={s.reelWho}>
                <span className={s.feedAv}>{c.mark}</span>
                <b>{c.handle}</b>
                <span className={s.reelFollow}>Follow</span>
              </span>
              <span className={s.reelCap}>{c.headline}</span>
              <span className={s.reelAudio}>
                <Icon name="music" className={s.reelNote} /> Original audio · {c.brand}
              </span>
            </span>
            <span className={s.reelBar}>
              <i style={{ width: `${played + 18}%` }} />
            </span>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}
