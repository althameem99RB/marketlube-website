/**
 * /digital-marketing-agency-riyadh — Riyadh market page. Content lives in
 * src/content/locations.ts; layout + schema in <LocationPage>.
 * Gated (`gate: "local-proof"` in locations.ts, @/lib/gates): noindex until
 * 3 real projects with a verified client location there.
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LocationPage, locationMetadata } from "@/components/sections/LocationPage";
import { getLocation } from "@/content/locations";

const SLUG = "digital-marketing-agency-riyadh";

export function generateMetadata(): Metadata {
  return locationMetadata(SLUG);
}

export default function Page() {
  const location = getLocation(SLUG);
  if (!location) notFound();
  return <LocationPage location={location} />;
}
