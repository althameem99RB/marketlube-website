import type { PillarKey } from "@/content/site";

/** Slim nav props the server layout passes to the client header */
export interface NavService {
  slug: string;
  name: string;
  short: string;
  pillar: PillarKey;
  icon: string;
}
export interface NavIndustry {
  slug: string;
  name: string;
  icon: string;
}
export interface NavMarket {
  href: string;
  label: string;
}

/** The two desktop menus */
export type MenuKey = "services" | "industries";
