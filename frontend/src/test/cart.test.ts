import { describe, it, expect } from "vitest";
import { addItem, changeQty, removeItem, cartTotal, cartCount, subtotal } from "@/lib/cart";
import { PRODUCTS } from "@/lib/menu-data";

const burger = PRODUCTS.find((p) => p.id === "x-burger")!;
const refri = PRODUCTS.find((p) => p.id === "refrigerante")!;

describe("carrinho", () => {
  it("soma quantidade ao adicionar o mesmo produto", () => {
    const c = addItem(addItem([], burger), burger);
    expect(c).toHaveLength(1);
    expect(c[0]!.quantity).toBe(2);
    expect(subtotal(c[0]!)).toBe(45.8);
  });
  it("calcula total e contagem", () => {
    const c = addItem(addItem(addItem([], burger), refri), refri);
    expect(cartTotal(c)).toBe(34.9);
    expect(cartCount(c)).toBe(3);
  });
  it("remove item ao decrementar até zero", () => {
    expect(changeQty(addItem([], burger), "x-burger", -1)).toHaveLength(0);
  });
  it("remove produto", () => {
    expect(removeItem(addItem([], burger), "x-burger")).toHaveLength(0);
  });
});
