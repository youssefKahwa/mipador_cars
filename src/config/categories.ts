import type { CarCategory } from "../data/products";

// Single source of truth for the car-accessory taxonomy — nav, category
// landing pages, the filter sidebar, and the sitemap generator should all
// read from here instead of hardcoding per-category lists.
//
// `accentColor` names a token from src/config/theme.ts (mirrored in
// src/index.css's @theme block) — each category gets its own accent
// against the shared dark base, rather than the whole site sharing one
// brand color the way the other Mipador properties do.
export interface CategoryMeta {
  id: CarCategory;
  labelKey: string;       // i18n key, e.g. "nav.interior"
  heroImage: string;      // /public/images/category-{id}.jpg
  hasPhoto: boolean;      // false renders the CategoryPlaceholder lettermark instead of heroImage
  initial: string;        // stable, locale-independent lettermark — several translated
                           // labels share a first letter (fr "Extérieur"/"Entretien", ar
                           // all four start with the "ال" article), so this can't be
                           // derived from the translated label at render time
  subcategories: string[];
  accentColor: "champagne" | "crimson" | "teal" | "amber";
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "interior",
    labelKey: "nav.interior",
    heroImage: "/images/category-interior.jpg",
    hasPhoto: false,
    initial: "I",
    subcategories: ["Seat Covers", "Floor Mats", "Steering Wheel Covers", "Organizers", "Air Fresheners"],
    accentColor: "champagne",
  },
  {
    id: "exterior",
    labelKey: "nav.exterior",
    heroImage: "/images/category-exterior.jpg",
    hasPhoto: false,
    initial: "E",
    subcategories: ["Car Covers", "Roof Racks", "Spoilers", "Bumper Guards", "LED Lighting"],
    accentColor: "crimson",
  },
  {
    id: "tech",
    labelKey: "nav.tech",
    heroImage: "/images/category-tech.jpg",
    hasPhoto: false,
    initial: "T",
    subcategories: ["Phone Mounts", "GPS & Navigation", "Dash Cams", "Audio"],
    accentColor: "teal",
  },
  {
    id: "maintenance",
    labelKey: "nav.maintenance",
    heroImage: "/images/category-maintenance.jpg",
    hasPhoto: false,
    initial: "M",
    subcategories: ["Cleaning", "Polish & Wax", "Tire Care", "Detailing Kits"],
    accentColor: "amber",
  },
];

export function getCategoryMeta(id: CarCategory): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
