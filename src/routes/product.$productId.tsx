import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { btn, Img, ProductCard, QtyStepper } from "@/components/site/ui";
import { formatINR } from "@/lib/cart";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/product/$productId")({
  head: () => pageMeta("Product Details", "Product details, price and description from TS Agri World Organic Pvt Ltd."),
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  const { db, ready, addItem, toast } = useStore();
  const product = db.products.find((p) => p.id === productId);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setQty(1);
    setActive(0);
  }, [productId]);

  if (!product) {
    return (
      <section className="container-site py-28 text-center">
        {ready ? (
          <>
            <h1 className="text-3xl font-semibold text-primary">Product not found</h1>
            <p className="mt-3 text-muted-foreground">This product may have been removed.</p>
            <Link to="/shop" className={`${btn.base} ${btn.primary} mt-6`}>Back to Shop</Link>
          </>
        ) : (
          <p className="text-muted-foreground">Loading product…</p>
        )}
      </section>
    );
  }

  const images = product.images.length > 0 ? product.images : [product.image];
  const shown = images[active] ?? product.image;
  const category = db.categories.find((c) => c.id === product.categoryId);
  const sameCategory = db.products.filter((p) => p.id !== product.id && p.categoryId === product.categoryId);
  const others = db.products.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId);
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <section className="container-site py-10 sm:py-14">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary">Home</Link>
          <Icon name="chevron" className="size-3.5" />
          <Link to="/shop" className="hover:text-primary">Shop Products</Link>
          <Icon name="chevron" className="size-3.5" />
          <span className="text-foreground">{product.name}</span>
        </nav>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-soft">
              <Img src={shown} alt={product.name} loading="eager" className="mx-auto h-80 w-full object-contain sm:h-[28rem]" />
            </div>
            {images.length > 1 ? (
              <div className="mt-4 flex gap-3">
                {images.map((src, i) => (
                  <button key={src + i} type="button" aria-label={`Show image ${i + 1}`} onClick={() => setActive(i)} className={`rounded-2xl border-2 bg-card p-2 transition-colors ${i === active ? "border-primary" : "border-border hover:border-leaf"}`}>
                    <Img src={src} alt="" className="size-16 object-contain" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-organic">{category?.name ?? "Agricultural Product"}</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight text-primary sm:text-4xl">{product.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p className="text-3xl font-semibold text-foreground">{formatINR(product.price)}</p>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.available ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}>
                {product.available ? "In Stock (demo)" : "Out of Stock (demo)"}
              </span>
            </div>
            <p className="mt-5 text-base font-medium text-foreground">{product.short}</p>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">{product.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QtyStepper qty={qty} onChange={(q) => setQty(Math.max(1, q))} />
              <button
                type="button"
                disabled={!product.available}
                onClick={() => {
                  addItem(product.id, qty);
                  toast(`${qty} × ${product.name} added to cart`);
                }}
                className={`${btn.base} ${btn.primary} px-8 py-3.5`}
              >
                <Icon name="cart" className="size-4" /> Add to Cart
              </button>
              <Link to="/cart" className={`${btn.base} ${btn.outline} py-3.5`}>View Cart</Link>
            </div>
            <ul className="mt-8 grid gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
              <li className="flex items-center gap-3"><Icon name="factory" className="size-4 text-organic" /> Manufactured and marketed by TS Agri World Organic Pvt Ltd</li>
              <li className="flex items-center gap-3"><Icon name="info" className="size-4 text-organic" /> Always read the product label before use</li>
              <li className="flex items-center gap-3"><Icon name="phone" className="size-4 text-organic" /> Questions? Call {db.settings.phone}</li>
            </ul>
          </div>
        </div>
      </section>
      {related.length > 0 ? (
        <section className="bg-card py-16">
          <div className="container-site">
            <h2 className="text-2xl font-semibold text-primary sm:text-3xl">Related Products</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
