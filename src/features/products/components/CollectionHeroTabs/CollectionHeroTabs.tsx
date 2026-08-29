import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useProductStore } from "../../../../store/product.store";
import { CATEGORIES, getCategoryMeta } from "../../../../config/categories";
import { CategoryPlaceholder } from "../../../../components/CategoryPlaceholder";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const CollectionHeroTabs: React.FC = () => {
  const { t } = useTranslation();
  const {
    selectedCategory,
    setSelectedCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    allProducts,
  } = useProductStore();

  // Categories that contain at least one bestseller or featured product
  const popularCategories = useMemo(
    () =>
      new Set<string>(
        allProducts
          .filter((p) => p.tags.includes("bestseller") || p.featured)
          .map((p) => p.category)
      ),
    [allProducts]
  );

  // Product count per top-level category
  const categoryCounts = useMemo(
    () =>
      allProducts.reduce<Record<string, number>>((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1;
        return acc;
      }, {}),
    [allProducts]
  );

  // Subcategory list + counts for the currently selected category — drives
  // the second-level chip row below (e.g. Seat Covers/Floor Mats within
  // Interior, or Dash Cams/Audio within Tech).
  const activeCategoryMeta = selectedCategory !== "All" ? getCategoryMeta(selectedCategory) : undefined;
  const subcategoryCounts = useMemo(() => {
    if (selectedCategory === "All") return {};
    const base = allProducts.filter((p) => p.category === selectedCategory);
    return base.reduce<Record<string, number>>((acc, p) => {
      acc[p.subcategory] = (acc[p.subcategory] || 0) + 1;
      return acc;
    }, {});
  }, [allProducts, selectedCategory]);

  const handleCategoryClick = (id: string) => {
    setSelectedCategory(selectedCategory === id ? "All" : (id as typeof selectedCategory));
  };

  return (
    <div className="mb-8">

      {/* ── Category hero tiles — the 4 category lines ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mb-5">
        {CATEGORIES.map((cat, i) => {
          const isActive = selectedCategory === cat.id;
          const isPopular = popularCategories.has(cat.id);
          const count = categoryCounts[cat.id] ?? 0;
          const isComingSoon = count === 0;

          return (
            <motion.button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35, ease: EASE }}
              whileTap={{ scale: 0.985 }}
              className={`relative overflow-hidden rounded-md h-40 sm:h-52 md:h-60 group focus-visible:outline-none ${
                isActive ? "ring-2 ring-champagne ring-offset-2 ring-offset-frost" : ""
              }`}
            >
              {/* Background photo, or the tinted lettermark where no photography exists yet */}
              {cat.hasPhoto ? (
                <img
                  src={cat.heroImage}
                  alt={t(cat.labelKey)}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isComingSoon ? "opacity-50" : ""}`}
                />
              ) : (
                <CategoryPlaceholder
                  label={t(cat.labelKey)}
                  category={cat.id}
                  initial={cat.initial}
                  className={`absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-110 ${isComingSoon ? "opacity-50" : ""}`}
                />
              )}

              {/* Darken for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-chrome-deep/80 via-chrome-deep/30 to-chrome-deep/10" />

              {/* Flat tint */}
              <div
                className={`absolute inset-0 transition-colors duration-300 ${
                  isActive ? "bg-black/10" : "bg-black/0 group-hover:bg-black/10"
                }`}
              />

              {/* Coming Soon ribbon — this category has no live pieces yet */}
              {isComingSoon && (
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 bg-champagne text-ink text-[8.5px] sm:text-[9px] font-black uppercase tracking-widest rounded-sm shadow-sm">
                  {t("card.comingSoon")}
                </span>
              )}

              {/* Bestseller / featured indicator */}
              {isPopular && !isComingSoon && (
                <span className="absolute top-3 right-3 text-champagne text-[13px] leading-none drop-shadow">
                  ★
                </span>
              )}

              {/* Label */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full gap-2 px-4">
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="text-champagne text-base leading-none"
                  >
                    ✦
                  </motion.span>
                )}
                <span className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight leading-none text-center">
                  {t(cat.labelKey)}
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.22em] text-white/55 text-center">
                  {t("products.pieces", { count })}
                </span>
              </div>

              {/* Active sliding underbar */}
              {isActive && (
                <motion.div
                  layoutId="categoryActiveBar"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-champagne"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* ── Subcategory chips — appears once a specific category is picked ── */}
      <AnimatePresence>
        {activeCategoryMeta && activeCategoryMeta.subcategories.length > 0 && (
          <motion.div
            key={`sub-${activeCategoryMeta.id}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 pt-1">
              {activeCategoryMeta.subcategories.map((sub) => {
                const isActive = selectedSubcategory === sub;
                const count = subcategoryCounts[sub] ?? 0;

                return (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubcategory(isActive ? "All" : sub)}
                    className={`px-3.5 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                      isActive
                        ? "bg-ink text-white border-ink"
                        : "border-ink/15 text-ink/65 hover:border-ink/30 hover:text-ink"
                    }`}
                  >
                    {sub}
                    {count > 0 && <span className="ml-1.5 opacity-50">{count}</span>}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CollectionHeroTabs;
