/**
 * The mockups' stylesheet, server-rendered (Server Components only, so the
 * CSS never ships in client JS: as a client component's string it rode in a
 * chunk the service pages loaded too, though they never draw a mockup).
 *
 * - <MockSheet arts> (project pages): an in-place <style> with only the
 *   rules the page's mockups can use (mock-sheet.ts), 2–5 KB gz instead of
 *   8, rendered at the top of the page. In place, not hoisted: it leaves
 *   with the page on a client-side navigation. Hoisted subsets would pile up
 *   in <head> in visit order, and a later page's subset (holding a rule but
 *   not the one that overrides it) would re-order the cascade for an
 *   earlier page revisited (seen: tall-frame phones laid out as square).
 * - <MockStyles art> (every <MockArt>): nothing when the page's sheet
 *   covers that mockup; otherwise the full sheet, once per page, hoisted to
 *   <head> (href + precedence; React dedupes it): the /work grid, or any
 *   mockup a page didn't declare. The full sheet is complete and in source
 *   order, so it can stay in <head> for the rest of the visit.
 * Per request state via React cache(): each sheet is emitted once however
 * many mockups render.
 */
import { cache, isValidElement, type ReactElement } from "react";
import type { MockArt, MockVariant } from "@/content/types";
import s from "./classes";
import { makeCtx, type MockCtx } from "./util";
import { BrowserMock, StorefrontMock } from "./Browser";
import { PhoneMock, PhonesMock } from "./Phone";
import { AdsMock, DashboardMock } from "./Dashboard";
import { BrandMock } from "./Brand";
import { PackagingMock } from "./Packaging";
import { SocialMock } from "./Social";
import { VideoMock } from "./Video";
import { MOCK_SHEET, sheetFor, sheetId } from "./mock-sheet";

/** Same map as MockArt's (an unknown variant makes <MockSheet> step aside) */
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

/** This request's page: full sheet emitted yet; mockups its own sheet covers */
const pageSheet = cache(() => ({ full: false, covered: new WeakSet<MockArt>() }));

export function MockStyles({ art }: { art: MockArt }) {
  const page = pageSheet();
  if (page.full || page.covered.has(art)) return null;
  page.full = true;
  return (
    <style href="mock-art" precedence="medium">
      {MOCK_SHEET}
    </style>
  );
}

/**
 * The sheet for exactly these mockups. Render it before them (top of the
 * page), passing every mockup the page draws; any it misses still gets the
 * full sheet from its own <MockStyles>.
 */
export function MockSheet({ arts }: { arts: MockArt[] }) {
  if (!arts.length) return null;
  const used = new Set<string>([s.root]);
  for (const art of arts) if (!classesOf(art, used)) return null;
  const page = pageSheet();
  for (const art of arts) page.covered.add(art);
  const css = sheetFor(used);
  return <style data-mock-sheet={sheetId(css)}>{css}</style>;
}

const CLIENT_REFERENCE = Symbol.for("react.client.reference");

/**
 * Adds the mk- classes a mockup renders to `used`, by rendering it the way
 * the server does: the mock parts are plain functions of a context seeded
 * from the brand, so a fresh context walked in render order (depth first,
 * props in order) takes the same seeded choices. False when it can't tell.
 */
function classesOf(art: MockArt, used: Set<string>) {
  const Variant = VARIANTS[art.variant];
  if (!Variant) return false;
  try {
    walk(Variant({ c: makeCtx(art) }), used);
    return true;
  } catch {
    return false;
  }
}

function walk(node: unknown, used: Set<string>): void {
  if (node == null || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const child of node) walk(child, used);
    return;
  }
  if (!isValidElement(node)) {
    if (typeof (node as { then?: unknown }).then === "function") throw new Error("async mock part");
    return;
  }
  const { type, props } = node as ReactElement<Record<string, unknown>>;
  if (typeof type === "function" && (type as { $$typeof?: symbol }).$$typeof !== CLIENT_REFERENCE) {
    walk((type as (p: unknown) => unknown)(props), used);
    return;
  }
  if (typeof type === "object") throw new Error("unsupported mock part");
  // host element, fragment or client component (next/image): its classes, then its props' elements
  if (typeof props.className === "string") {
    for (const c of props.className.split(/\s+/)) if (c.startsWith("mk-")) used.add(c);
  }
  for (const key of Object.keys(props)) if (key !== "className" && key !== "style") walk(props[key], used);
}
