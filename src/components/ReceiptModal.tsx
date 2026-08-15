import type { CompletedOrder } from "../types";
import { unitPrice } from "../context/CartContext";
import { formatCurrency, formatDate, formatTime } from "../utils/format";

interface Props {
  order: CompletedOrder;
  onClose: () => void;
}

const PAYMENT_LABEL: Record<CompletedOrder["payment"], string> = {
  cash: "Cash",
  card: "Card",
  wallet: "Wallet",
};

export function ReceiptModal({ order, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-espresso-900/50 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="w-full max-w-sm rounded-t-3xl bg-white shadow-panel sm:rounded-3xl">
        <div className="flex flex-col items-center gap-2 border-b border-dashed border-espresso-100 px-6 pb-5 pt-8 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-500/15 text-2xl">
            ✓
          </span>
          <h2 className="font-display text-xl font-semibold text-espresso-900">
            Order confirmed
          </h2>
          <p className="text-sm text-espresso-300">
            Order #{order.number} · {order.customer}
          </p>
          <p className="text-xs text-espresso-300">
            {formatDate(order.createdAt)} · {formatTime(order.createdAt)}
          </p>
        </div>

        <div className="max-h-64 overflow-y-auto px-6 py-4">
          {order.lines.map((line) => {
            const price = unitPrice(line.item, line.size);
            return (
              <div
                key={line.key}
                className="flex items-center justify-between py-1.5 text-sm"
              >
                <span className="text-espresso-700">
                  {line.qty}× {line.item.name}
                  {line.size && (
                    <span className="text-espresso-300"> ({line.size.label})</span>
                  )}
                </span>
                <span className="font-medium text-espresso-900">
                  {formatCurrency(price * line.qty)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-dashed border-espresso-100 px-6 py-4 text-sm">
          <div className="flex justify-between text-espresso-500">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-sage-600">
              <span>Loyalty discount</span>
              <span>− {formatCurrency(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-espresso-500">
            <span>Tax</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
          <div className="mt-2 flex justify-between border-t border-espresso-100 pt-2 font-display text-lg font-bold text-espresso-900">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
          <div className="mt-2 flex justify-between text-xs text-espresso-300">
            <span>Paid via {PAYMENT_LABEL[order.payment]}</span>
            {order.cashReceived !== undefined && (
              <span>
                Change {formatCurrency(Math.max(0, order.cashReceived - order.total))}
              </span>
            )}
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full rounded-2xl bg-amber-500 py-3.5 text-sm font-bold text-espresso-900 hover:bg-amber-400"
          >
            Start new order
          </button>
        </div>
      </div>
    </div>
  );
}
