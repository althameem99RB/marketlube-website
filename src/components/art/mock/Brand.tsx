/**
 * Identity concepts: a flat brand board — the wordmark on a solid block of
 * the brand colour, the monogram, the palette as stripes with hex codes and
 * the identity on a real photo. Solid tiles, hairline gaps, no chrome.
 */
import s from "./classes";
import { Logo, Photo } from "./parts";
import { cx, inkOn, type MockCtx } from "./util";

export function BrandMock({ c }: { c: MockCtx }) {
  const swatches = [c.hex.bg, c.hex.ac, c.hex.ink, c.hex.soft];
  // wordmark size from its length so long names never overflow the tile
  const fs = Math.min(4.6, 58 / Math.max(5, c.brand.length));

  return (
    <div className={cx(s.board, s.bBrand)}>
      <div className={cx(s.bbTile, s.bbWord)}>
        <span className={s.bbWordmark} style={{ ["--fs" as string]: fs }}>
          {c.brand}
        </span>
        <span className={s.bbTag}>{c.headline}</span>
      </div>
      <Photo c={c} k={0} w={0.6} className={cx(s.bbTile, s.bbPhoto)}>
        <span className={s.bbScrim} />
        <Logo c={c} className={s.bbPhotoLogo} />
      </Photo>
      <div className={cx(s.bbTile, s.bbMono)}>
        <span className={s.bbMark}>{c.mark}</span>
      </div>
      <div className={cx(s.bbTile, s.bbPal)}>
        {swatches.map((hex, i) => (
          <span key={i} style={{ background: hex, color: inkOn(hex) }}>
            <small>{hex}</small>
          </span>
        ))}
      </div>
    </div>
  );
}
