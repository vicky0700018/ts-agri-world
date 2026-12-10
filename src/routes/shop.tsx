import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { PageHero, ProductCard } from "@/components/site/ui";
import { photos } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

type ShopSearch = { q?: string; category?: string; sort?: string; featured?: string };

function makeSearch(q: string, category: string, sort: string, featured: boolean): ShopSearch {
  const out: ShopSearch = {};
  if (q) out.q = q;
  if (category) out.category = category;
  if (sort) out.sort = sort;
  if (featured) out.featured = "1";
  return out;
}

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): ShopSearch => {
    const str = (k: string) => (typeof s[k] === "string" ? (s[k] as string) : "");
    return makeSearch(str("q"), str("category"), str("sort"), str("featured") === "1");
  },
  head: () => pageMeta("Shop Products", "Shop TS Agri products — Bio Combi, TS Sanjeevani Plus, PROM, TS Eco Charge and TS Catch. Search, filter and add to cart."),
  component: Shop,
});

function Shop() {
  const { db } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";
  const category = search.category ?? "";
  const sort = search.sort ?? "";
  const featuredOnly = search.featured === "1";

  const set = (next: { q?: string; category?: string; sort?: string; featured?: boolean }) =>
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: makeSearch(next.q ?? q, next.category ?? category, next.sort ?? sort, next.featured ?? featuredOnly),
    });

  const term = q.trim().toLowerCase();
  let list = db.products.filter((p) => {
    if (category && p.categoryId !== category) return false;
    if (featuredOnly && !p.featured) return false;
    if (!term) return true;
    return (p.name + " " + p.short + " " + p.description).toLowerCase().includes(term);
  });
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary"}`;

  return (
    <>
      <PageHero title="Shop Products" text="Browse the TS Agri range. This is a demo store — prices are reference prices and no payment is taken." image={photos.crops} />
      <section className="container-site py-12">
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1fr_auto]">
            <label className="flex items-center gap-2 rounded-full border border-input bg-background px-4">
              <Icon name="search" className="size-4 text-muted-foreground" />
              <input value={q} onChange={(e) => set({ q: e.target.value })} placeholder="Search products by name…" aria-label="Search products" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-hidden" />
              {q ? <button type="button" aria-label="Clear search" onClick={() => set({ q: "" })} className="text-muted-foreground hover:text-primary"><Icon name="close" className="size-4" /></button> : null}
            </label>
            <select value={sort} onChange={(e) => set({ sort: e.target.value })} aria-label="Sort products" className="rounded-full border border-input bg-background px-4 py-3 text-sm font-medium outline-hidden">
              <option value="">Sort: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button type="button" onClick={() => set({ category: "" })} className={chip(category === "")}>All Products</button>
            {db.categories.map((c) => (
              <button key={c.id} type="button" onClick={() => set({ category: c.id })} className={chip(category === c.id)}>{c.name}</button>
            ))}
            <button type="button" aria-pressed={featuredOnly} onClick={() => set({ featured: !featuredOnly })} className={`${chip(featuredOnly)} inline-flex items-center gap-1.5`}>
              <Icon name="star" className="size-3.5" /> Featured only
            </button>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" data-testid="result-count">{list.length} {list.length === 1 ? "product" : "products"} found</p>
        {list.length > 0 ? (
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <p className="text-lg font-semibold text-primary">No products match your search</p>
            <button type="button" onClick={() => void navigate({ to: ".", search: {} })} className="mt-4 text-sm font-semibold text-organic underline underline-offset-4">Clear all filters</button>
          </div>
        )}
      </section>
    </>
  );
}
