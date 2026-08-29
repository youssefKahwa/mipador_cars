import { useState } from "react";
import { toWebp } from "../utils/image";
import { CategoryPlaceholder } from "./CategoryPlaceholder";
import type { CarCategory } from "../data/products";

// Renders the real product photo if one exists at `src`, and falls back to
// a code-drawn CategoryPlaceholder lettermark (tinted to the product's own
// category accent) the instant that photo 404s — which right now is every
// product, since this launch ships with zero photography. Drop real files
// into /public/images/products/ matching the paths already set on each
// product in data/products.ts and this starts rendering them automatically,
// no code changes required.
export function ProductVisual({
  src,
  alt,
  category,
  categoryLabel,
  imgClassName,
  containerClassName,
}: {
  src?: string;
  alt: string;
  category?: CarCategory;
  categoryLabel?: string;
  imgClassName?: string;
  containerClassName?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className={containerClassName}>
        <CategoryPlaceholder
          label={categoryLabel ?? category ?? alt}
          category={category}
          className={imgClassName}
        />
      </div>
    );
  }

  return (
    <picture style={{ display: "contents" }}>
      <source srcSet={toWebp(src)} type="image/webp" />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={imgClassName}
        onError={() => setErrored(true)}
      />
    </picture>
  );
}
