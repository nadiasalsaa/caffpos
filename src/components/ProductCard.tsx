import type { MenuItem } from "../types";
import { formatCurrency } from "../utils/format";

const TAG_STYLES: Record<string, string> = {
  Bestseller: "bg-amber-500/15 text-amber-600",
  New: "bg-sage-500/15 text-sage-600",
  Vegan: "bg-sage-500/15 text-sage-600",
  Signature: "bg-clay-500/15 text-clay-500",
};

interface Props {
  item: MenuItem;
  onPress: (item: MenuItem) => void;
}

export function ProductCard({ item, onPress }: Props) {
  return (
    <button
      onClick={() => onPress(item)}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-card ring-1 ring-espresso-900/[0.04] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]"
    >
      <div
        className={`flex h-24 items-center justify-center bg-gradient-to-br ${item.accent} text-4xl`}
      >
        <span className="drop-shadow-sm">{item.icon}</span>
      </div>

      {item.tags?.[0] && (
        <span
          className={`absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${TAG_STYLES[item.tags[0]]}`}
        >
          {item.tags[0]}
        </span>
      )}

      <div className="flex flex-1 flex-col gap-1 p-3.5">
        <h3 className="text-sm font-semibold leading-tight text-espresso-900">
          {item.name}
        </h3>
        <p className="line-clamp-1 text-xs text-espresso-300">
          {item.description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-display text-base font-semibold text-espresso-800">
            {formatCurrency(item.price)}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-espresso-900 text-sm text-cream-50 transition-colors group-hover:bg-amber-500">
            +
          </span>
        </div>
      </div>
    </button>
  );
}
