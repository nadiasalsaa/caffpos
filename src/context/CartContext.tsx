import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CartLine,
  CompletedOrder,
  MenuItem,
  OrderType,
  PaymentMethod,
  Size,
} from "../types";

export const TAX_RATE = 0.085;
export const LOYALTY_DISCOUNT_RATE = 0.1;

function lineKey(itemId: string, sizeId?: string) {
  return sizeId ? `${itemId}::${sizeId}` : itemId;
}

function unitPrice(item: MenuItem, size?: Size) {
  return item.price + (size?.delta ?? 0);
}

interface CartContextValue {
  lines: CartLine[];
  orderType: OrderType;
  customer: string;
  tableNumber: string;
  loyaltyApplied: boolean;
  orderCounter: number;
  lastOrder: CompletedOrder | null;
  setOrderType: (t: OrderType) => void;
  setCustomer: (name: string) => void;
  setTableNumber: (n: string) => void;
  setLoyaltyApplied: (v: boolean) => void;
  addItem: (item: MenuItem, size?: Size) => void;
  incQty: (key: string) => void;
  decQty: (key: string) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  itemCount: number;
  completeOrder: (payment: PaymentMethod, cashReceived?: number) => CompletedOrder;
  dismissLastOrder: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [orderType, setOrderType] = useState<OrderType>("dine-in");
  const [customer, setCustomer] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [loyaltyApplied, setLoyaltyApplied] = useState(false);
  const [orderCounter, setOrderCounter] = useState(101);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);

  const addItem = useCallback((item: MenuItem, size?: Size) => {
    setLines((prev) => {
      const key = lineKey(item.id, size?.id);
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, qty: l.qty + 1 } : l,
        );
      }
      return [...prev, { key, item, size, qty: 1 }];
    });
  }, []);

  const incQty = useCallback((key: string) => {
    setLines((prev) =>
      prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)),
    );
  }, []);

  const decQty = useCallback((key: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
    setCustomer("");
    setTableNumber("");
    setLoyaltyApplied(false);
  }, []);

  const subtotal = useMemo(
    () =>
      lines.reduce(
        (sum, l) => sum + unitPrice(l.item, l.size) * l.qty,
        0,
      ),
    [lines],
  );

  const discount = loyaltyApplied ? subtotal * LOYALTY_DISCOUNT_RATE : 0;
  const tax = (subtotal - discount) * TAX_RATE;
  const total = subtotal - discount + tax;
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);

  const completeOrder = useCallback(
    (payment: PaymentMethod, cashReceived?: number): CompletedOrder => {
      const order: CompletedOrder = {
        id: crypto.randomUUID(),
        number: orderCounter,
        createdAt: Date.now(),
        lines,
        orderType,
        customer: customer || (orderType === "dine-in" && tableNumber ? `Table ${tableNumber}` : "Guest"),
        subtotal,
        tax,
        discount,
        total,
        payment,
        cashReceived,
      };
      setLastOrder(order);
      setOrderCounter((n) => n + 1);
      setLines([]);
      setCustomer("");
      setTableNumber("");
      setLoyaltyApplied(false);
      return order;
    },
    [lines, orderType, customer, tableNumber, subtotal, tax, discount, total, orderCounter],
  );

  const dismissLastOrder = useCallback(() => setLastOrder(null), []);

  const value: CartContextValue = {
    lines,
    orderType,
    customer,
    tableNumber,
    loyaltyApplied,
    orderCounter,
    lastOrder,
    setOrderType,
    setCustomer,
    setTableNumber,
    setLoyaltyApplied,
    addItem,
    incQty,
    decQty,
    removeLine,
    clearCart,
    subtotal,
    discount,
    tax,
    total,
    itemCount,
    completeOrder,
    dismissLastOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export { unitPrice };
