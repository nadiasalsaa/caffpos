import type { CartLine } from "../types";
import { unitPrice } from "../context/CartContext";
import { formatCurrency } from "../utils/format";

interface Props {
  line: CartLine;
  onInc: (key: string) => void;
  onDec: (key: string) => void;
  onRemove: (key: string) => void;
}

export function CartLineItem({ line, onInc, onDec, onRemove }: Props) {
  const price = unitPrice(line.item, line.size);

  return (
    <div className="group flex items-center gap-3 py-3">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${line.item.accent} text-lg`}
      >
        {line.item.icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-espresso-900">
          {line.item.name}
          {line.size && (
            <span className="ml-1 text-xs font-normal text-espresso-300">
              ({line.size.label})
            </span>
          )}
        </p>
        <p className="text-xs text-espresso-300">
          {formatCurrency(price)} each
        </p>
      </div>

      <div className="flex items-center gap-1.5 rounded-full bg-cream-100 px-1 py-1">
        <button
          onClick={() => onDec(line.key)}
          className="flex h-6 w-6 items-center justify-center rounded-full text-espresso-500 hover:bg-white"
        >
          −
        </button>
        <span className="w-4 text-center text-sm font-semibold text-espresso-900">
          {line.qty}
        </span>
        <button
          onClick={() => onInc(line.key)}
          className="flex h-6 w-6 items-center justify-center rounded-full text-espresso-500 hover:bg-white"
        >
          +
        </button>
      </div>

      <div className="flex w-16 flex-col items-end">
        <span className="text-sm font-semibold text-espresso-900">
          {formatCurrency(price * line.qty)}
        </span>
        <button
          onClick={() => onRemove(line.key)}
          className="text-[11px] text-espresso-300 opacity-0 transition-opacity hover:text-clay-500 group-hover:opacity-100"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
