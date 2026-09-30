/**
 * Website and online-store concepts: a real browser window (light chrome,
 * traffic lights, domain) with a believable page — nav, hero with a real
 * photo, content row — plus the phone version overlapping its corner, the
 * way sites are presented in a pitch deck.
 */
import s from "./classes";
import { BrowserFrame, Icon, Logo, Photo, PhoneFrame, ProductShot, price, shapesFor } from "./parts";
import { AppScreen } from "./Phone";
import { cx, type MockCtx } from "./util";

const EYEBROW = ["Now booking", "New this season", "Introducing", "Welcome"] as const;

function SiteNav({ c, onPhoto = false }: { c: MockCtx; onPhoto?: boolean }) {
  return (
    <div className={cx(s.nav, onPhoto && s.navOnPhoto)}>
      <Logo c={c} />
      <span className={s.navLinks}>
        {c.info.nav.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
      <span className={s.btn}>{c.info.cta}</span>
    </div>
  );
}

function Buttons({ c }: { c: MockCtx }) {
  return (
    <span className={s.btnRow}>
      <span className={s.btn}>{c.info.cta}</span>
      <span className={s.btnGhost}>
        Learn more <Icon name="chevron" className={s.btnIcon} />
      </span>
    </span>
  );
}

/** The phone version of the page (reused by the storefront via AppScreen) */
function MobileSite({ c }: { c: MockCtx }) {
  return (
    <div className={cx(s.msite, c.theme === "dark" ? s.themeDark : s.themeLight)}>
      <div className={s.mnav}>
        <Logo c={c} />
        <Icon name="menu" className={s.mIcon} />
      </div>
      <Photo c={c} k={0} w={0.36} className={s.mPhoto} />
      <p className={s.mH}>{c.headline}</p>
      <p className={s.mSub}>{c.info.sub}</p>
      <span className={cx(s.btn, s.mBtn)}>{c.info.cta}</span>
    </div>
  );
}

export function BrowserMock({ c }: { c: MockCtx }) {
  const style = c.r.pick(["split", "cover", "editorial"] as const);
  const eyebrow = c.r.pick(EYEBROW);
  const theme = c.theme === "dark" ? s.themeDark : s.themeLight;

  return (
    <div className={cx(s.board, s.bWeb)}>
      <div className={s.slotWin}>
        <BrowserFrame c={c}>
          <div className={cx(s.site, theme)}>
            {style === "cover" ? (
              <div className={s.heroCover}>
                <Photo c={c} k={0} w={0.85} className={s.fill} />
                <span className={s.coverShade} />
                <SiteNav c={c} onPhoto />
                <div className={s.coverText}>
                  <p className={s.eyebrow}>{eyebrow}</p>
                  <p className={s.h1}>{c.headline}</p>
                  <p className={s.sub}>{c.info.sub}</p>
                  <Buttons c={c} />
                </div>
              </div>
            ) : style === "split" ? (
              <>
                <SiteNav c={c} />
                <div className={s.heroSplit}>
                  <div className={s.splitText}>
                    <p className={s.eyebrow}>{eyebrow}</p>
                    <p className={s.h1}>{c.headline}</p>
                    <p className={s.sub}>{c.info.sub}</p>
                    <Buttons c={c} />
                  </div>
                  <Photo c={c} k={0} w={0.5} className={s.splitImg} />
                </div>
              </>
            ) : (
              <>
                <SiteNav c={c} />
                <div className={s.heroEd}>
                  <p className={cx(s.h1, s.h1Big)}>{c.headline}</p>
                  <p className={s.sub}>{c.info.sub}</p>
                  <Buttons c={c} />
                </div>
                <div className={s.edStrip}>
                  <Photo c={c} k={0} w={0.36} />
                  <Photo c={c} k={1} w={0.25} />
                  <Photo c={c} k={2} w={0.25} />
                </div>
              </>
            )}
            {style !== "editorial" && (
              <div className={s.cards}>
                {[1, 2, 3].map((k) => (
                  <div key={k} className={s.card}>
                    <Photo c={c} k={k} w={0.25} className={s.cardImg} />
                    <p className={s.cardTitle}>{c.info.nav[k - 1]}</p>
                    <p className={s.cardSub}>
                      Explore <Icon name="chevron" className={s.btnIcon} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </BrowserFrame>
      </div>
      <div className={s.slotPhone}>
        <PhoneFrame tone={c.theme}>
          <MobileSite c={c} />
        </PhoneFrame>
      </div>
    </div>
  );
}

/* ———————————————— Storefront ———————————————— */

const BASE: Record<string, number> = { "₹": 549, "AED ": 129, "SAR ": 139, "OMR ": 6 };

export function StorefrontMock({ c }: { c: MockCtx }) {
  const products = c.info.products ?? ["Signature", "Classic", "Everyday", "Travel size"];
  const shapes = shapesFor(c);
  const base = BASE[c.cur] ?? 549;

  return (
    <div className={cx(s.board, s.bWeb)}>
      <div className={s.slotWin}>
        <BrowserFrame c={c}>
          <div className={cx(s.site, s.themeLight)}>
            <div className={s.nav}>
              <Logo c={c} />
              <span className={s.navLinks}>
                {c.info.nav.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
              <span className={s.navIcons}>
                <Icon name="search" className={s.navIcon} />
                <span className={s.bag}>
                  <Icon name="bag" className={s.navIcon} />
                  <i>2</i>
                </span>
              </span>
            </div>
            <div className={s.banner}>
              <Photo c={c} k={0} w={0.5} className={s.bannerImg} />
              <div className={s.bannerText}>
                <p className={s.eyebrow}>New in</p>
                <p className={s.h2}>{c.headline}</p>
                <span className={s.btn}>Shop now</span>
              </div>
            </div>
            <div className={s.shelf}>
              {products.slice(0, 4).map((name, i) => (
                <div key={name} className={s.pcard}>
                  <div className={s.pcardImg}>
                    <ProductShot c={c} i={i} shape={shapes[i % shapes.length]} />
                  </div>
                  <p className={s.pcardName}>{name}</p>
                  <p className={s.pcardPrice}>{price(c, base * (1 + ((i * 37) % 90) / 100))}</p>
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>
      </div>
      <div className={s.slotPhone}>
        <PhoneFrame>
          <AppScreen c={c} kind="shop" k={1} />
        </PhoneFrame>
      </div>
    </div>
  );
}
