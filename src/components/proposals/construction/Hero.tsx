/**
 * Lintora's hero (brand.md section 5): the laptop with the owner's Today screen and the client's phone overlapping
 * it, at the top of the proposal page. Server-rendered and still (no state, no handlers): a picture of two sample
 * screens, so it is one image to assistive tech (role "img" with a name). Every screen in it says "Sample data", and
 * the panel carries its own "Sample data" label, which stays legible when the devices are drawn small on a phone.
 * Screen only: the print layout carries the screens on its own sheets.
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
