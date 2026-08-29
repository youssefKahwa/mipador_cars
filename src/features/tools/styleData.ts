import type { ElementType } from "react";
import { Navigation, Map, Sparkles, Flame, Cpu, Users } from "lucide-react";
import type { CarCategory } from "../../data/products";

export type StyleId = "commuter" | "roadTripper" | "detailer" | "stylist" | "techie" | "hauler";

export interface StyleMatch {
  category: CarCategory;
  subcategory: string;
}

export interface StyleProfile {
  id: StyleId;
  matches: StyleMatch[];
  Icon: ElementType;
  accent: string;
  image: string;
}

// Each profile maps to a real set of (category, subcategory) pairs spanning
// the catalog, so "pieces built for this driver" on the result page is
// never an empty promise — it's an actual filter against data/products.ts.
// Every subcategory in the taxonomy belongs to exactly one profile.
export const STYLE_PROFILES: StyleProfile[] = [
  {
    id: "commuter",
    Icon: Navigation,
    accent: "#5B5E63",
    image: "/images/style-voyager.jpg",
    matches: [
      { category: "interior", subcategory: "Floor Mats" },
      { category: "tech", subcategory: "Phone Mounts" },
      { category: "maintenance", subcategory: "Cleaning" },
    ],
  },
  {
    id: "roadTripper",
    Icon: Map,
    accent: "#B8721F",
    image: "/images/style-diver.jpg",
    matches: [
      { category: "exterior", subcategory: "Roof Racks" },
      { category: "exterior", subcategory: "Car Covers" },
      { category: "tech", subcategory: "GPS & Navigation" },
    ],
  },
  {
    id: "detailer",
    Icon: Sparkles,
    accent: "#AC8A42",
    image: "/images/style-executive.jpg",
    matches: [
      { category: "maintenance", subcategory: "Polish & Wax" },
      { category: "maintenance", subcategory: "Detailing Kits" },
      { category: "maintenance", subcategory: "Tire Care" },
    ],
  },
  {
    id: "stylist",
    Icon: Flame,
    accent: "#E63946",
    image: "/images/style-racer.jpg",
    matches: [
      { category: "exterior", subcategory: "Spoilers" },
      { category: "exterior", subcategory: "LED Lighting" },
      { category: "exterior", subcategory: "Bumper Guards" },
    ],
  },
  {
    id: "techie",
    Icon: Cpu,
    accent: "#00B3A4",
    image: "/images/style-purist.jpg",
    matches: [
      { category: "interior", subcategory: "Steering Wheel Covers" },
      { category: "tech", subcategory: "Dash Cams" },
      { category: "tech", subcategory: "Audio" },
    ],
  },
  {
    id: "hauler",
    Icon: Users,
    accent: "#4A4F59",
    image: "/images/style-wanderer.jpg",
    matches: [
      { category: "interior", subcategory: "Seat Covers" },
      { category: "interior", subcategory: "Organizers" },
      { category: "interior", subcategory: "Air Fresheners" },
    ],
  },
];

export const WEAR_OCCASIONS = ["daily", "roadTrip", "showroom"] as const;
export type WearOccasion = (typeof WEAR_OCCASIONS)[number];

export const WEAR_ICONS: Record<WearOccasion, ElementType> = {
  daily: Navigation,
  roadTrip: Map,
  showroom: Sparkles,
};
