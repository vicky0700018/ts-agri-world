import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { btn, DemoNote, Img, QtyStepper } from "@/components/site/ui";
import { cartSubtotal, formatINR } from "@/lib/cart";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => pageMeta("Shopping Cart", "Review the products in your cart before the demo checkout."),
  component: Cart,
});

function Cart() {
  const { db, cart, setQty, removeItem, toast } = useStore();
  const lines = cart.flatMap((l) => {
    const p = db.products.find((x) => x.id === l.productId);
    return p ? [{ product: p, qty: l.qty }] : [];
  });
  const subtotal = cartSubtotal(cart, db.products);

  return (
    <section className="container-site py-12 sm:py-16">
      <h1 className="text-3xl font-semibold text-primary sm:text-4xl">Shopping Cart</h1>
      {lines.length === 0 ? (
        <div className="mt-8 rounded-[2rem] border border-dashed border-border bg-card p-14 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-primary"><Icon name="cart" className="size-7" /></span>
          <p className="mt-5 text-xl font-semibold text-foreground">Your cart is empty</p>
          <p className="mt-2 text-muted-foreground">Add products from the shop to see them here.</p>
          <Link to="/shop" className={`${btn.base} ${btn.primary} mt-6`}>Continue Shopping</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <ul className="grid gap-4">
            {lines.map(({ product, qty }) => (
              <li key={product.id} data-testid="cart-line" className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center">
                <Link to="/product/$productId" params={{ productId: product.id }} className="rounded-2xl bg-secondary/50 p-2">
                  <Img src={product.image} alt={product.name} className="h-20 w-full object-contain" />
                </Link>
                <div className="min-w-0">
                  <Link to="/product/$productId" params={{ productId: product.id }} className="font-semibold text-foreground hover:text-primary">{product.name}</Link>
                  <p className="mt-1 text-sm text-muted-foreground">{formatINR(product.price)} each</p>
                  <div className="mt-3 flex items-center gap-3">
                    <QtyStepper small qty={qty} onChange={(q) => setQty(product.id, q)} />
                    <button type="button" onClick={() => { removeItem(product.id); toast(`${product.name} removed`); }} className="inline-flex items-center gap-1 text-xs font-semibold text-destructive hover:underline">
                      <Icon name="trash" className="size-4" /> Remove
                    </button>
                  </div>
                </div>
                <p className="col-span-2 text-right text-lg font-semibold text-primary sm:col-span-1">{formatINR(product.price * qty)}</p>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-lift lg:sticky lg:top-32">
            <h2 className="text-xl font-semibold text-primary">Order Summary</h2>
            <dl className="mt-5 grid gap-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd data-testid="cart-subtotal" className="font-semibold">{formatINR(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd className="font-medium">To be confirmed</dd></div>
              <div className="flex justify-between border-t border-border pt-3 text-base"><dt className="font-semibold">Total</dt><dd data-testid="cart-total" className="text-xl font-semibold text-primary">{formatINR(subtotal)}</dd></div>
            </dl>
            <Link to="/checkout" className={`${btn.base} ${btn.primary} mt-6 w-full py-3.5`}>Proceed to Checkout</Link>
            <Link to="/shop" className={`${btn.base} ${btn.outline} mt-3 w-full`}>Continue Shopping</Link>
            <div className="mt-5"><DemoNote>Demo store — no real payment is taken.</DemoNote></div>
          </aside>
        </div>
      )}
    </section>
  );
}
