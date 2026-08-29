// Brand color tokens for non-Tailwind consumers (canvas, SVG fills, Leaflet
// style objects) that can't read CSS custom properties directly.
// Keep these values in sync with the `@theme` block in src/index.css —
// that's the single source of truth; this file just mirrors it for JS.
//
// Palette logic: a true neutral charcoal/asphalt base (not navy-tinted,
// so Cars doesn't visually collide with Accessories' dark-blue "ink")
// carries the site, with champagne gold as the default accent — tying
// back to the hub's own gold+black identity. Each category then layers
// its own accent on top of the shared base: Interior stays on champagne,
// Exterior gets crimson, Tech gets teal, Maintenance gets amber.
//
// NOTE: key names (chrome/sapphire/azure/ice/...) are inherited from the
// template this was forked from (mipador_accessories) and are read by
// Tailwind-generated utility classes across ~30 component files (bg-chrome,
// text-sapphire, border-ice, etc.) — only the hex values changed here,
// the names stay put to avoid a repo-wide rename.
export const BRAND_COLORS = {
  chrome: "#16181C",
  chromeLight: "#22252B",
  chromeDeep: "#0C0D10",

  sapphireDeep: "#1C1F26",
  sapphire: "#2E323A",
  azure: "#4A4F59",
  ice: "#9AA0AC",

  champagne: "#C9A455",
  champagneDark: "#AC8A42",

  crimson: "#E63946",
  crimsonDark: "#C42836",

  teal: "#00B3A4",
  tealDark: "#00897E",

  amber: "#D98A2B",
  amberDark: "#B8721F",

  haze: "#F1F1F0",
  frost: "#FAFAF9",
  cloud: "#ECECEA",
  mist: "#DCDCDA",
  slate: "#5B5E63",

  platinum: "#C2C2C0",
  whatsapp: "#25D366",
  whatsappDark: "#1ebe5d",
} as const;

export type BrandColor = keyof typeof BRAND_COLORS;

// Maps each category's `accentColor` (src/config/categories.ts) to its
// live/hover token pair, for components that recolor per category
// (active filter chips, category hero tiles, per-category CTAs).
export const CATEGORY_ACCENTS = {
  champagne: { accent: BRAND_COLORS.champagne, accentDark: BRAND_COLORS.champagneDark },
  crimson: { accent: BRAND_COLORS.crimson, accentDark: BRAND_COLORS.crimsonDark },
  teal: { accent: BRAND_COLORS.teal, accentDark: BRAND_COLORS.tealDark },
  amber: { accent: BRAND_COLORS.amber, accentDark: BRAND_COLORS.amberDark },
} as const;
