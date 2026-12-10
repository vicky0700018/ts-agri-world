import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { btn, DemoNote } from "@/components/site/ui";
import { formatINR } from "@/lib/cart";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/order/$orderId")({
  head: () => ({ meta: [...pageMeta("Order Confirmation", "Demo order confirmation.").meta, { name: "robots", content: "noindex" }] }),
  component: OrderConfirmation,
});

function OrderConfirmation() {
  const { orderId } = Route.useParams();
  const { db, ready } = useStore();
  const order = db.orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <section className="container-site py-28 text-center">
        {ready ? (
          <>
            <h1 className="text-3xl font-semibold text-primary">Order not found</h1>
            <p className="mt-3 text-muted-foreground">Demo orders are saved only in the browser where they were placed.</p>
            <Link to="/shop" className={`${btn.base} ${btn.primary} mt-6`}>Go to Shop</Link>
          </>
        ) : (
          <p className="text-muted-foreground">Loading order…</p>
        )}
      </section>
    );
  }

  return (
    <section className="container-site py-14 sm:py-20">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift">
        <div className="bg-primary px-6 py-10 text-center text-primary-foreground">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-leaf text-forest-dark animate-fade-up"><Icon name="check" className="size-8" /></span>
          <h1 className="mt-5 text-3xl font-semibold">Thank you, {order.customer.name}!</h1>
          <p className="mt-2 text-primary-foreground/80">Your demo order has been placed.</p>
          <p className="mt-5 inline-block rounded-full bg-primary-foreground/10 px-5 py-2 text-sm">
            Order ID: <span data-testid="order-id" className="font-semibold tracking-wider text-gold">{order.id}</span>
          </p>
        </div>
        <div className="p-6 sm:p-8">
          <ul className="grid gap-3">
            {order.items.map((it) => (
              <li key={it.productId} className="flex justify-between gap-4 text-sm">
                <span>{it.name} <span className="text-muted-foreground">× {it.qty}</span></span>
                <span className="font-semibold">{formatINR(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-border pt-4">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-semibold text-primary">{formatINR(order.total)}</span>
          </div>
          <div className="mt-6 rounded-2xl bg-background p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Delivery to</p>
            <p className="mt-1">{order.customer.address}, {order.customer.city}, {order.customer.state} – {order.customer.pin}</p>
            <p>{order.customer.phone} · {order.customer.email}</p>
          </div>
          <div className="mt-6"><DemoNote>This is a demo order. No payment was taken and nothing will be shipped.</DemoNote></div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/shop" className={`${btn.base} ${btn.primary}`}>Continue Shopping</Link>
            <Link to="/order-info" className={`${btn.base} ${btn.outline}`}>Order Information</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
