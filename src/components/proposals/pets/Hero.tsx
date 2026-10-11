/**
 * Tailora's hero (brand.md §5): the laptop with today's dashboard and the phone with the pet parent app overlapping
 * it, at the top of the proposal page. Server-rendered and still (no state, no handlers): a picture of two sample
 * screens, so it is one image to assistive tech (role "img" with a name), and every screen in it says "Sample
 * data". Screen only: the print layout carries the screens on its own sheets.
 */
import { HeroComposition } from "./frames";
import { renderScreen } from "./registry";
import h from "./hero.module.css";

export function TailoraHero({ productName }: { productName: string }) {
  return (
    <div className={h.wrap} role="img" aria-label={`Sample screens with made-up data: ${productName}'s Today dashboard on a laptop, and the pet parent app on a phone`}>
      <div aria-hidden className={h.inner}>
        <HeroComposition
          label=""
          laptop={renderScreen("today", { uid: "hero-today", label: null, still: true })}
          phone={renderScreen("parent-app", { uid: "hero-app", label: null, still: true })}
        />
      </div>
    </div>
  );
}
