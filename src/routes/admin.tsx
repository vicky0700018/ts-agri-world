import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BrandMark, Icon, type IconName } from "@/components/icons";
import { AboutAdmin, Categories, Enquiries, GalleryAdmin, HomepageAdmin, Orders, Overview, Products, SettingsAdmin } from "@/components/admin/sections";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: "overview", label: "Dashboard", icon: "grid" },
  { id: "products", label: "Products", icon: "box" },
  { id: "categories", label: "Categories", icon: "tag" },
  { id: "orders", label: "Orders", icon: "clipboard" },
  { id: "enquiries", label: "Enquiries", icon: "message" },
  { id: "gallery", label: "Gallery", icon: "image" },
  { id: "homepage", label: "Homepage", icon: "home" },
  { id: "about", label: "About Us", icon: "info" },
  { id: "settings", label: "Contact & Settings", icon: "settings" },
];

export const Route = createFileRoute("/admin")({
  validateSearch: (s: Record<string, unknown>): { tab?: string } => {
    const t = s["tab"];
    return typeof t === "string" && t ? { tab: t } : {};
  },
  head: () => ({ meta: [...pageMeta("Admin Dashboard", "Demo admin dashboard for the TS Agri World Organic store.").meta, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

function Admin() {
  const { ready, isAdmin, logout, toast } = useStore();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const tab = TABS.find((t) => t.id === search.tab) ?? TABS[0];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ready && !isAdmin) void navigate({ to: "/admin-login", replace: true });
  }, [ready, isAdmin, navigate]);

  const go = (id: string) => {
    setOpen(false);
    void navigate({ to: "/admin", search: id === "overview" ? {} : { tab: id } });
  };

  if (!ready || !isAdmin || !tab) {
    return <div className="grid min-h-screen place-items-center text-muted-foreground">Checking admin access…</div>;
  }

  return (
    <div className="min-h-screen bg-background lg:pl-64">
      {open ? <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 bg-forest-dark/50 lg:hidden" onClick={() => setOpen(false)} /> : null}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-3 border-b border-sidebar-border px-5 py-5">
          <BrandMark className="size-10" />
          <div className="leading-tight"><p className="font-display font-bold">TS Agri World</p><p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-leaf">Admin Panel</p></div>
        </div>
        <nav className="flex-1 overflow-y-auto p-3" aria-label="Admin">
          {TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => go(t.id)} aria-current={t.id === tab.id ? "page" : undefined} className={`mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${t.id === tab.id ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent"}`}>
              <Icon name={t.icon} className="size-4.5" /> {t.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <Link to="/" className="mb-1 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent"><Icon name="arrow" className="size-4.5" /> View Website</Link>
          <button type="button" onClick={() => { logout(); toast("Logged out"); void navigate({ to: "/admin-login" }); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent">
            <Icon name="logout" className="size-4.5" /> Logout
          </button>
        </div>
      </aside>
      <header className="sticky top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-xl border border-border lg:hidden"><Icon name="menu" /></button>
        <div className="min-w-0 lg:col-span-2">
          <h1 className="truncate text-xl font-semibold text-primary">{tab.label}</h1>
          <p className="truncate text-xs text-muted-foreground">Demo admin — changes are saved in this browser only</p>
        </div>
        <span className="hidden rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-primary sm:inline-block lg:hidden">Admin</span>
      </header>
      <main key={tab.id} className="animate-fade-up p-4 sm:p-6">
        {tab.id === "overview" ? <Overview go={go} /> : null}
        {tab.id === "products" ? <Products /> : null}
        {tab.id === "categories" ? <Categories /> : null}
        {tab.id === "orders" ? <Orders /> : null}
        {tab.id === "enquiries" ? <Enquiries /> : null}
        {tab.id === "gallery" ? <GalleryAdmin /> : null}
        {tab.id === "homepage" ? <HomepageAdmin /> : null}
        {tab.id === "about" ? <AboutAdmin /> : null}
        {tab.id === "settings" ? <SettingsAdmin /> : null}
      </main>
    </div>
  );
}
