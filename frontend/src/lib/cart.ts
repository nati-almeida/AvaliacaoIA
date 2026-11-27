import type { Product } from "./menu-data";

export interface CartItem { product: Product; quantity: number }

export function addItem(items: CartItem[], product: Product): CartItem[] {
  const found = items.find((i) => i.product.id === product.id);
  if (found) return items.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
  return [...items, { product, quantity: 1 }];
}
export function changeQty(items: CartItem[], id: string, delta: number): CartItem[] {
  return items
    .map((i) => (i.product.id === id ? { ...i, quantity: i.quantity + delta } : i))
    .filter((i) => i.quantity > 0);
}
export function removeItem(items: CartItem[], id: string): CartItem[] {
  return items.filter((i) => i.product.id !== id);
}
export const subtotal = (i: CartItem) => Math.round(i.product.price * i.quantity * 100) / 100;
export const cartTotal = (items: CartItem[]) => Math.round(items.reduce((s, i) => s + i.product.price * i.quantity, 0) * 100) / 100;
export const cartCount = (items: CartItem[]) => items.reduce((s, i) => s + i.quantity, 0);
