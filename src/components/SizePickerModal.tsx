import { useState } from "react";
import type { MenuItem, Size } from "../types";
import { formatCurrency } from "../utils/format";

interface Props {
  item: MenuItem;
  onConfirm: (size: Size) => void;
  onClose: () => void;
}

export function SizePickerModal({ item, onConfirm, onClose }: Props) {
  const sizes = item.sizes!;
  const [selected, setSelected] = useState<Size>(
    sizes.find((s) => s.id === "M") ?? sizes[0],
  );

  const price = item.price + selected.delta;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-espresso-900/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-t-3xl bg-white p-6 shadow-panel sm:rounded-3xl"
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-3xl`}
          >
            {item.icon}
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-espresso-900">
              {item.name}
            </h3>
            <p className="text-sm text-espresso-300">{item.description}</p>
          </div>
        </div>

        <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wide text-espresso-300">
          Choose size
        </p>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelected(s)}
              className={`rounded-xl border py-3 text-center transition-colors ${
                selected.id === s.id
                  ? "border-amber-500 bg-amber-500/10 text-espresso-900"
                  : "border-espresso-100 text-espresso-500 hover:border-espresso-300"
              }`}
            >
              <div className="text-sm font-semibold">{s.label}</div>
              <div className="text-xs text-espresso-300">
                {formatCurrency(item.price + s.delta)}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="rounded-full border border-espresso-100 px-5 py-3 text-sm font-medium text-espresso-500 hover:bg-cream-50"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(selected)}
            className="flex-1 rounded-full bg-espresso-900 py-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-espresso-800"
          >
            Add to order · {formatCurrency(price)}
          </button>
        </div>
      </div>
    </div>
  );
}
