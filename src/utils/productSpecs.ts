import type { ProductSpecs } from "../data/products";

// Specs are polymorphic across 11 `kind` branches (see data/products.ts) —
// rather than a bespoke JSX block per kind, every UI surface that shows
// specs (ProductCard's hover strip, ProductDetailPage's spec grid) reads
// through this generic key/value formatter instead.
const ACRONYMS: Record<string, string> = { Uv: "UV", Gps: "GPS" };

const LABEL_OVERRIDES: Record<string, string> = {
  loadCapacityKg: "Load Capacity",
};

function humanizeKey(key: string): string {
  if (LABEL_OVERRIDES[key]) return LABEL_OVERRIDES[key];
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
  return spaced
    .split(" ")
    .map((w) => {
      const cap = w.charAt(0).toUpperCase() + w.slice(1);
      return ACRONYMS[cap] ?? cap;
    })
    .join(" ");
}

function formatValue(key: string, value: unknown): string {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "number") return key === "loadCapacityKg" ? `${value} kg` : String(value);
  return String(value);
}

export interface SpecEntry {
  label: string;
  value: string;
}

// Every field except `kind` (internal discriminant) and `warranty` (shown
// separately as its own always-present tile, see ProductDetailPage).
export function getSpecEntries(specs: ProductSpecs): SpecEntry[] {
  return Object.entries(specs)
    .filter(([key]) => key !== "kind" && key !== "warranty")
    .map(([key, value]) => ({ label: humanizeKey(key), value: formatValue(key, value) }));
}

// Two-fact summary for compact surfaces (ProductCard's hover strip) —
// falls back to warranty if a spec branch has fewer than 2 other fields.
export function getSpecSummary(specs: ProductSpecs): [string, string] | null {
  const entries = getSpecEntries(specs);
  if (entries.length === 0) return null;
  return [entries[0].value, entries[1]?.value ?? specs.warranty];
}
