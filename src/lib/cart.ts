export type CartLine = { productId: string; qty: number };
type Priced = { id: string; price: number };

export function addToCart(cart: CartLine[], productId: string, qty = 1): CartLine[] {
  const add = Math.max(1, Math.floor(qty));
  if (cart.some((l) => l.productId === productId)) {
    return cart.map((l) => (l.productId === productId ? { ...l, qty: l.qty + add } : l));
  }
  return [...cart, { productId, qty: add }];
}

/** Sets a line's quantity; zero or less removes the line. */
export function setCartQty(cart: CartLine[], productId: string, qty: number): CartLine[] {
  const q = Math.floor(qty);
  if (q <= 0) return cart.filter((l) => l.productId !== productId);
  return cart.map((l) => (l.productId === productId ? { ...l, qty: q } : l));
}

export function removeFromCart(cart: CartLine[], productId: string): CartLine[] {
  return cart.filter((l) => l.productId !== productId);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((n, l) => n + l.qty, 0);
}

/** Sum of price x quantity; lines whose product no longer exists count as zero. */
export function cartSubtotal(cart: CartLine[], products: Priced[]): number {
  return cart.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.productId);
    return p ? sum + p.price * l.qty : sum;
  }, 0);
}

export function formatINR(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
