/**
 * Home teaser for the e-commerce showcase: a slim strip (about 0.6 of a
 * viewport) of real stores only (max 3). Every tile links to
 * /services/ecommerce-development#stores.
 *
 *   xl       [cream "stores" word block 3][store 3][store 3][store 3]
 *   md–lg    title row, then three tiles across
 *   phones   title row, then a swipe row
 *
 * Hover on a tile scrolls its home-page capture and zooms the window a
 * touch (see showcase.module.css). Server component; <Reveal> is the only
 * client piece.
 */
import Link from "@/components/home/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StoreStage } from "@/components/showcase/Frames";
import { realStores } from "@/content/showcase/ecommerce";
import { cn } from "@/lib/cn";
import s from "@/components/showcase/showcase.module.css";

const HREF = "/services/ecommerce-development#stores";
const SIZES: [string, string, string] = [
  "(min-width: 1280px) 250px, (min-width: 768px) 24vw, 60vw",
  "90px",
  "(min-width: 1280px) 330px, (min-width: 768px) 32vw, 78vw",
];

export function EcommerceStrip() {
  const stores = realStores.slice(0, 3);
  if (!stores.length) return null;

  return (
    <section aria-labelledby="stores-strip-title" className={cn(s.root, s.strip, "container-x section-y-tight")}>
      <div className={s.stripGrid}>
        <div className={s.intro}>
          <div aria-hidden className={s.introBlock}>
            <span className={s.introSmall}>E-commerce</span>
            <span className={s.introWord}>stores</span>
          </div>
          <div className={s.introCaption}>
            <div>
              <h2 id="stores-strip-title" className={s.introTitle}>
                Stores we&rsquo;ve built.
              </h2>
              <p className={s.introLead}>Shops we designed and built for D2C brands.</p>
            </div>
            <Link href={HREF} className={s.allLink}>
              See the stores
              <ArrowRight aria-hidden strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <div className={s.tiles}>
          <Reveal as="ul" stagger={0.08} className={s.tilesList}>
            {stores.map((store) => (
              <li key={store.slug} className={s.tile}>
                <Link href={HREF} className={s.card} style={{ "--panel": store.palette.panel } as CSSProperties}>
                  <StoreStage store={store} compact decorative sizes={SIZES} />
                  <div className={s.tileCaption}>
                    <p className={s.tileName}>{store.name}</p>
                    <p className={s.tileMeta}>
                      {store.category} · {store.platform}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
