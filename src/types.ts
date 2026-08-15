export type CategoryId =
  | "coffee"
  | "cold"
  | "tea"
  | "pastries"
  | "food"
  | "extras";

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
}

export type Tag = "Bestseller" | "New" | "Vegan" | "Signature";

export interface Size {
  id: "S" | "M" | "L";
  label: string;
  delta: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  description: string;
  icon: string;
  accent: string;
  tags?: Tag[];
  sizes?: Size[];
}

export interface CartLine {
  key: string;
  item: MenuItem;
  size?: Size;
  qty: number;
  note?: string;
}

export type OrderType = "dine-in" | "takeaway" | "delivery";

export type PaymentMethod = "cash" | "card" | "wallet";

export interface CompletedOrder {
  id: string;
  number: number;
  createdAt: number;
  lines: CartLine[];
  orderType: OrderType;
  customer: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  payment: PaymentMethod;
  cashReceived?: number;
}
