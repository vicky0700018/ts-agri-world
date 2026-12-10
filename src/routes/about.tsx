import { createFileRoute, Link } from "@tanstack/react-router";
import { Icon, type IconName } from "@/components/icons";
import { btn, Img, PageHero, SectionHeading } from "@/components/site/ui";
import { photos } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About Us", "About TS Agri World Organic Pvt Ltd — manufacturing and selling of agricultural products, our focus, vision and mission."),
  component: About,
});

function About() {
  const { db } = useStore();
  const a = db.about;
  const blocks: { icon: IconName; title: string; text: string }[] = [
    { icon: "clipboard", title: "Business Activities", text: a.activities },
    { icon: "factory", title: "Agricultural Manufacturing Focus", text: a.manufacturing },
    { icon: "box", title: "Product Portfolio", text: a.portfolio },
  ];
  return (
    <>
      <PageHero title="About TS Agri World Organic" text="An agricultural products company manufacturing and selling organic and bio-based farm inputs." image={photos.promo} />
      <section className="container-site grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading center={false} eyebrow="Company Overview" title={db.settings.businessName} />
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground">{a.intro}</p>
          <div className="mt-8 flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Icon name="user" className="size-6" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-organic">Business Owner</p>
              <p className="mt-1 text-lg font-semibold text-foreground">{a.owner}</p>
            </div>
          </div>
        </div>
        <Img src={a.image} alt="Farmers working in a green field" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
      </section>
      <section className="bg-card py-20">
        <div className="container-site grid gap-6 lg:grid-cols-3">
          {blocks.map((b) => (
            <div key={b.title} className="rounded-3xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary"><Icon name={b.icon} className="size-6" /></span>
              <h2 className="mt-5 text-xl font-semibold text-primary">{b.title}</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-site grid gap-6 py-20 md:grid-cols-2">
        <div className="rounded-[2rem] bg-primary p-9 text-primary-foreground shadow-lift">
          <Icon name="eye" className="size-8 text-gold" />
          <h2 className="mt-4 text-2xl font-semibold">Our Vision</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-primary-foreground/85">{a.vision}</p>
        </div>
        <div className="rounded-[2rem] border border-border bg-card p-9 shadow-soft">
          <Icon name="sprout" className="size-8 text-organic" />
          <h2 className="mt-4 text-2xl font-semibold text-primary">Our Mission</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">{a.mission}</p>
        </div>
      </section>
      <section className="container-site pb-20 text-center">
        <Link to="/shop" className={`${btn.base} ${btn.primary}`}>See Our Products <Icon name="arrow" className="size-4" /></Link>
      </section>
    </>
  );
}
