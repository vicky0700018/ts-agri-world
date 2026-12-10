import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { btn, Img, PageHero, SectionHeading } from "@/components/site/ui";
import { photos } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/solutions")({
  head: () => pageMeta("Our Solutions", "Agricultural solutions from TS Agri World Organic — organic agriculture, soil nutrition, crop care and farming support."),
  component: Solutions,
});

const AREAS = [
  { title: "Organic Agriculture", image: photos.compost, text: "Organic manure and bio-based inputs for growers who want to include organic products in their farming practice.", points: ["Bio rich organic manure", "Phosphate rich organic manure", "For field, orchard and vegetable farming"] },
  { title: "Soil Nutrition", image: photos.soil, text: "Products intended to be used as part of soil management, alongside your regular practices and local agronomy advice.", points: ["Granular products for easy handling", "Organic matter based inputs", "Follow label directions for application"] },
  { title: "Crop Care", image: photos.orchard, text: "Field-care products such as sticky traps that can be part of an everyday crop care routine.", points: ["Non-chemical sticky traps", "Simple to place in the field", "Suitable for a range of crops"] },
  { title: "Farming Support", image: photos.farmers, text: "Our team is available on phone and WhatsApp to help you pick the right product from our range.", points: ["Product selection guidance", "Dealer and bulk enquiries welcome", "Direct contact with our team"] },
];

function Solutions() {
  const { db } = useStore();
  return (
    <>
      <PageHero title="Our Solutions" text="Product categories and their intended applications. Information on this page is general — always follow the product label." image={photos.irrigation} />
      <section className="container-site grid gap-16 py-20">
        {AREAS.map((a, i) => (
          <div key={a.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <Img src={a.image} alt={a.title} className={`aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift ${i % 2 === 1 ? "lg:order-2" : ""}`} />
            <div>
              <p className="font-display text-5xl font-semibold text-leaf/60">0{i + 1}</p>
              <h2 className="mt-2 text-3xl font-semibold text-primary">{a.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{a.text}</p>
              <ul className="mt-5 grid gap-2.5">
                {a.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-primary"><Icon name="check" className="size-3.5" /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
      <section className="bg-card py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Agricultural Product Portfolio" title="Categories in our range" text="Demo categories used to organise this store." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {db.categories.map((c) => {
              const count = db.products.filter((p) => p.categoryId === c.id).length;
              return (
                <Link key={c.id} to="/shop" search={{ category: c.id }} className="group overflow-hidden rounded-3xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="overflow-hidden">
                    <Img src={c.image} alt={c.name} className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold text-primary">{c.name}</h3>
                      <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">{count} {count === 1 ? "product" : "products"}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-muted-foreground">
            Descriptions are general information only and are not a guarantee of crop results. Results in the field depend on soil, weather and farming practices.
          </p>
          <div className="mt-8 text-center">
            <Link to="/contact" className={`${btn.base} ${btn.primary}`}>Talk to Our Team</Link>
          </div>
        </div>
      </section>
    </>
  );
}
