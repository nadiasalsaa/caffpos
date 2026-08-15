import { useMemo } from "react";
import { CATEGORIES, MENU } from "../data/menu";
import type { CategoryId, MenuItem } from "../types";
import { ProductCard } from "./ProductCard";

interface Props {
  category: CategoryId | "all";
  query: string;
  onPick: (item: MenuItem) => void;
}

export function ProductGrid({ category, query, onPick }: Props) {
  const q = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      MENU.filter((item) => {
        const matchesCategory = category === "all" || item.category === category;
        const matchesQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        return matchesCategory && matchesQuery;
      }),
    [category, q],
  );

  if (filtered.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 py-20 text-center text-espresso-300">
        <span className="text-3xl">☕</span>
        <p className="text-sm">No items match "{query}"</p>
      </div>
    );
  }

  if (category !== "all" || !q) {
    const groups =
      category === "all"
        ? CATEGORIES.map((c) => ({
            cat: c,
            items: filtered.filter((i) => i.category === c.id),
          })).filter((g) => g.items.length > 0)
        : [
            {
              cat: CATEGORIES.find((c) => c.id === category)!,
              items: filtered,
            },
          ];

    return (
      <div className="flex flex-col gap-8 px-6 pb-8">
        {groups.map(({ cat, items }) => (
          <section key={cat.id}>
            <div className="mb-3 flex items-center gap-2">
              <h2 className="font-display text-lg font-semibold text-espresso-900">
                {cat.label}
              </h2>
              <span className="text-xs text-espresso-300">
                {items.length} items
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <ProductCard key={item.id} item={item} onPress={onPick} />
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="px-6 pb-8">
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4">
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} onPress={onPick} />
        ))}
      </div>
    </div>
  );
}
