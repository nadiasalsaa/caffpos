import { useCart } from "../context/CartContext";
import type { OrderType } from "../types";
import { CartLineItem } from "./CartLineItem";
import { formatCurrency } from "../utils/format";

const ORDER_TYPES: { id: OrderType; label: string; icon: string }[] = [
  { id: "dine-in", label: "Dine in", icon: "🍽️" },
  { id: "takeaway", label: "Takeaway", icon: "🥤" },
  { id: "delivery", label: "Delivery", icon: "🛵" },
];

interface Props {
  onClose?: () => void;
  onCheckout: () => void;
}

export function CartPanel({ onClose, onCheckout }: Props) {
  const {
    lines,
    orderType,
    setOrderType,
    customer,
    setCustomer,
    tableNumber,
    setTableNumber,
    loyaltyApplied,
    setLoyaltyApplied,
    incQty,
    decQty,
    removeLine,
    subtotal,
    discount,
    tax,
    total,
    orderCounter,
  } = useCart();

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-espresso-100 px-5 py-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-espresso-300">
            Current order
          </p>
          <h2 className="font-display text-xl font-semibold text-espresso-900">
            #{orderCounter}
          </h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-espresso-400 hover:bg-cream-100"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex gap-1.5 px-5 pt-4">
        {ORDER_TYPES.map((t) => (
          <button
            key={t.id}
            onClick={() => setOrderType(t.id)}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-colors ${
              orderType === t.id
                ? "bg-espresso-900 text-cream-50"
                : "bg-cream-100 text-espresso-500 hover:bg-cream-200"
            }`}
          >
            <span className="mr-1">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="px-5 pt-3">
        {orderType === "dine-in" ? (
          <input
            value={tableNumber}
            onChange={(e) => setTableNumber(e.target.value)}
            placeholder="Table number"
            className="w-full rounded-xl border border-espresso-100 bg-cream-50 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
          />
        ) : (
          <input
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            placeholder="Customer name"
            className="w-full rounded-xl border border-espresso-100 bg-cream-50 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
          />
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5">
        {lines.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 py-16 text-center text-espresso-300">
            <span className="text-3xl">🧾</span>
            <p className="text-sm">No items yet</p>
            <p className="text-xs">Tap a menu item to add it here</p>
          </div>
        ) : (
          <div className="divide-y divide-espresso-100/70">
            {lines.map((line) => (
              <CartLineItem
                key={line.key}
                line={line}
                onInc={incQty}
                onDec={decQty}
                onRemove={removeLine}
              />
            ))}
          </div>
        )}
      </div>

      {lines.length > 0 && (
        <div className="border-t border-espresso-100 px-5 py-4">
          <label className="mb-3 flex items-center justify-between rounded-xl bg-amber-500/10 px-3.5 py-2.5 text-sm">
            <span className="flex items-center gap-2 font-medium text-espresso-700">
              ⭐ Loyalty discount (10%)
            </span>
            <input
              type="checkbox"
              checked={loyaltyApplied}
              onChange={(e) => setLoyaltyApplied(e.target.checked)}
              className="h-4 w-4 accent-amber-600"
            />
          </label>

          <div className="space-y-1.5 text-sm">
            <Row label="Subtotal" value={formatCurrency(subtotal)} />
            {discount > 0 && (
              <Row
                label="Loyalty discount"
                value={`− ${formatCurrency(discount)}`}
                emphasis="text-sage-600"
              />
            )}
            <Row label="Tax (8.5%)" value={formatCurrency(tax)} />
          </div>

          <div className="my-3 border-t border-dashed border-espresso-100" />

          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-espresso-900">
              Total
            </span>
            <span className="font-display text-2xl font-bold text-espresso-900">
              {formatCurrency(total)}
            </span>
          </div>

          <button
            onClick={onCheckout}
            className="w-full rounded-2xl bg-amber-500 py-3.5 text-sm font-bold text-espresso-900 shadow-card transition-colors hover:bg-amber-400"
          >
            Charge {formatCurrency(total)}
          </button>
        </div>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: string;
}) {
  return (
    <div className="flex items-center justify-between text-espresso-500">
      <span>{label}</span>
      <span className={`font-medium text-espresso-800 ${emphasis ?? ""}`}>
        {value}
      </span>
    </div>
  );
}
