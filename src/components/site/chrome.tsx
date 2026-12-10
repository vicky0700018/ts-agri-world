import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { BrandMark, Icon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { cartCount } from "@/lib/cart";
import { digits } from "@/lib/data";
import { useStore } from "@/lib/store";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Shop Products", to: "/shop" },
  { label: "Our Solutions", to: "/solutions" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact Us", to: "/contact" },
] as const;

function isActive(path: string, to: string) {
  if (to === "/") return path === "/";
  if (to === "/shop") return path.startsWith("/shop") || path.startsWith("/product");
  return path.startsWith(to);
}

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="TS Agri World Organic home">
      <BrandMark className="size-11 shrink-0" />
      <span className="leading-tight">
        <span className={`block font-display text-lg font-bold tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>TS Agri World</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? "text-leaf" : "text-organic"}`}>Organic Pvt Ltd</span>
      </span>
    </Link>
  );
}

function Header() {
  const { db, cart, isAdmin } = useStore();
  const path = useLocation({ select: (l) => l.pathname });
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const count = cartCount(cart);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [path]);

  function submitSearch(e: FormEvent) {
    e.preventDefault();
    const q = term.trim();
    setSearchOpen(false);
    setTerm("");
    void navigate({ to: "/shop", search: q ? { q } : {} });
  }

  const iconBtn = "relative grid size-10 place-items-center rounded-full text-primary transition-colors hover:bg-secondary";

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-forest-dark text-primary-foreground">
        <div className="container-site flex items-center justify-center gap-3 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <Icon name="leaf" className="size-3.5 shrink-0 text-leaf" />
          <span>{db.home.announcement1}</span>
          <span className="hidden text-gold sm:inline">•</span>
          <span className="hidden sm:inline">{db.home.announcement2}</span>
        </div>
      </div>
      <div className="border-b border-border bg-card/95 backdrop-blur-md">
        <div className="container-site flex h-18 items-center justify-between gap-4 py-3">
          <Brand />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => {
              const active = isActive(path, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${active ? "bg-secondary text-primary" : "text-foreground/75 hover:text-primary"}`}
                >
                  {item.label}
                  {active ? <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold" /> : null}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Search products" onClick={() => setSearchOpen((v) => !v)} className={iconBtn}>
              <Icon name="search" />
            </button>
            <Link to={isAdmin ? "/admin" : "/admin-login"} aria-label="Account" className={iconBtn}>
              <Icon name="user" />
            </Link>
            <Link to="/cart" aria-label={`Shopping cart, ${count} items`} className={iconBtn}>
              <Icon name="cart" />
              <span data-testid="cart-count" className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold leading-5 text-gold-foreground">
                {count}
              </span>
            </Link>
            <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)} className={`${iconBtn} lg:hidden`}>
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {searchOpen ? (
          <form onSubmit={submitSearch} className="container-site animate-fade-up pb-4">
            <div className="flex items-center gap-2 rounded-full border border-input bg-background px-4 py-1.5">
              <Icon name="search" className="size-4 text-muted-foreground" />
              <input autoFocus value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search products…" aria-label="Search products" className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-hidden" />
              <button type="submit" className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Search</button>
            </div>
          </form>
        ) : null}
        {menuOpen ? (
          <nav className="container-site animate-fade-up pb-4 lg:hidden" aria-label="Mobile">
            <div className="grid gap-1 rounded-2xl border border-border bg-background p-2">
              {NAV.map((item) => {
                const active = isActive(path, item.to);
                return (
                  <Link key={item.to} to={item.to} className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"}`}>
                    {item.label}
                    <Icon name="chevron" className="size-4" />
                  </Link>
                );
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

function Footer() {
  const { db } = useStore();
  const s = db.settings;
  const tel = "tel:+" + digits(s.phone);
  const wa = "https://wa.me/" + digits(s.phone);
  const linkCls = "text-sm text-primary-foreground/70 transition-colors hover:text-gold";
  const socials = [
    { label: "Instagram", href: s.instagram },
    { label: "WhatsApp", href: digits(s.phone) ? wa : "" },
    { label: "Facebook", href: s.facebook },
    { label: "YouTube", href: s.youtube },
  ].filter((x) => x.href.trim() !== "");
  return (
    <footer className="bg-forest-dark text-primary-foreground">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <Brand light />
          <p className="mt-5 text-base font-semibold">{s.businessName}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-primary-foreground/70">{s.footerText}</p>
          {socials.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((x) => (
                <a key={x.label} href={x.href} target="_blank" rel="noreferrer" className="rounded-full border border-primary-foreground/20 px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-gold hover:text-gold">
                  {x.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-leaf">Quick Links</h3>
          <ul className="mt-4 grid gap-2.5">
            {NAV.map((item) => (
              <li key={item.to}><Link to={item.to} className={linkCls}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-leaf">Customer Support</h3>
          <ul className="mt-4 grid gap-2.5">
            <li><Link to="/contact" className={linkCls}>Contact Us</Link></li>
            <li><Link to="/cart" className={linkCls}>Shopping Cart</Link></li>
            <li><Link to="/order-info" className={linkCls}>Order Information</Link></li>
          </ul>
          <h3 className="mt-7 text-sm font-semibold uppercase tracking-widest text-leaf">Admin Access</h3>
          <Link to="/admin-login" className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-gold-foreground">
            <Icon name="user" className="size-4" /> Admin Login
          </Link>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-leaf">Contact</h3>
          <ul className="mt-4 grid gap-3 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-3"><Icon name="user" className="size-4 text-gold" />{s.contactPerson}</li>
            <li><a href={tel} className="flex items-center gap-3 hover:text-gold"><Icon name="phone" className="size-4 text-gold" />{s.phone}</a></li>
            {s.email ? <li><a href={`mailto:${s.email}`} className="flex items-center gap-3 hover:text-gold"><Icon name="mail" className="size-4 text-gold" />{s.email}</a></li> : null}
            {s.address ? <li className="flex items-start gap-3"><Icon name="pin" className="mt-0.5 size-4 shrink-0 text-gold" />{s.address}</li> : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-primary-foreground/60 sm:flex-row sm:text-left">
          <p>© {s.businessName}. Demo store — no real orders or payments are processed.</p>
          <p className="font-medium text-primary-foreground/85">Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  const { db } = useStore();
  const phone = digits(db.settings.phone);
  const base = "grid size-12 place-items-center rounded-full text-primary-foreground shadow-lift transition-transform duration-300 hover:-translate-y-1 hover:scale-110 sm:size-14";
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {db.settings.instagram.trim() ? (
        <a href={db.settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={`${base} bg-instagram`}>
          <InstagramIcon />
        </a>
      ) : null}
      <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={`${base} bg-whatsapp`}>
        <WhatsAppIcon />
      </a>
      <a href={`tel:+${phone}`} aria-label="Call" className={`${base} bg-primary`}>
        <Icon name="phone" className="size-6" />
      </a>
    </div>
  );
}

/** Public-site header, footer and floating buttons; admin pages render bare. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const path = useLocation({ select: (l) => l.pathname });
  if (path.startsWith("/admin")) return <>{children}</>;
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main key={path} className="flex-1 animate-fade-up">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
