import { describe, expect, it } from "vitest";
import { addToCart, cartCount, cartSubtotal, formatINR, removeFromCart, setCartQty } from "@/lib/cart";

const products = [
  { id: "bio-combi", price: 989 },
  { id: "ts-catch", price: 300 },
];

describe("cart", () => {
  it("adds to an existing line instead of duplicating it", () => {
    const cart = addToCart(addToCart([], "bio-combi"), "bio-combi", 2);
    expect(cart).toEqual([{ productId: "bio-combi", qty: 3 }]);
  });

  it("subtotal is price times quantity across lines", () => {
    const cart = addToCart(addToCart([], "bio-combi", 2), "ts-catch", 3);
    expect(cartSubtotal(cart, products)).toBe(989 * 2 + 300 * 3);
    expect(cartCount(cart)).toBe(5);
  });

  it("lowering a quantity to zero removes the line", () => {
    const cart = setCartQty(addToCart([], "ts-catch", 1), "ts-catch", 0);
    expect(cart).toEqual([]);
  });

  it("removes a product and ignores deleted products in the subtotal", () => {
    const cart = addToCart(addToCart([], "bio-combi"), "gone", 4);
    expect(cartSubtotal(cart, products)).toBe(989);
    expect(removeFromCart(cart, "gone")).toEqual([{ productId: "bio-combi", qty: 1 }]);
  });

  it("formats rupees with Indian grouping", () => {
    expect(formatINR(1049)).toBe("₹1,049");
  });
});
