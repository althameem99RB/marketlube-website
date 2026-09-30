/**
 * Code-drawn mockup art — the cover system for concept (placeholder)
 * portfolio projects and some service/industry art. Server Component, no JS.
 *
 * Presentation shots, not illustrations: realistic devices (browser
 * window, phone, laptop), packs and print on a flat seamless-paper stage in
 * the brand's colour, lit softly from above with real contact shadows. The
 * screens show believable pages with natural placeholder photos (Unsplash,
 * via next/image), never glows, haze or abstract widgets.
 *
 * The root is a CSS size container; each composition is an em-sized
 * artboard fitted to it, so a cover reads the same from a 280px thumbnail
 * to a 1200px hero, and switches layout for square and tall frames.
 * Layout details are seeded from the brand name: stable per project,
 * varied across the portfolio.
 *
 * Styles: global mk- classes (mock/mock-css.ts via mock/classes.ts), only
 * on pages that draw a mockup: the page's own <MockSheet> (project pages,
 * just their rules) or, for any mockup it doesn't cover, <MockStyles>.
 */
import type { MockArt as MockArtValue, MockVariant } from "@/content/types";
import s from "./mock/classes";
import { MockStyles } from "./mock/MockStyles";
import { makeCtx, type MockCtx } from "./mock/util";
import { BrowserMock, StorefrontMock } from "./mock/Browser";
import { PhoneMock, PhonesMock } from "./mock/Phone";
import { AdsMock, DashboardMock } from "./mock/Dashboard";
import { BrandMock } from "./mock/Brand";
import { PackagingMock } from "./mock/Packaging";
import { SocialMock } from "./mock/Social";
import { VideoMock } from "./mock/Video";

const VARIANTS: Record<MockVariant, (props: { c: MockCtx }) => React.ReactNode> = {
  browser: BrowserMock,
  storefront: StorefrontMock,
  dashboard: DashboardMock,
  phone: PhoneMock,
  phones: PhonesMock,
  brand: BrandMock,
  packaging: PackagingMock,
  social: SocialMock,
  ads: AdsMock,
  video: VideoMock,
};

export function MockArt({
  art,
  sizes,
  priority = false,
}: {
  art: MockArtValue;
  /** `sizes` of the box the mockup fills (photos inside use a share of it) */
  sizes?: string;
  /** above the fold: load the photos inside eagerly */
  priority?: boolean;
}) {
  const c = makeCtx(art, sizes, priority);
  const Variant = VARIANTS[art.variant] ?? BrowserMock;
  return (
    <>
      {/* nothing if the page's <MockSheet> covers it; else the full sheet, hoisted, once per page */}
      <MockStyles art={art} />
      <div
        aria-hidden
        className={s.root}
        data-variant={art.variant}
        data-stage={c.stageTone}
        data-serif={c.serif || undefined}
        style={c.vars}
      >
        <Variant c={c} />
      </div>
    </>
  );
}
