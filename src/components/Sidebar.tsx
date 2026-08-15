import type { CategoryId } from "../types";
import { CATEGORIES } from "../data/menu";

interface Props {
  active: CategoryId | "all";
  onSelect: (id: CategoryId | "all") => void;
}

export function Sidebar({ active, onSelect }: Props) {
  return (
    <aside className="hidden md:flex w-20 shrink-0 flex-col items-center gap-2 bg-espresso-900 py-6">
      <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-xl shadow-card">
        ☕
      </div>

      <NavButton
        active={active === "all"}
        icon="▦"
        label="All"
        onClick={() => onSelect("all")}
      />
      {CATEGORIES.map((c) => (
        <NavButton
          key={c.id}
          active={active === c.id}
          icon={c.icon}
          label={c.label}
          onClick={() => onSelect(c.id)}
        />
      ))}

      <div className="mt-auto flex h-10 w-10 items-center justify-center rounded-full bg-espresso-700 text-sm font-semibold text-cream-100">
        MJ
      </div>
    </aside>
  );
}

function NavButton({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`group flex w-16 flex-col items-center gap-1 rounded-xl py-2.5 transition-colors ${
        active
          ? "bg-espresso-700 text-amber-400"
          : "text-espresso-300 hover:bg-espresso-800 hover:text-cream-100"
      }`}
    >
      <span className="text-lg leading-none">{icon}</span>
      <span className="text-[10px] font-medium leading-none">{label}</span>
    </button>
  );
}
