/**
 * Packaging concepts: a small product family photographed on seamless
 * paper — flat brand colours, simple labels, soft contact shadows and a
 * gentle side light. Pack shapes suit the product (pouches for snacks,
 * amber bottles for oils, a flacon for perfume, a carrier bag for gifts).
 */
import s from "./classes";
import { cx, inkOn, type MockCtx } from "./util";

type Pack = "box" | "pouch" | "jar" | "bottle" | "tube" | "tub" | "flacon" | "bag";

const SETS: Record<string, [Pack, Pack, Pack]> = {
  Pepperleaf: ["jar", "pouch", "box"],
  Oudhaus: ["flacon", "box", "bag"],
  Lumira: ["box", "bag", "box"],
  "Aurum Lane": ["box", "bag", "box"],
  Kayavi: ["bottle", "box", "jar"],
  "Coconut Grove": ["bottle", "pouch", "jar"],
  "Dough Republic": ["bag", "box", "pouch"],
  "Crumb & Co.": ["bag", "box", "pouch"],
  "Harvest Bowl": ["pouch", "box", "jar"],
  FitFuel: ["tub", "pouch", "tub"],
  Aveora: ["tube", "bottle", "jar"],
};

const UNIT: Record<Pack, string> = {
  box: "Net wt. 250 g",
  pouch: "Net wt. 200 g",
  jar: "Net wt. 100 g",
  bottle: "100 ml",
  tube: "50 ml",
  tub: "1 kg",
  flacon: "Eau de parfum · 50 ml",
  bag: "",
};

function Label({ c, name, shape }: { c: MockCtx; name: string; shape: Pack }) {
  return (
    <span className={s.pkLabel}>
      <span className={s.pkMark}>{c.mark}</span>
      <span className={s.pkBrand}>{c.brand}</span>
      {shape !== "bag" && <span className={s.pkName}>{name}</span>}
      {UNIT[shape] && <span className={s.pkUnit}>{UNIT[shape]}</span>}
    </span>
  );
}

export function PackagingMock({ c }: { c: MockCtx }) {
  const set = SETS[c.brand] ?? (["pouch", "box", "jar"] as const);
  const others = (c.info.products ?? []).filter((n) => n.toLowerCase() !== c.headline.toLowerCase());
  const names = [c.headline, others[0] ?? c.info.nav[0], others[1] ?? c.info.nav[1]];
  // hero pack in the brand's dark colour, the others in accent and light
  const fills = [c.hex.bg, c.hex.ac, c.hex.ink];

  return (
    <div className={cx(s.board, s.bPack)}>
      <span className={s.pkPanel} />
      <div className={s.pkRow}>
        {[1, 0, 2].map((i) => {
          const shape = set[i];
          const fill = fills[i];
          const band = i === 1 ? c.hex.bg : c.hex.ac;
          return (
            <div
              key={i}
              className={cx(s.pk, s[`pk_${shape}`], i === 0 ? s.pkHero : i === 1 ? s.pkSide : s.pkSmall)}
              style={{
                ["--pc" as string]: fill,
                ["--pt" as string]: inkOn(fill),
                ["--pa" as string]: band,
                ["--pat" as string]: inkOn(band),
              }}
            >
              <span className={s.pkCap} />
              <span className={s.pkBody}>
                <Label c={c} name={names[i]} shape={shape} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
