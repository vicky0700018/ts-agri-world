import { createFileRoute, Link } from "@tanstack/react-router";
import { btn, DemoNote } from "@/components/site/ui";
import { formatINR } from "@/lib/cart";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/order-info")({
  head: () => pageMeta("Order Information", "How ordering works on the TS Agri World Organic demo store, and your demo orders."),
  component: OrderInfo,
});

function OrderInfo() {
  const { db } = useStore();
  return (
    <section className="container-site py-12 sm:py-16">
      <h1 className="text-3xl font-semibold text-primary sm:text-4xl">Order Information</h1>
      <div className="mt-5 max-w-2xl"><DemoNote>This website is a demo store. Orders placed here are for demonstration only — no payment is collected and nothing is dispatched. To place a real order, please call {db.settings.phone}.</DemoNote></div>
      <h2 className="mt-10 text-xl font-semibold text-primary">Demo orders placed in this browser</h2>
      {db.orders.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
          <p className="text-muted-foreground">No demo orders yet.</p>
          <Link to="/shop" className={`${btn.base} ${btn.primary} mt-5`}>Shop Products</Link>
        </div>
      ) : (
        <ul className="mt-5 grid gap-3">
          {db.orders.map((o) => (
            <li key={o.id}>
              <Link to="/order/$orderId" params={{ orderId: o.id }} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-colors hover:border-primary">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{o.id}</p>
                  <p className="truncate text-sm text-muted-foreground">{new Date(o.createdAt).toLocaleDateString("en-IN")} · {o.items.length} {o.items.length === 1 ? "item" : "items"}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{formatINR(o.total)}</p>
                  <span className="mt-1 inline-block rounded-full bg-secondary px-3 py-0.5 text-xs font-semibold text-primary">{o.status}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
