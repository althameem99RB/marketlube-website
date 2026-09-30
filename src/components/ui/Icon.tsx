/**
 * Curated icon registry — content data references icons by these names.
 * (Importing lucide dynamically by string would ship every icon.)
 * To add one: import it and add it to ICONS.
 */
import {
  TrendingUp, Megaphone, Search, Sparkles, Package, Clapperboard, CodeXml,
  ShoppingBag, LayoutDashboard, Layers, Smartphone, Building2, Stethoscope,
  GraduationCap, UtensilsCrossed, Hotel, ShoppingCart, Gem, HardHat, Car,
  Shirt, Wheat, HeartPulse, Dumbbell, Workflow, MessageCircle, ChartColumn,
  PenTool, Palette, MonitorSmartphone, Globe, Target, Rocket, Zap, Users,
  Film, Camera, MapPin, Plane, Leaf, Store, Brush, Blocks, Bot, Lightbulb,
  ChartLine, ChartPie, Compass, Award, Coffee, Sofa, Truck, Landmark,
  Briefcase, Video, Eye, Clock, Star, type LucideIcon,
} from "lucide-react";

export const ICONS = {
  TrendingUp, Megaphone, Search, Sparkles, Package, Clapperboard, CodeXml,
  ShoppingBag, LayoutDashboard, Layers, Smartphone, Building2, Stethoscope,
  GraduationCap, UtensilsCrossed, Hotel, ShoppingCart, Gem, HardHat, Car,
  Shirt, Wheat, HeartPulse, Dumbbell, Workflow, MessageCircle, ChartColumn,
  PenTool, Palette, MonitorSmartphone, Globe, Target, Rocket, Zap, Users,
  Film, Camera, MapPin, Plane, Leaf, Store, Brush, Blocks, Bot, Lightbulb,
  ChartLine, ChartPie, Compass, Award, Coffee, Sofa, Truck, Landmark,
  Briefcase, Video, Eye, Clock, Star,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  className,
  strokeWidth = 1.5,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name as IconName] ?? Sparkles;
  return <Cmp aria-hidden className={className} strokeWidth={strokeWidth} />;
}

/** Moved to ./SocialIcon (keeps this registry out of the shared bundle). */
export { SocialIcon, type SocialName } from "./SocialIcon";
