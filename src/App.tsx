import { useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import type { CategoryId, MenuItem, Size } from "./types";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { CategoryPills } from "./components/CategoryPills";
import { ProductGrid } from "./components/ProductGrid";
import { SizePickerModal } from "./components/SizePickerModal";
import { CartPanel } from "./components/CartPanel";
import { CheckoutModal } from "./components/CheckoutModal";
import { ReceiptModal } from "./components/ReceiptModal";
import { formatCurrency } from "./utils/format";

function POS() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [pickerItem, setPickerItem] = useState<MenuItem | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const { addItem, itemCount, total, lastOrder, dismissLastOrder } = useCart();

  function handlePick(item: MenuItem) {
    if (item.sizes?.length) {
      setPickerItem(item);
    } else {
      addItem(item);
    }
  }

  function handleSizeConfirm(size: Size) {
    if (pickerItem) addItem(pickerItem, size);
    setPickerItem(null);
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-cream-50">
      <Sidebar active={category} onSelect={setCategory} />

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header query={query} onQueryChange={setQuery} />
        <CategoryPills active={category} onSelect={setCategory} />
        <div className="flex-1 overflow-y-auto pt-5">
          <ProductGrid category={category} query={query} onPick={handlePick} />
        </div>
      </main>

      <aside className="hidden w-[400px] shrink-0 border-l border-espresso-100 lg:block">
        <CartPanel onCheckout={() => setCheckoutOpen(true)} />
      </aside>

      {itemCount > 0 && (
        <button
          onClick={() => setCartDrawerOpen(true)}
          className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-2xl bg-espresso-900 px-5 py-4 text-cream-50 shadow-panel lg:hidden"
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs text-espresso-900">
              {itemCount}
            </span>
            View order
          </span>
          <span className="font-display text-lg font-bold">
            {formatCurrency(total)}
          </span>
        </button>
      )}

      {cartDrawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-espresso-900/40 backdrop-blur-sm"
            onClick={() => setCartDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm shadow-panel">
            <CartPanel
              onClose={() => setCartDrawerOpen(false)}
              onCheckout={() => setCheckoutOpen(true)}
            />
          </div>
        </div>
      )}

      {pickerItem && (
        <SizePickerModal
          item={pickerItem}
          onConfirm={handleSizeConfirm}
          onClose={() => setPickerItem(null)}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          onClose={() => setCheckoutOpen(false)}
          onPaid={() => {
            setCheckoutOpen(false);
            setCartDrawerOpen(false);
          }}
        />
      )}

      {lastOrder && <ReceiptModal order={lastOrder} onClose={dismissLastOrder} />}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <POS />
    </CartProvider>
  );
}
