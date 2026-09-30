/**
 * Careers hero aside — a flat sun-yellow block in the home-wall language:
 * what's open right now (each role jumps to its row below), or, when
 * nothing is listed, the five crafts we take open applications for (stated
 * as "no roles listed", never as openings), and where the work happens
 * (the real Calicut head office + office hours). Ink on colour, hairline
 * rows, no icons, no glow. Server-rendered, no JS.
 */
import { officeHours } from "@/components/sections/LocationPage";
import { C, INK } from "@/components/sections/places/markets";
import { disciplines } from "@/app/about/_components/disciplines";
import { site } from "@/content/site";

export type HiringRole = { slug: string; title: string; team: string };

export function HiringCard({ roles }: { roles: HiringRole[] }) {
  const n = roles.length;
  return (
    <aside
      aria-label={n > 0 ? "Open roles" : "Open applications"}
      className="flex flex-col gap-8 rounded-[8px] p-6 md:p-7"
      style={{ backgroundColor: C.sun, color: INK }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[0.8125rem] font-semibold">{n > 0 ? "Now hiring" : "Open applications"}</p>
        <p className="tnum text-[0.8125rem] text-[#0b0d12]/70">
          {n > 0 ? `${n} open ${n === 1 ? "role" : "roles"}` : "No roles listed today"}
        </p>
      </div>

      <ul className="border-t border-[#0b0d12]/20">
        {n > 0
          ? roles.map((r) => (
              <li key={r.slug} className="border-b border-[#0b0d12]/20">
                <a
                  href={`#${r.slug}`}
                  className="group flex min-h-12 items-baseline justify-between gap-4 py-3 transition-opacity duration-hover ease-hover hover:opacity-70"
                >
                  <span className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em]">{r.title}</span>
                  <span className="shrink-0 text-[0.8125rem] text-[#0b0d12]/70">{r.team}</span>
                </a>
              </li>
            ))
          : disciplines.map((d) => (
              <li
                key={d.name}
                className="flex min-h-12 items-baseline justify-between gap-4 border-b border-[#0b0d12]/20 py-3"
              >
                <span className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em]">{d.name}</span>
                <span className="text-right text-[0.8125rem] text-[#0b0d12]/70">{d.owns.slice(0, 2).join(" · ")}</span>
              </li>
            ))}
      </ul>

      <p className="text-[0.8125rem] leading-relaxed text-[#0b0d12]/80">
        {site.address.street}, {site.address.locality}
        <br />
        {officeHours()} IST
      </p>
    </aside>
  );
}
