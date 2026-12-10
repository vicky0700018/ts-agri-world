import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon, type IconName } from "@/components/icons";
import { btn, Img, ProductCard, SectionHeading } from "@/components/site/ui";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Organic Agriculture Products",
      "Organic manure, bio fertilizers and farming solutions from TS Agri World Organic Pvt Ltd. Browse the range and contact our team.",
    ),
  component: Index,
});

const HIGHLIGHTS: { icon: IconName; title: string }[] = [
  { icon: "factory", title: "Agricultural Product Manufacturing" },
  { icon: "sprout", title: "Organic Farming Solutions" },
  { icon: "shield", title: "Quality-Focused Products" },
  { icon: "heart", title: "Supporting Better Agriculture" },
];

const WHY: { icon: IconName; title: string; text: string }[] = [
  { icon: "factory", title: "Agricultural Product Manufacturing", text: "We manufacture and sell agricultural products under our own TS Agri brand." },
  { icon: "sun", title: "Farming-Focused Solutions", text: "Our range is built around everyday needs in the field — soil, crop nutrition and care." },
  { icon: "layers", title: "Product Variety", text: "Organic manure, granular fertilizers, liquid bio fertilizers and field-care products in one place." },
  { icon: "leaf", title: "Commitment to Agriculture", text: "We work with farmers and growers and stay available to guide product choices." },
];

function Index() {
  const { db } = useStore();
  const { home } = db;
  const featured = db.products.filter((p) => p.featured);
  const show = home.sections;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest-dark">
        <img src={home.heroImage} alt="Green agricultural fields at sunrise" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-dark via-forest-dark/75 to-forest-dark/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-forest-dark/80 to-transparent" />
        <div className="container-site flex min-h-[78vh] flex-col justify-center py-20 sm:min-h-[84vh]">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leaf backdrop-blur-sm animate-fade-up">
            <Icon name="leaf" className="size-3.5" /> TS Agri World Organic Pvt Ltd
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] text-primary-foreground animate-fade-up sm:text-6xl lg:text-7xl" style={{ animationDelay: "0.1s" }}>
            {home.heroHeading}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85 animate-fade-up sm:text-lg" style={{ animationDelay: "0.2s" }}>
            {home.heroDescription}
          </p>
          <div className="mt-9 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/shop" className={`${btn.base} ${btn.gold} px-7 py-3.5`}>Explore Products <Icon name="arrow" className="size-4" /></Link>
            <Link to="/contact" className={`${btn.base} ${btn.ghostLight} px-7 py-3.5`}>Contact Our Team</Link>
          </div>
        </div>
      </section>

      {show.highlights ? (
        <section className="relative z-10 -mt-10">
          <div className="container-site">
            <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-lift sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((h) => (
                <div key={h.title} className="flex items-center gap-4 bg-card p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-primary"><Icon name={h.icon} className="size-6" /></span>
                  <p className="text-sm font-semibold leading-snug text-foreground">{h.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {show.featured ? (
        <section className="container-site py-20">
          <SectionHeading eyebrow="Featured Products" title="From our product range" text="Products manufactured and marketed by TS Agri World Organic. Prices shown are reference prices for this demo store." />
          {featured.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <p className="mt-10 text-center text-muted-foreground">No featured products are selected right now.</p>
          )}
          <div className="mt-10 text-center">
            <Link to="/shop" className={`${btn.base} ${btn.outline}`}>View All Products <Icon name="arrow" className="size-4" /></Link>
          </div>
        </section>
      ) : null}

      {show.why ? (
        <section className="bg-card py-20">
          <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div className="relative">
              <Img src={db.about.image} alt="Farmers working in a vegetable field" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift" />
              <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-gold p-5 text-gold-foreground shadow-lift sm:block">
                <p className="font-display text-lg font-semibold leading-tight">Made for<br />the field</p>
              </div>
            </div>
            <div>
              <SectionHeading center={false} eyebrow="Why Choose Us" title="A manufacturer focused on farming" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {WHY.map((w) => (
                  <div key={w.title} className="group rounded-3xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-leaf hover:shadow-soft">
                    <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-organic"><Icon name={w.icon} /></span>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {show.solutions ? (
        <section className="container-site py-20">
          <SectionHeading eyebrow="Our Agricultural Solutions" title="Browse by category" text="Demo categories that group our range. Always follow the product label for use." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {db.categories.map((c) => (
              <Link key={c.id} to="/shop" search={{ category: c.id }} className="group relative isolate flex aspect-[3/4] items-end overflow-hidden rounded-3xl shadow-soft">
                <Img src={c.image} alt={c.name} className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-dark via-forest-dark/40 to-transparent" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold leading-tight text-primary-foreground">{c.name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold">View products <Icon name="arrow" className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {show.promo ? (
        <section className="container-site pb-20">
          <div className="relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center shadow-lift sm:px-16 sm:py-24">
            <Img src={home.promoImage} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-forest-dark/75" />
            <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight text-primary-foreground sm:text-5xl">{home.promoHeading}</h2>
            <Link to="/shop" className={`${btn.base} ${btn.gold} mt-8 px-8 py-3.5`}>Explore Our Products</Link>
          </div>
        </section>
      ) : null}

      {show.gallery ? (
        <section className="bg-card py-20">
          <div className="container-site">
            <SectionHeading eyebrow="Gallery" title="From the fields and our product range" />
            <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {db.gallery.slice(0, 8).map((g) => {
                const isProduct = g.category === "Products";
                return (
                  <Link key={g.id} to="/gallery" className={`group relative overflow-hidden rounded-3xl ${isProduct ? "bg-secondary/60" : "bg-muted"}`}>
                    <Img src={g.image} alt={g.title} className={`aspect-square w-full transition-transform duration-700 group-hover:scale-105 ${isProduct ? "object-contain p-5" : "object-cover"}`} />
                    <span className="absolute inset-x-0 bottom-0 translate-y-full bg-forest-dark/85 px-4 py-2.5 text-xs font-medium text-primary-foreground transition-transform duration-300 group-hover:translate-y-0">{g.title}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-10 text-center">
              <Link to="/gallery" className={`${btn.base} ${btn.outline}`}>Open Gallery <Icon name="arrow" className="size-4" /></Link>
            </div>
          </div>
        </section>
      ) : null}

      {show.cta ? (
        <section className="container-site py-20">
          <div className="grid items-center gap-8 rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground shadow-lift sm:px-14 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-3xl font-semibold sm:text-5xl">{home.ctaHeading}</h2>
              <p className="mt-4 max-w-xl text-primary-foreground/80">{home.ctaText}</p>
            </div>
            <Link to="/contact" className={`${btn.base} ${btn.gold} px-8 py-4 text-base`}>Contact Us <Icon name="arrow" className="size-4" /></Link>
          </div>
        </section>
      ) : null}
    </>
  );
}
