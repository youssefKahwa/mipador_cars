import { BRAND_COLORS, CATEGORY_ACCENTS } from "../config/theme";
import { CATEGORIES } from "../config/categories";
import type { CarCategory } from "../data/products";

// No-photo fallback for every category — every category ships without
// real photography at launch, so this is the only visual every product
// image and category tile falls back to. A simple lettermark tinted with
// the category's own accent (see config/categories.ts + config/theme.ts)
// rather than a bespoke illustration per category.
// See ProductVisual.tsx for the <img>-with-fallback wrapper that renders this.
function accentFor(category?: CarCategory): string {
  const meta = category && CATEGORIES.find((c) => c.id === category);
  return meta ? CATEGORY_ACCENTS[meta.accentColor].accent : BRAND_COLORS.champagne;
}

export function CategoryPlaceholder({
  label,
  category,
  initial,
  className,
}: {
  label: string;
  category?: CarCategory;
  initial?: string;
  className?: string;
}) {
  const accent = accentFor(category);
  // Prefer the caller-supplied, locale-independent initial (see
  // CategoryMeta.initial) — translated labels can collide (fr "Extérieur"/
  // "Entretien" both start with E; ar labels all start with the "ال" article).
  const displayInitial = (initial ?? label).charAt(0).toUpperCase();

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
      <rect width="100" height="100" fill={BRAND_COLORS.haze} />
      <rect width="100" height="100" fill={accent} opacity={0.07} />
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontWeight={600}
        fontSize={42}
        fill={accent}
        opacity={0.45}
      >
        {displayInitial}
      </text>
    </svg>
  );
}
