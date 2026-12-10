import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Icon, WhatsAppIcon, type IconName } from "@/components/icons";
import { Field, TextArea, validEmail, validPhone } from "@/components/site/form";
import { btn, PageHero } from "@/components/site/ui";
import { digits, photos } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { uid, useStore } from "@/lib/store";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact Us", "Contact TS Agri World Organic Pvt Ltd — call or WhatsApp +91 91305 00825, or send an enquiry."),
  component: Contact,
});

const empty = { name: "", phone: "", email: "", subject: "", message: "" };

function Contact() {
  const { db, setDb, toast } = useStore();
  const s = db.settings;
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof empty, string>>>({});
  const [sent, setSent] = useState(false);
  const tel = "tel:+" + digits(s.phone);

  function submit(e: FormEvent) {
    e.preventDefault();
    const er: Partial<Record<keyof typeof empty, string>> = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!validPhone(form.phone)) er.phone = "Enter a valid phone number";
    if (form.email.trim() && !validEmail(form.email)) er.email = "Enter a valid email";
    if (!form.subject.trim()) er.subject = "Please add a subject";
    if (!form.message.trim()) er.message = "Please write a message";
    setErrors(er);
    if (Object.keys(er).length > 0) return;
    setDb((d) => ({ ...d, enquiries: [{ id: uid("ENQ-").toUpperCase(), createdAt: new Date().toISOString(), ...form, status: "New" }, ...d.enquiries] }));
    setForm(empty);
    setSent(true);
    toast("Enquiry sent (demo)");
  }

  const bind = (k: keyof typeof empty) => ({
    value: form[k],
    error: errors[k],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  const cards: { icon: IconName; label: string; value: string; href?: string }[] = [
    { icon: "factory", label: "Business Name", value: s.businessName },
    { icon: "user", label: "Contact Person", value: s.contactPerson },
    { icon: "phone", label: "Phone", value: s.phone, href: tel },
    { icon: "mail", label: "Email", value: s.email || "Not provided", ...(s.email ? { href: `mailto:${s.email}` } : {}) },
    { icon: "pin", label: "Address", value: s.address || "Not provided" },
  ];

  return (
    <>
      <PageHero title="Contact Us" text="Speak to our team about products, dealership or bulk requirements." image={photos.orchard} />
      <section className="container-site grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-semibold text-primary">Contact Information</h2>
          <div className="mt-6 grid gap-3">
            {cards.map((c) => (
              <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon name={c.icon} /></span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-organic">{c.label}</p>
                  {c.href ? <a href={c.href} className="block truncate font-semibold text-foreground hover:text-primary">{c.value}</a> : <p className="font-semibold text-foreground">{c.value}</p>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={tel} className={`${btn.base} ${btn.primary}`}><Icon name="phone" className="size-4" /> Call Now</a>
            <a href={`https://wa.me/${digits(s.phone)}`} target="_blank" rel="noreferrer" className={`${btn.base} ${btn.outline}`}><WhatsAppIcon className="size-4" /> WhatsApp</a>
          </div>
        </div>
        <div className="rounded-[2rem] border border-border bg-card p-6 shadow-lift sm:p-9">
          <h2 className="text-2xl font-semibold text-primary">Send an Enquiry</h2>
          <p className="mt-1 text-sm text-muted-foreground">This is a demo form — your message is saved in this browser only.</p>
          {sent ? (
            <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl bg-accent p-4 text-accent-foreground">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Icon name="check" className="size-4" /></span>
              <div>
                <p className="font-semibold">Thank you! Your enquiry has been received.</p>
                <p className="text-sm">For a quick response, please call {s.phone}.</p>
              </div>
            </div>
          ) : null}
          <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" placeholder="Your full name" {...bind("name")} />
              <Field label="Phone" type="tel" placeholder="10-digit mobile number" {...bind("phone")} />
            </div>
            <Field label="Email" type="email" placeholder="you@example.com (optional)" {...bind("email")} />
            <Field label="Subject" placeholder="What is this about?" {...bind("subject")} />
            <TextArea label="Message" placeholder="How can we help?" {...bind("message")} />
            <button type="submit" className={`${btn.base} ${btn.primary} w-full py-3.5 sm:w-fit sm:px-10`}>Submit Enquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}
