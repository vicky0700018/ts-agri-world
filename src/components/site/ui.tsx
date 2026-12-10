import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { formatINR } from "@/lib/cart";
import type { Product } from "@/lib/data";
import { useStore } from "@/lib/store";

export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  primary: "bg-primary text-primary-foreground shadow-soft hover:bg-forest-dark hover:-translate-y-0.5",
  gold: "bg-gold text-gold-foreground shadow-soft hover:brightness-105 hover:-translate-y-0.5",
  outline: "border border-primary/25 bg-card text-primary hover:border-primary hover:bg-secondary",
  ghostLight: "border border-primary-foreground/40 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/15",
};

const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#eef1e2"/><path d="M170 180c0-36 21-57 66-57 0 39-21 60-57 60" fill="#86B94A"/><path d="M166 192c9-27 27-45 51-54" fill="none" stroke="#164B32" stroke-width="5" stroke-linecap="round"/><text x="200" y="232" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#164B32">Image unavailable</text></svg>',
  );

/** Image with a built-in fallback when the source is missing or fails to load. */
export function Img({ src, alt, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    setFailed(false);
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0 && src) setFailed(true);
  }, [src]);
  return (
    <img
      ref={ref}
      src={failed || !src ? FALLBACK : src}
      alt={alt ?? ""}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}

export function SectionHeading({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-organic">
        <span className="h-px w-8 bg-gold" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold text-primary sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p> : null}
    </div>
  );
}

export function PageHero({ title, text, image }: { title: string; text: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-dark">
      <img src={image} alt="" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-dark via-forest-dark/80 to-transparent" />
      <div className="container-site py-16 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-leaf">TS Agri World Organic</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-primary-foreground animate-fade-up sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">{text}</p>
      </div>
    </section>
  );
}

export function QtyStepper({ qty, onChange, small = false }: { qty: number; onChange: (q: number) => void; small?: boolean }) {
  const size = small ? "size-8" : "size-10";
  return (
    <div className="inline-flex items-center rounded-full border border-input bg-card">
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(qty - 1)} className={`${size} grid place-items-center rounded-full text-primary transition-colors hover:bg-secondary`}>
        <Icon name="minus" className="size-4" />
      </button>
      <span aria-label="Quantity" className="min-w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(qty + 1)} className={`${size} grid place-items-center rounded-full text-primary transition-colors hover:bg-secondary`}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { db, addItem, toast } = useStore();
  const category = db.categories.find((c) => c.id === product.categoryId);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
      <Link to="/product/$productId" params={{ productId: product.id }} className="relative block bg-linear-to-b from-secondary/60 to-card p-6">
        <Img src={product.image} alt={product.name} className="mx-auto h-56 w-full object-contain transition-transform duration-500 group-hover:scale-105" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold ${product.available ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
          {product.available ? "In Stock" : "Out of Stock"}
        </span>
        {product.featured ? (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-gold-foreground">
            <Icon name="star" className="size-3" /> Featured
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-organic">{category?.name ?? "Agricultural Product"}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug text-foreground">
          <Link to="/product/$productId" params={{ productId: product.id }} className="hover:text-primary">{product.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.short}</p>
        <p className="mt-4 text-2xl font-semibold text-primary">{formatINR(product.price)}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link to="/product/$productId" params={{ productId: product.id }} className={`${btn.base} ${btn.outline} px-3 py-2.5`}>View Details</Link>
          <button
            type="button"
            disabled={!product.available}
            onClick={() => {
              addItem(product.id);
              toast(`${product.name} added to cart`);
            }}
            className={`${btn.base} ${btn.primary} px-3 py-2.5`}
          >
            <Icon name="cart" className="size-4" /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`animate-toast-in flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-lift ${t.kind === "error" ? "bg-destructive text-destructive-foreground" : "bg-forest-dark text-primary-foreground"}`}>
          <span className={`grid size-6 shrink-0 place-items-center rounded-full ${t.kind === "error" ? "bg-destructive-foreground/20" : "bg-leaf text-forest-dark"}`}>
            <Icon name={t.kind === "error" ? "close" : "check"} className="size-3.5" />
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-2xl border border-gold/50 bg-gold/15 px-4 py-3 text-sm text-foreground">
      <Icon name="info" className="mt-0.5 size-4 shrink-0 text-primary" />
      <span>{children}</span>
    </p>
  );
}
