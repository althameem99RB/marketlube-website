/**
 * /digital-marketing-agency-dubai — Dubai market page. Content lives in
 * src/content/locations.ts; layout + schema in <LocationPage>.
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { LocationPage, locationMetadata } from "@/components/sections/LocationPage";
import { getLocation } from "@/content/locations";

const SLUG = "digital-marketing-agency-dubai";

export function generateMetadata(): Metadata {
  return locationMetadata(SLUG);
}

export default function Page() {
  const location = getLocation(SLUG);
  if (!location) notFound();
  return <LocationPage location={location} />;
}
