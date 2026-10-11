"use client";

/**
 * Lintora's hero (brand.md section 5): the laptop with the owner's Today screen and the client's phone overlapping
 * it, at the top of the proposal page. Still (no state, no handlers): a picture of two sample screens, so it is one
 * image to assistive tech (role "img" with a name). Every screen in it says "Sample data", and the panel carries its
 * own "Sample data" label, which stays legible when the devices are drawn small on a phone. Screen only: the print
 * layout carries the screens on its own sheets.
 *
 * A client component on purpose, though it has no state: its only prop is the product's name, so the page's RSC
 * payload carries that name instead of both screens' whole trees. As a server component the two screens went into
 * the page twice, as HTML and as payload: on the dev server (11 Oct 2026) the page fell from 1,295 KB to 1,034 KB
 * when it moved. Its code adds nothing: the viewer already loads the registry and every screen. The screens are
 * pure, so the server's HTML and the client's first render match.
 */
import { HeroComposition } from "./frames";
import { renderScreen } from "./registry";
import h from "./hero.module.css";

export function ConstructionHero({ productName }: { productName: string }) {
  return (
    <div
      className={h.wrap}
      role="img"
      aria-label={`Sample screens with made-up data: ${productName}'s Today screen for the owner on a laptop, and the client portal on a phone`}
    >
      <span className={h.badge} aria-hidden>
        <i />
        Sample data
      </span>
      <div aria-hidden className={h.inner}>
        <HeroComposition
          label=""
          laptop={renderScreen("today", { uid: "hero-today", label: null, still: true })}
          phone={renderScreen("client-portal", { uid: "hero-portal", label: null, still: true })}
        />
      </div>
    </div>
  );
}
