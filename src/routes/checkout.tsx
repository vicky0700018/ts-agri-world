import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Field, TextArea, validEmail, validPhone } from "@/components/site/form";
import { btn, DemoNote, Img } from "@/components/site/ui";
import { cartSubtotal, formatINR } from "@/lib/cart";
import type { Order } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => pageMeta("Demo Checkout", "Demo checkout for the TS Agri World Organic store. No real payment is processed."),
  component: Checkout,
});

const empty = { name: "", phone: "", email: "", address: "", city: "", state: "", pin: "" };
type Key = keyof typeof empty;

function Checkout() {
  const { db, cart, setDb, clearCart, toast } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const lines = cart.flatMap((l) => {
    const p = db.products.find((x) => x.id === l.productId);
    return p ? [{ product: p, qty: l.qty }] : [];
  });
  const total = cartSubtotal(cart, db.products);

  const bind = (k: Key) => ({
    value: form[k],
    error: errors[k],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    const er: Partial<Record<Key, string>> = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!validPhone(form.phone)) er.phone = "Enter a valid phone number";
    if (!validEmail(form.email)) er.email = "Enter a valid email";
    if (!form.address.trim()) er.address = "Please enter the delivery address";
    if (!form.city.trim()) er.city = "Please enter the city";
    if (!form.state.trim()) er.state = "Please enter the state";
    if (!/^\d{6}$/.test(form.pin.trim())) er.pin = "PIN code must be 6 digits";
    setErrors(er);
    if (Object.keys(er).length > 0 || lines.length === 0) return;
    const order: Order = {
      id: "TSA-" + Date.now().toString().slice(-8),
      createdAt: new Date().toISOString(),
      customer: { ...form },
      items: lines.map(({ product, qty }) => ({ productId: product.id, name: product.name, price: product.price, qty, image: product.image })),
      total,
      status: "Pending",
    };
    setDb((d) => ({ ...d, orders: [order, ...d.orders] }));
    clearCart();
    toast("Demo order placed");
    void navigate({ to: "/order/$orderId", params: { orderId: order.id } });
  }

  if (lines.length === 0) {
    return (
      <section className="container-site py-24 text-center">
        <h1 className="text-3xl font-semibold text-primary">Nothing to check out</h1>
        <p className="mt-3 text-muted-foreground">Your cart is empty.</p>
        <Link to="/shop" className={`${btn.base} ${btn.primary} mt-6`}>Go to Shop</Link>
      </section>
    );
  }

  return (
    <section className="container-site py-12 sm:py-16">
      <h1 className="text-3xl font-semibold text-primary sm:text-4xl">Demo Checkout</h1>
      <div className="mt-4 max-w-2xl"><DemoNote>This is a demonstration checkout. No payment is collected and no real order is dispatched.</DemoNote></div>
      <form onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem]">
        <div className="grid h-fit gap-4 rounded-[2rem] border border-border bg-card p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-semibold text-primary">Delivery Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Customer Name" autoComplete="name" {...bind("name")} />
            <Field label="Phone Number" type="tel" autoComplete="tel" {...bind("phone")} />
          </div>
          <Field label="Email" type="email" autoComplete="email" {...bind("email")} />
          <TextArea label="Delivery Address" rows={3} autoComplete="street-address" {...bind("address")} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="City" {...bind("city")} />
            <Field label="State" {...bind("state")} />
            <Field label="PIN Code" inputMode="numeric" maxLength={6} {...bind("pin")} />
          </div>
        </div>
        <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-lift lg:sticky lg:top-32">
          <h2 className="text-xl font-semibold text-primary">Order Summary</h2>
          <ul className="mt-5 grid gap-4">
            {lines.map(({ product, qty }) => (
              <li key={product.id} className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-3">
                <Img src={product.image} alt="" className="size-14 rounded-xl bg-secondary/50 object-contain p-1" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{qty} × {formatINR(product.price)}</p>
                </div>
                <p className="text-sm font-semibold">{formatINR(product.price * qty)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-between border-t border-border pt-4 text-base">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-semibold text-primary">{formatINR(total)}</span>
          </div>
          <button type="submit" className={`${btn.base} ${btn.gold} mt-6 w-full py-3.5`}>Place Demo Order</button>
          <Link to="/cart" className={`${btn.base} ${btn.outline} mt-3 w-full`}>Back to Cart</Link>
        </aside>
      </form>
    </section>
  );
}
