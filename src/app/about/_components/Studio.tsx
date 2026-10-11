/**
 * About — the head office. Real NAP (byte-identical to site.ts / GBP),
 * office hours with a live open/closed line, directions + WhatsApp + call,
 * and a small wall in the home-hero language: a photo of Kozhikode
 * (Unsplash placeholder until we shoot the office), the Calicut time on a
 * flat lime block, and the markets we serve from here on cream.
 * (File name kept for history; the section is "Head office".)
 * Phones: tighter rhythm, address + hours side by side, the photo as a
 * square tile beside the clock, the markets as a full-width tile under
 * them, market links ≥ 44 px both ways; from sm up as before.
 * A market page held out of Google stays in the list as its plain name,
 * unlinked, until it passes its gate (SpiderWorks plan 24b-2, D53k).
 */
import Link from "next/link";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/Icon";
import { officeHours } from "@/components/sections/LocationPage";
import { Clock, OpenStatus } from "@/components/sections/places/LiveClock";
import { PhotoTile } from "@/components/sections/places/PhotoTile";
import { C, INK, type Photo } from "@/components/sections/places/markets";
import { locations } from "@/content/locations";
import { locationIndexable } from "@/lib/gates";
import { site } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";

// Unsplash: Faras VV — placeholder, replace with a real photo of the office
const KOZHIKODE: Photo = {
  src: "https://images.unsplash.com/photo-1654673286005-4f36c2ec1da3",
  alt: "Aerial view of the Kozhikode shoreline with the city behind it",
  place: "Kozhikode (Calicut), Kerala",
  credit: "Faras VV",
  pos: "50% 55%",
};

export function Office() {
  const { street, locality, region, postalCode } = site.address;
  const markets = [
    { name: "Calicut", path: "/", held: false },
    ...locations.map((l) => ({ name: l.city, path: `/${l.slug}`, held: !locationIndexable(l) })),
  ];

  return (
    <section id="office" className="container-x section-y border-t border-line">
      <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SplitHeading className="text-display-l text-fg sm:max-w-[12ch]">
            <span className="block">Built in Calicut.</span> <span className="block text-fg-3">Open to the Gulf.</span>
          </SplitHeading>
          <Reveal>
            <p className="mt-4 max-w-[46ch] text-lead text-fg-2 max-sm:text-base max-sm:leading-relaxed sm:mt-6">
              Our head office is at HiLITE Business Park in Calicut (Kozhikode). For brands across Kerala, India and the
              GCC, kick-offs happen here or on a call, whichever gets you moving sooner.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:mt-8 sm:gap-6 sm:pt-6">
              <div>
                <dt className="text-[0.8125rem] font-medium text-fg-3">Address</dt>
                <dd className="mt-2">
                  <address className="text-[0.9375rem] not-italic leading-relaxed text-fg sm:text-base">
                    {street}
                    <br />
                    {locality}, {region} {postalCode}
                    <br />
                    <span className="text-fg-3">India</span>
                  </address>
                </dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] font-medium text-fg-3">Office hours</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-fg sm:text-base">
                  {officeHours()} IST
                  <OpenStatus className="mt-1.5 flex text-[0.875rem] text-fg-2" />
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Button href={site.address.mapsUrl} arrow>
                Get directions
              </Button>
              <Button href={whatsappHref("visiting your office")} variant="glass">
                <span className="flex items-center gap-2">
                  <SocialIcon name="whatsapp" className="size-4" /> WhatsApp
                </span>
              </Button>
              <Button href={site.phoneHref} variant="glass">
                {site.phone}
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal stagger={0.06} className="grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-7">
          <PhotoTile
            photo={KOZHIKODE}
            className="aspect-square sm:col-span-2 sm:aspect-[16/10]"
            sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, (min-width: 640px) 100vw, 50vw"
          />
          <div
            className="flex min-h-[11rem] flex-col justify-between gap-4 rounded-[8px] p-4 sm:p-5 lg:p-6"
            style={{ backgroundColor: C.lime, color: INK }}
          >
            <p className="text-[0.8125rem] font-medium">Calicut · IST</p>
            <p className="font-semibold leading-none tracking-[-0.05em]">
              <Clock
                tz="Asia/Kolkata"
                ampm
                className="text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)]"
                suffixClassName="text-[0.35em] font-medium tracking-normal"
              />
            </p>
            <OpenStatus dotClassName="ring-2 ring-[#0b0d12]/70" className="text-[0.8125rem] font-medium" />
          </div>
          <div
            className="col-span-2 flex flex-col justify-between gap-3 rounded-[8px] p-4 sm:col-span-1 sm:min-h-[11rem] sm:gap-4 sm:p-5 lg:p-6"
            style={{ backgroundColor: C.cream, color: INK }}
          >
            <p className="text-[0.8125rem] font-medium">Markets we serve from here</p>
            <ul className="flex flex-wrap gap-x-1 text-[0.9375rem] font-medium leading-snug sm:text-[1.0625rem]">
              {markets.map((m, i) => {
                const comma = i < markets.length - 1 && <span aria-hidden className="opacity-40">,</span>;
                return (
                  <li key={m.name}>
                    {m.held ? (
                      // held out of Google: the name as plain text (24b-2), no link
                      <span className="inline-flex min-h-11 items-center">
                        <span>{m.name}</span>
                        {comma}
                      </span>
                    ) : (
                      // the comma rides inside the link box so short names (GCC) still get a 44 px target
                      <Link
                        href={m.path}
                        className="group/mk inline-flex min-h-11 items-center pointer-coarse:min-w-11"
                      >
                        <span className="underline decoration-[#0b0d12]/25 underline-offset-4 transition-colors duration-hover ease-hover group-hover/mk:decoration-[#0b0d12]">
                          {m.name}
                        </span>
                        {comma}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** @deprecated older name */
export const Studio = Office;
