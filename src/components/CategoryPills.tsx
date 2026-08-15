import type { CategoryId } from "../types";
import { CATEGORIES } from "../data/menu";

interface Props {
  active: CategoryId | "all";
  onSelect: (id: CategoryId | "all") => void;
}

export function CategoryPills({ active, onSelect }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto px-6 pb-1 pt-5 md:hidden">
      <Pill label="All" emoji="▦" selected={active === "all"} onClick={() => onSelect("all")} />
      {CATEGORIES.map((c) => (
        <Pill
          key={c.id}
          label={c.label}
          emoji={c.icon}
          selected={active === c.id}
          onClick={() => onSelect(c.id)}
        />
      ))}
    </div>
  );
}

function Pill({
  label,
  emoji,
  selected,
  onClick,
}: {
  label: string;
  emoji: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        selected
          ? "bg-espresso-900 text-cream-50"
          : "bg-white text-espresso-500 shadow-card"
      }`}
    >
      <span>{emoji}</span>
      {label}
    </button>
  );
}
