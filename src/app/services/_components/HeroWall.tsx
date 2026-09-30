/**
 * Service hero strip — the home work wall in miniature: four tiles of real
 * work for this discipline, one of them the flat colour tile with its
 * craft word, captions underneath ("Client · what"; nothing under
 * placeholders). Phones (mobile plan §5.5): one strip of three tiles,
 * ≤ 160 px tall — a placeholder photo is the tile that steps aside (still
 * in the HTML), captions show from sm up. sm 2 × 2, tablets four across,
 * desktop a wide · square · tall · tall rhythm on 12 columns. At most one
 * reel, and it only plays while in view (InViewVideo budget).
 */
import { cn } from "@/lib/cn";
import type { Look } from "./looks";
import { Caption, PicFill } from "./pic";

const SLOT = [
  { cls: "lg:col-span-5", sizes: "(min-width: 1360px) 540px, (min-width: 1024px) 40vw, (min-width: 768px) 24vw, (min-width: 640px) 48vw, 32vw", video: 720 },
  { cls: "lg:col-span-3", sizes: "(min-width: 1360px) 330px, (min-width: 768px) 24vw, (min-width: 640px) 48vw, 32vw", video: 540 },
  { cls: "lg:col-span-2", sizes: "(min-width: 1360px) 220px, (min-width: 1024px) 16vw, (min-width: 768px) 24vw, (min-width: 640px) 48vw, 32vw", video: 480 },
  { cls: "lg:col-span-2", sizes: "(min-width: 1360px) 220px, (min-width: 1024px) 16vw, (min-width: 768px) 24vw, (min-width: 640px) 48vw, 32vw", video: 480 },
] as const;

/** Phone strip: the tile to fold away — a placeholder photo if there is one, else the last */
function phoneHidden(wall: Look["wall"]): number {
  const photo = wall.findIndex((p) => p.kind === "photo");
  return photo >= 0 ? photo : wall.length - 1;
}

export function HeroWall({ look }: { look: Look }) {
  const hide = phoneHidden(look.wall);
  return (
    <ul className="grid grid-cols-3 gap-x-2 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-5 md:grid-cols-4 md:gap-x-4 lg:grid-cols-12">
      {look.wall.map((pic, i) => (
        <li key={i} className={cn("min-w-0", SLOT[i].cls, i === hide && "max-sm:hidden")}>
          <div className="relative aspect-[5/6] overflow-hidden rounded-[8px] bg-surface-1 sm:aspect-[4/5] sm:rounded-[10px] md:aspect-[3/4] lg:aspect-auto lg:h-[17rem] xl:h-[20rem]">
            <PicFill pic={pic} look={look} sizes={SLOT[i].sizes} videoWidth={SLOT[i].video} />
          </div>
          <Caption pic={pic} className="mt-2.5 max-sm:hidden" />
        </li>
      ))}
    </ul>
  );
}
