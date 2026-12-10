import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { Img, PageHero } from "@/components/site/ui";
import { photos } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/gallery")({
  head: () => pageMeta("Gallery", "Photo gallery — TS Agri products, organic farming, agricultural fields, farming activities and crops."),
  component: Gallery,
});

function Gallery() {
  const { db } = useStore();
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const cats = ["All", ...Array.from(new Set(db.gallery.map((g) => g.category)))];
  const items = filter === "All" ? db.gallery : db.gallery.filter((g) => g.category === filter);
  const current = open === null ? undefined : items[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <>
      <PageHero title="Gallery" text="Our products, the fields and farming life." image={photos.harvest} />
      <section className="container-site py-14">
        <div className="flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => { setFilter(c); setOpen(null); }} className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((g, i) => {
            const isProduct = g.category === "Products";
            return (
              <button key={g.id} type="button" onClick={() => setOpen(i)} aria-label={`Open image: ${g.title}`} className={`group relative overflow-hidden rounded-3xl text-left shadow-soft ${isProduct ? "bg-card" : "bg-muted"}`}>
                <Img src={g.image} alt={g.title} className={`aspect-square w-full transition-transform duration-700 group-hover:scale-105 ${isProduct ? "object-contain p-5" : "object-cover"}`} />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-dark/90 to-transparent px-4 pb-3 pt-8 text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="block text-sm font-semibold">{g.title}</span>
                  <span className="block text-[11px] text-leaf">{g.category}</span>
                </span>
              </button>
            );
          })}
        </div>
        {items.length === 0 ? <p className="mt-10 text-center text-muted-foreground">No images in the gallery yet.</p> : null}
      </section>

      {current ? (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-dark/95 p-4" onClick={() => setOpen(null)}>
          <button type="button" aria-label="Close preview" onClick={() => setOpen(null)} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/30">
            <Icon name="close" />
          </button>
          <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length)); }} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 rotate-180 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/30">
            <Icon name="chevron" />
          </button>
          <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setOpen((i) => (i === null ? i : (i + 1) % items.length)); }} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/30">
            <Icon name="chevron" />
          </button>
          <figure className="animate-fade-up max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Img src={current.image} alt={current.title} loading="eager" className="max-h-[78vh] w-auto max-w-full rounded-2xl bg-card object-contain" />
            <figcaption className="mt-3 text-center text-sm text-primary-foreground">
              <span className="font-semibold">{current.title}</span> <span className="text-leaf">· {current.category}</span>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}
