import { useMemo, useState } from "react";
import { useCart } from "../context/CartContext";
import type { PaymentMethod } from "../types";
import { formatCurrency } from "../utils/format";

const METHODS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: "card", label: "Card", icon: "💳" },
  { id: "cash", label: "Cash", icon: "💵" },
  { id: "wallet", label: "Wallet", icon: "📱" },
];

const QUICK_CASH = [10, 20, 50, 100];

interface Props {
  onClose: () => void;
  onPaid: () => void;
}

export function CheckoutModal({ onClose, onPaid }: Props) {
  const { total, completeOrder } = useCart();
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [cash, setCash] = useState<number | "">("");

  const change = useMemo(() => {
    if (method !== "cash" || cash === "") return null;
    return Math.max(0, Number(cash) - total);
  }, [method, cash, total]);

  const canConfirm = method !== "cash" || (cash !== "" && Number(cash) >= total);

  function confirm() {
    completeOrder(method, method === "cash" ? Number(cash) : undefined);
    onPaid();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-espresso-900/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-panel sm:rounded-3xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-espresso-900">
            Payment
          </h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-espresso-400 hover:bg-cream-100"
          >
            ✕
          </button>
        </div>

        <div className="mb-5 rounded-2xl bg-cream-50 p-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-espresso-300">
            Amount due
          </p>
          <p className="font-display text-3xl font-bold text-espresso-900">
            {formatCurrency(total)}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-2">
          {METHODS.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMethod(m.id);
                setCash("");
              }}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border py-4 text-sm font-semibold transition-colors ${
                method === m.id
                  ? "border-amber-500 bg-amber-500/10 text-espresso-900"
                  : "border-espresso-100 text-espresso-500 hover:border-espresso-300"
              }`}
            >
              <span className="text-xl">{m.icon}</span>
              {m.label}
            </button>
          ))}
        </div>

        {method === "cash" && (
          <div className="mb-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-espresso-300">
              Cash received
            </p>
            <input
              type="number"
              min={0}
              value={cash}
              onChange={(e) =>
                setCash(e.target.value === "" ? "" : Number(e.target.value))
              }
              placeholder="0.00"
              className="w-full rounded-xl border border-espresso-100 bg-cream-50 px-3.5 py-2.5 text-lg font-semibold focus:border-amber-500 focus:outline-none"
            />
            <div className="mt-2 flex gap-2">
              {QUICK_CASH.map((v) => (
                <button
                  key={v}
                  onClick={() => setCash(v)}
                  className="flex-1 rounded-lg bg-cream-100 py-1.5 text-xs font-semibold text-espresso-500 hover:bg-cream-200"
                >
                  ${v}
                </button>
              ))}
            </div>
            {change !== null && (
              <div className="mt-3 flex items-center justify-between rounded-xl bg-sage-500/10 px-3.5 py-2.5 text-sm">
                <span className="font-medium text-sage-600">Change due</span>
                <span className="font-semibold text-sage-600">
                  {formatCurrency(change)}
                </span>
              </div>
            )}
          </div>
        )}

        <button
          disabled={!canConfirm}
          onClick={confirm}
          className="w-full rounded-2xl bg-espresso-900 py-3.5 text-sm font-bold text-cream-50 transition-colors hover:bg-espresso-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Confirm payment
        </button>
      </div>
    </div>
  );
}
