import { useEffect, useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { inputCls } from "@/components/site/form";
import { Img } from "@/components/site/ui";
import { formatINR } from "@/lib/cart";
import {
  ENQUIRY_STATUSES,
  HOME_SECTIONS,
  ORDER_STATUSES,
  photos,
  type Category,
  type Enquiry,
  type EnquiryStatus,
  type GalleryItem,
  type Order,
  type OrderStatus,
  type Product,
} from "@/lib/data";
import { uid, useStore } from "@/lib/store";
import { adminBtn, fmtDate, IconBtn, ImageField, Labeled, Modal, Panel, StatusPill, td, TextBox, TextInput, th, Toggle, useConfirm } from "./ui";

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
}

function Empty({ text }: { text: string }) {
  return <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">{text}</p>;
}

/* ---------------- Overview ---------------- */
export function Overview({ go }: { go: (tab: string) => void }) {
  const { db } = useStore();
  const stats: { label: string; value: number; icon: IconName; tab: string }[] = [
    { label: "Total Products", value: db.products.length, icon: "box", tab: "products" },
    { label: "Total Categories", value: db.categories.length, icon: "tag", tab: "categories" },
    { label: "Total Orders", value: db.orders.length, icon: "clipboard", tab: "orders" },
    { label: "Total Enquiries", value: db.enquiries.length, icon: "message", tab: "enquiries" },
  ];
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <button key={s.label} type="button" onClick={() => go(s.tab)} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-leaf">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Icon name={s.icon} className="size-6" /></span>
            <span>
              <span className="block text-3xl font-semibold text-foreground" data-testid={`stat-${s.tab}`}>{s.value}</span>
              <span className="block text-sm text-muted-foreground">{s.label}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Recent Orders" action={<button type="button" className="text-sm font-semibold text-organic hover:underline" onClick={() => go("orders")}>View all</button>}>
          {db.orders.length === 0 ? <Empty text="No demo orders yet. Place one from the store checkout." /> : (
            <ul className="grid gap-3">
              {db.orders.slice(0, 5).map((o) => (
                <li key={o.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-background px-4 py-3">
                  <div className="min-w-0"><p className="truncate text-sm font-semibold">{o.id} · {o.customer.name}</p><p className="text-xs text-muted-foreground">{fmtDate(o.createdAt)}</p></div>
                  <div className="text-right"><p className="text-sm font-semibold text-primary">{formatINR(o.total)}</p><StatusPill status={o.status} /></div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Recent Enquiries" action={<button type="button" className="text-sm font-semibold text-organic hover:underline" onClick={() => go("enquiries")}>View all</button>}>
          {db.enquiries.length === 0 ? <Empty text="No enquiries yet. Submit one from the Contact page." /> : (
            <ul className="grid gap-3">
              {db.enquiries.slice(0, 5).map((e) => (
                <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-background px-4 py-3">
                  <div className="min-w-0"><p className="truncate text-sm font-semibold">{e.name} — {e.subject}</p><p className="text-xs text-muted-foreground">{fmtDate(e.createdAt)}</p></div>
                  <StatusPill status={e.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}

/* ---------------- Products ---------------- */
const blankProduct: Product = { id: "", name: "", price: 0, categoryId: "", short: "", description: "", image: "", images: [], featured: false, available: true };

export function Products() {
  const { db, setDb, toast } = useStore();
  const [ask, confirmNode] = useConfirm();
  const [editing, setEditing] = useState<Product | null>(null);
  const [viewing, setViewing] = useState<Product | null>(null);
  const catName = (id: string) => db.categories.find((c) => c.id === id)?.name ?? "Uncategorised";
  const patch = (id: string, p: Partial<Product>) => setDb((d) => ({ ...d, products: d.products.map((x) => (x.id === id ? { ...x, ...p } : x)) }));

  function save() {
    if (!editing) return;
    if (!editing.name.trim() || !(editing.price > 0)) {
      toast("Enter a product name and a price above zero", "error");
      return;
    }
    if (editing.id) {
      const prev = db.products.find((p) => p.id === editing.id);
      const images = [editing.image, ...(prev ? prev.images.filter((i) => i !== prev.image && i !== editing.image) : [])].filter(Boolean);
      patch(editing.id, { ...editing, images });
      toast("Product updated");
    } else {
      let id = slug(editing.name);
      if (db.products.some((p) => p.id === id)) id = id + "-" + uid();
      setDb((d) => ({ ...d, products: [...d.products, { ...editing, id, images: editing.image ? [editing.image] : [] }] }));
      toast("Product added");
    }
    setEditing(null);
  }

  return (
    <Panel title="Product Management" action={<button type="button" className={adminBtn.primary} onClick={() => setEditing({ ...blankProduct, categoryId: db.categories[0]?.id ?? "" })}><Icon name="plus" className="size-4" /> Add Product</button>}>
      {db.products.length === 0 ? <Empty text="No products yet." /> : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[46rem]">
            <thead><tr className="border-b border-border"><th className={th}>Product</th><th className={th}>Category</th><th className={th}>Price</th><th className={th}>Featured</th><th className={th}>Available</th><th className={`${th} text-right`}>Actions</th></tr></thead>
            <tbody>
              {db.products.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0" data-testid="product-row">
                  <td className={td}><div className="flex items-center gap-3"><Img src={p.image} alt="" className="size-12 shrink-0 rounded-lg bg-secondary/50 object-contain p-1" /><span className="font-semibold">{p.name}</span></div></td>
                  <td className={td}>{catName(p.categoryId)}</td>
                  <td className={`${td} font-semibold text-primary`}>{formatINR(p.price)}</td>
                  <td className={td}><Toggle label={`Featured: ${p.name}`} checked={p.featured} onChange={(v) => { patch(p.id, { featured: v }); toast(v ? "Marked as featured" : "Removed from featured"); }} /></td>
                  <td className={td}><Toggle label={`Available: ${p.name}`} checked={p.available} onChange={(v) => { patch(p.id, { available: v }); toast(v ? "Marked in stock" : "Marked out of stock"); }} /></td>
                  <td className={td}>
                    <div className="flex justify-end gap-2">
                      <IconBtn icon="eye" label={`View ${p.name}`} onClick={() => setViewing(p)} />
                      <IconBtn icon="pencil" label={`Edit ${p.name}`} onClick={() => setEditing(p)} />
                      <IconBtn danger icon="trash" label={`Delete ${p.name}`} onClick={() => ask(`Delete "${p.name}"?`, () => { setDb((d) => ({ ...d, products: d.products.filter((x) => x.id !== p.id) })); toast("Product deleted"); })} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {viewing ? (
        <Modal title="Product Details" onClose={() => setViewing(null)}>
          <Img src={viewing.image} alt={viewing.name} className="mx-auto h-56 w-full rounded-2xl bg-secondary/40 object-contain p-3" />
          <h4 className="mt-4 text-xl font-semibold text-primary">{viewing.name}</h4>
          <p className="mt-1 text-sm text-muted-foreground">{catName(viewing.categoryId)} · {viewing.available ? "In stock" : "Out of stock"} · {viewing.featured ? "Featured" : "Not featured"}</p>
          <p className="mt-3 text-2xl font-semibold">{formatINR(viewing.price)}</p>
          <p className="mt-3 text-sm font-medium">{viewing.short}</p>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{viewing.description}</p>
        </Modal>
      ) : null}
      {editing ? (
        <Modal title={editing.id ? "Edit Product" : "Add Product"} onClose={() => setEditing(null)}>
          <div className="grid gap-4">
            <TextInput label="Product Name" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Price (₹)" type="number" value={editing.price ? String(editing.price) : ""} onChange={(v) => setEditing({ ...editing, price: Math.max(0, Number(v) || 0) })} />
              <Labeled label="Category">
                <select value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })} className={inputCls}>
                  <option value="">Uncategorised</option>
                  {db.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Labeled>
            </div>
            <TextInput label="Short Description" value={editing.short} onChange={(v) => setEditing({ ...editing, short: v })} />
            <TextBox label="Product Description" rows={4} value={editing.description} onChange={(v) => setEditing({ ...editing, description: v })} />
            <ImageField contain label="Product Image" value={editing.image} onChange={(v) => setEditing({ ...editing, image: v })} />
            <div className="flex flex-wrap gap-6">
              <span className="flex items-center gap-3 text-sm font-medium"><Toggle label="Featured product" checked={editing.featured} onChange={(v) => setEditing({ ...editing, featured: v })} /> Featured</span>
              <span className="flex items-center gap-3 text-sm font-medium"><Toggle label="Product available" checked={editing.available} onChange={(v) => setEditing({ ...editing, available: v })} /> Available</span>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className={adminBtn.ghost} onClick={() => setEditing(null)}>Cancel</button>
              <button type="button" className={adminBtn.primary} onClick={save}>Save Product</button>
            </div>
          </div>
        </Modal>
      ) : null}
      {confirmNode}
    </Panel>
  );
}

/* ---------------- Categories ---------------- */
export function Categories() {
  const { db, setDb, toast } = useStore();
  const [ask, confirmNode] = useConfirm();
  const [editing, setEditing] = useState<Category | null>(null);

  function save() {
    if (!editing) return;
    if (!editing.name.trim()) return toast("Enter a category name", "error");
    if (editing.id) {
      setDb((d) => ({ ...d, categories: d.categories.map((c) => (c.id === editing.id ? editing : c)) }));
      toast("Category updated");
    } else {
      let id = slug(editing.name);
      if (db.categories.some((c) => c.id === id)) id = id + "-" + uid();
      setDb((d) => ({ ...d, categories: [...d.categories, { ...editing, id }] }));
      toast("Category created");
    }
    setEditing(null);
  }

  return (
    <Panel title="Category Management" action={<button type="button" className={adminBtn.primary} onClick={() => setEditing({ id: "", name: "", description: "", image: photos.crops })}><Icon name="plus" className="size-4" /> Add Category</button>}>
      {db.categories.length === 0 ? <Empty text="No categories yet." /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {db.categories.map((c) => (
            <div key={c.id} className="overflow-hidden rounded-2xl border border-border bg-background" data-testid="category-card">
              <Img src={c.image} alt={c.name} className="aspect-[16/9] w-full object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><h3 className="font-semibold text-primary">{c.name}</h3><p className="text-xs text-muted-foreground">{db.products.filter((p) => p.categoryId === c.id).length} products</p></div>
                  <div className="flex shrink-0 gap-2">
                    <IconBtn icon="pencil" label={`Edit ${c.name}`} onClick={() => setEditing(c)} />
                    <IconBtn danger icon="trash" label={`Delete ${c.name}`} onClick={() => ask(`Delete category "${c.name}"?`, () => { setDb((d) => ({ ...d, categories: d.categories.filter((x) => x.id !== c.id) })); toast("Category deleted"); })} />
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {editing ? (
        <Modal title={editing.id ? "Edit Category" : "Add Category"} onClose={() => setEditing(null)}>
          <div className="grid gap-4">
            <TextInput label="Category Name" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
            <TextBox label="Description" value={editing.description} onChange={(v) => setEditing({ ...editing, description: v })} />
            <ImageField label="Category Image" value={editing.image} onChange={(v) => setEditing({ ...editing, image: v })} />
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className={adminBtn.ghost} onClick={() => setEditing(null)}>Cancel</button>
              <button type="button" className={adminBtn.primary} onClick={save}>Save Category</button>
            </div>
          </div>
        </Modal>
      ) : null}
      {confirmNode}
    </Panel>
  );
}

/* ---------------- Orders ---------------- */
export function Orders() {
  const { db, setDb, toast } = useStore();
  const [ask, confirmNode] = useConfirm();
  const [viewId, setViewId] = useState<string | null>(null);
  const viewing: Order | undefined = db.orders.find((o) => o.id === viewId);
  const setStatus = (id: string, status: OrderStatus) => {
    setDb((d) => ({ ...d, orders: d.orders.map((o) => (o.id === id ? { ...o, status } : o)) }));
    toast(`Order marked ${status}`);
  };
  const statusSelect = (o: Order) => (
    <select aria-label={`Status for ${o.id}`} value={o.status} onChange={(e) => setStatus(o.id, e.target.value as OrderStatus)} className="rounded-lg border border-input bg-background px-2 py-1.5 text-sm">
      {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
    </select>
  );
  return (
    <Panel title="Order Management">
      {db.orders.length === 0 ? <Empty text="No demo orders yet. Place one from the store checkout." /> : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem]">
            <thead><tr className="border-b border-border"><th className={th}>Order</th><th className={th}>Customer</th><th className={th}>Date</th><th className={th}>Total</th><th className={th}>Status</th><th className={`${th} text-right`}>Actions</th></tr></thead>
            <tbody>
              {db.orders.map((o) => (
                <tr key={o.id} className="border-b border-border last:border-0" data-testid="order-row">
                  <td className={`${td} font-semibold`}>{o.id}</td>
                  <td className={td}>{o.customer.name}<span className="block text-xs text-muted-foreground">{o.customer.phone}</span></td>
                  <td className={td}>{fmtDate(o.createdAt)}</td>
                  <td className={`${td} font-semibold text-primary`}>{formatINR(o.total)}</td>
                  <td className={td}>{statusSelect(o)}</td>
                  <td className={td}><div className="flex justify-end gap-2">
                    <IconBtn icon="eye" label={`View order ${o.id}`} onClick={() => setViewId(o.id)} />
                    <IconBtn danger icon="trash" label={`Delete order ${o.id}`} onClick={() => ask(`Delete order ${o.id}?`, () => { setDb((d) => ({ ...d, orders: d.orders.filter((x) => x.id !== o.id) })); toast("Order deleted"); })} />
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {viewing ? (
        <Modal wide title={`Order ${viewing.id}`} onClose={() => setViewId(null)}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-background p-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-organic">Customer Details</p>
              <p className="mt-2 font-semibold">{viewing.customer.name}</p>
              <p>{viewing.customer.phone}</p>
              <p>{viewing.customer.email}</p>
              <p className="mt-2 text-muted-foreground">{viewing.customer.address}, {viewing.customer.city}, {viewing.customer.state} – {viewing.customer.pin}</p>
            </div>
            <div className="rounded-2xl bg-background p-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-organic">Order</p>
              <p className="mt-2">Placed: {fmtDate(viewing.createdAt)}</p>
              <p className="mt-2 flex items-center gap-2">Status: {statusSelect(viewing)}</p>
              <p className="mt-3 text-lg font-semibold text-primary">Total: {formatINR(viewing.total)}</p>
            </div>
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-organic">Order Items</p>
          <ul className="mt-2 grid gap-2">
            {viewing.items.map((it) => (
              <li key={it.productId} className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border p-2">
                <Img src={it.image} alt="" className="size-12 rounded-lg bg-secondary/50 object-contain p-1" />
                <span className="truncate text-sm font-medium">{it.name} <span className="text-muted-foreground">× {it.qty}</span></span>
                <span className="text-sm font-semibold">{formatINR(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
        </Modal>
      ) : null}
      {confirmNode}
    </Panel>
  );
}

/* ---------------- Enquiries ---------------- */
export function Enquiries() {
  const { db, setDb, toast } = useStore();
  const [ask, confirmNode] = useConfirm();
  const [viewId, setViewId] = useState<string | null>(null);
  const viewing: Enquiry | undefined = db.enquiries.find((e) => e.id === viewId);
  const setStatus = (id: string, status: EnquiryStatus, quiet = false) => {
    setDb((d) => ({ ...d, enquiries: d.enquiries.map((e) => (e.id === id ? { ...e, status } : e)) }));
    if (!quiet) toast(`Enquiry marked ${status}`);
  };
  const statusSelect = (e: Enquiry) => (
    <select aria-label={`Status for enquiry from ${e.name}`} value={e.status} onChange={(ev) => setStatus(e.id, ev.target.value as EnquiryStatus)} className="rounded-lg border border-input bg-background px-2 py-1.5 text-sm">
      {ENQUIRY_STATUSES.map((s) => <option key={s}>{s}</option>)}
    </select>
  );
  return (
    <Panel title="Enquiry Management">
      {db.enquiries.length === 0 ? <Empty text="No enquiries yet. Submit one from the Contact page." /> : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[42rem]">
            <thead><tr className="border-b border-border"><th className={th}>From</th><th className={th}>Subject</th><th className={th}>Date</th><th className={th}>Status</th><th className={`${th} text-right`}>Actions</th></tr></thead>
            <tbody>
              {db.enquiries.map((e) => (
                <tr key={e.id} className="border-b border-border last:border-0" data-testid="enquiry-row">
                  <td className={td}><span className="font-semibold">{e.name}</span><span className="block text-xs text-muted-foreground">{e.phone}</span></td>
                  <td className={td}>{e.subject}</td>
                  <td className={td}>{fmtDate(e.createdAt)}</td>
                  <td className={td}>{statusSelect(e)}</td>
                  <td className={td}><div className="flex justify-end gap-2">
                    <IconBtn icon="eye" label={`Read enquiry from ${e.name}`} onClick={() => { setViewId(e.id); if (e.status === "New") setStatus(e.id, "Read", true); }} />
                    <IconBtn danger icon="trash" label={`Delete enquiry from ${e.name}`} onClick={() => ask(`Delete enquiry from ${e.name}?`, () => { setDb((d) => ({ ...d, enquiries: d.enquiries.filter((x) => x.id !== e.id) })); toast("Enquiry deleted"); })} />
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {viewing ? (
        <Modal title="Enquiry Details" onClose={() => setViewId(null)}>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-xs font-semibold uppercase tracking-widest text-organic">Name</dt><dd className="mt-1 font-semibold">{viewing.name}</dd></div>
            <div><dt className="text-xs font-semibold uppercase tracking-widest text-organic">Phone</dt><dd className="mt-1 font-semibold">{viewing.phone}</dd></div>
            <div><dt className="text-xs font-semibold uppercase tracking-widest text-organic">Email</dt><dd className="mt-1 font-semibold">{viewing.email || "Not provided"}</dd></div>
            <div><dt className="text-xs font-semibold uppercase tracking-widest text-organic">Received</dt><dd className="mt-1 font-semibold">{fmtDate(viewing.createdAt)}</dd></div>
          </dl>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-organic">Subject</p>
          <p className="mt-1 font-semibold">{viewing.subject}</p>
          <p className="mt-4 whitespace-pre-line rounded-2xl bg-background p-4 text-sm leading-relaxed">{viewing.message}</p>
          <p className="mt-4 flex items-center gap-2 text-sm">Status: {statusSelect(viewing)}</p>
        </Modal>
      ) : null}
      {confirmNode}
    </Panel>
  );
}

/* ---------------- Gallery ---------------- */
export function GalleryAdmin() {
  const { db, setDb, toast } = useStore();
  const [ask, confirmNode] = useConfirm();
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  function save() {
    if (!editing) return;
    if (!editing.title.trim() || !editing.image.trim()) return toast("Add a title and an image", "error");
    if (editing.id) {
      setDb((d) => ({ ...d, gallery: d.gallery.map((g) => (g.id === editing.id ? editing : g)) }));
      toast("Image updated");
    } else {
      setDb((d) => ({ ...d, gallery: [{ ...editing, id: uid("g") }, ...d.gallery] }));
      toast("Image added");
    }
    setEditing(null);
  }
  return (
    <Panel title="Gallery Management" action={<button type="button" className={adminBtn.primary} onClick={() => setEditing({ id: "", title: "", category: "Agricultural Fields", image: "" })}><Icon name="plus" className="size-4" /> Add Image</button>}>
      {db.gallery.length === 0 ? <Empty text="No gallery images yet." /> : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {db.gallery.map((g) => (
            <div key={g.id} className="overflow-hidden rounded-2xl border border-border bg-background" data-testid="gallery-card">
              <Img src={g.image} alt={g.title} className={`aspect-square w-full ${g.category === "Products" ? "object-contain p-3" : "object-cover"}`} />
              <div className="p-3">
                <p className="truncate text-sm font-semibold">{g.title}</p>
                <p className="truncate text-xs text-muted-foreground">{g.category}</p>
                <div className="mt-2 flex gap-2">
                  <IconBtn icon="pencil" label={`Edit ${g.title}`} onClick={() => setEditing(g)} />
                  <IconBtn danger icon="trash" label={`Delete ${g.title}`} onClick={() => ask(`Delete "${g.title}" from the gallery?`, () => { setDb((d) => ({ ...d, gallery: d.gallery.filter((x) => x.id !== g.id) })); toast("Image deleted"); })} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {editing ? (
        <Modal title={editing.id ? "Edit Image" : "Add Image"} onClose={() => setEditing(null)}>
          <div className="grid gap-4">
            <TextInput label="Title" value={editing.title} onChange={(v) => setEditing({ ...editing, title: v })} />
            <TextInput label="Category" value={editing.category} placeholder="e.g. Products, Organic Farming" onChange={(v) => setEditing({ ...editing, category: v })} />
            <ImageField label="Image" value={editing.image} onChange={(v) => setEditing({ ...editing, image: v })} />
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className={adminBtn.ghost} onClick={() => setEditing(null)}>Cancel</button>
              <button type="button" className={adminBtn.primary} onClick={save}>Save Image</button>
            </div>
          </div>
        </Modal>
      ) : null}
      {confirmNode}
    </Panel>
  );
}

/* ---------------- Homepage ---------------- */
export function HomepageAdmin() {
  const { db, setDb, toast, ready } = useStore();
  const [draft, setDraft] = useState(db.home);
  useEffect(() => { if (ready) setDraft(db.home); }, [ready, db.home]);
  const save = () => { setDb((d) => ({ ...d, home: draft })); toast("Homepage updated"); };
  return (
    <div className="grid gap-6">
      <Panel title="Hero Banner" action={<button type="button" className={adminBtn.primary} onClick={save}>Save Homepage</button>}>
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Announcement Line 1" value={draft.announcement1} onChange={(v) => setDraft({ ...draft, announcement1: v })} />
            <TextInput label="Announcement Line 2" value={draft.announcement2} onChange={(v) => setDraft({ ...draft, announcement2: v })} />
          </div>
          <TextInput label="Hero Heading" value={draft.heroHeading} onChange={(v) => setDraft({ ...draft, heroHeading: v })} />
          <TextBox label="Hero Description" value={draft.heroDescription} onChange={(v) => setDraft({ ...draft, heroDescription: v })} />
          <ImageField label="Hero Banner Image" value={draft.heroImage} onChange={(v) => setDraft({ ...draft, heroImage: v })} />
        </div>
      </Panel>
      <Panel title="Promotional Banner & Contact CTA">
        <div className="grid gap-4">
          <TextInput label="Promotional Banner Heading" value={draft.promoHeading} onChange={(v) => setDraft({ ...draft, promoHeading: v })} />
          <ImageField label="Promotional Banner Image" value={draft.promoImage} onChange={(v) => setDraft({ ...draft, promoImage: v })} />
          <TextInput label="Contact CTA Heading" value={draft.ctaHeading} onChange={(v) => setDraft({ ...draft, ctaHeading: v })} />
          <TextBox label="Contact CTA Text" rows={2} value={draft.ctaText} onChange={(v) => setDraft({ ...draft, ctaText: v })} />
          <button type="button" className={`${adminBtn.primary} w-fit`} onClick={save}>Save Homepage</button>
        </div>
      </Panel>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Homepage Sections">
          <ul className="grid gap-3">
            {HOME_SECTIONS.map(([key, label]) => (
              <li key={key} className="flex items-center justify-between gap-4 rounded-xl bg-background px-4 py-3 text-sm font-medium">
                {label}
                <Toggle label={`Show ${label}`} checked={db.home.sections[key]} onChange={(v) => {
                  setDb((d) => ({ ...d, home: { ...d.home, sections: { ...d.home.sections, [key]: v } } }));
                  toast(v ? `${label} shown` : `${label} hidden`);
                }} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Featured Products">
          <ul className="grid gap-3">
            {db.products.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 rounded-xl bg-background px-4 py-3 text-sm font-medium">
                <span className="flex min-w-0 items-center gap-3"><Img src={p.image} alt="" className="size-9 shrink-0 object-contain" /><span className="truncate">{p.name}</span></span>
                <Toggle label={`Feature ${p.name} on homepage`} checked={p.featured} onChange={(v) => {
                  setDb((d) => ({ ...d, products: d.products.map((x) => (x.id === p.id ? { ...x, featured: v } : x)) }));
                  toast(v ? "Added to featured" : "Removed from featured");
                }} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */
export function AboutAdmin() {
  const { db, setDb, toast, ready } = useStore();
  const [draft, setDraft] = useState(db.about);
  useEffect(() => { if (ready) setDraft(db.about); }, [ready, db.about]);
  const save = () => { setDb((d) => ({ ...d, about: draft })); toast("About Us updated"); };
  return (
    <Panel title="About Us Management" action={<button type="button" className={adminBtn.primary} onClick={save}>Save About Us</button>}>
      <div className="grid gap-4">
        <TextBox label="Company Introduction" rows={4} value={draft.intro} onChange={(v) => setDraft({ ...draft, intro: v })} />
        <div className="grid gap-4 lg:grid-cols-2">
          <TextBox label="Vision" value={draft.vision} onChange={(v) => setDraft({ ...draft, vision: v })} />
          <TextBox label="Mission" value={draft.mission} onChange={(v) => setDraft({ ...draft, mission: v })} />
        </div>
        <TextBox label="Business Activities" value={draft.activities} onChange={(v) => setDraft({ ...draft, activities: v })} />
        <TextBox label="Manufacturing Focus" value={draft.manufacturing} onChange={(v) => setDraft({ ...draft, manufacturing: v })} />
        <TextBox label="Product Portfolio" value={draft.portfolio} onChange={(v) => setDraft({ ...draft, portfolio: v })} />
        <TextInput label="Business Owner" value={draft.owner} onChange={(v) => setDraft({ ...draft, owner: v })} />
        <ImageField label="About Page Image" value={draft.image} onChange={(v) => setDraft({ ...draft, image: v })} />
      </div>
    </Panel>
  );
}

/* ---------------- Settings ---------------- */
export function SettingsAdmin() {
  const { db, setDb, toast, ready, resetDemo } = useStore();
  const [ask, confirmNode] = useConfirm();
  const [draft, setDraft] = useState(db.settings);
  useEffect(() => { if (ready) setDraft(db.settings); }, [ready, db.settings]);
  const save = () => { setDb((d) => ({ ...d, settings: draft })); toast("Contact & settings updated"); };
  return (
    <div className="grid gap-6">
      <Panel title="Contact Details" action={<button type="button" className={adminBtn.primary} onClick={save}>Save Settings</button>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Business Name" value={draft.businessName} onChange={(v) => setDraft({ ...draft, businessName: v })} />
          <TextInput label="Contact Person" value={draft.contactPerson} onChange={(v) => setDraft({ ...draft, contactPerson: v })} />
          <TextInput label="Phone Number" value={draft.phone} onChange={(v) => setDraft({ ...draft, phone: v })} />
          <TextInput label="Email" type="email" placeholder="Not provided" value={draft.email} onChange={(v) => setDraft({ ...draft, email: v })} />
          <div className="sm:col-span-2"><TextBox label="Address" rows={2} value={draft.address} onChange={(v) => setDraft({ ...draft, address: v })} /></div>
        </div>
      </Panel>
      <Panel title="Social Media & Footer">
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <TextInput label="Instagram Link" placeholder="https://instagram.com/…" value={draft.instagram} onChange={(v) => setDraft({ ...draft, instagram: v })} />
            <TextInput label="Facebook Link" placeholder="Leave empty to hide" value={draft.facebook} onChange={(v) => setDraft({ ...draft, facebook: v })} />
            <TextInput label="YouTube Link" placeholder="Leave empty to hide" value={draft.youtube} onChange={(v) => setDraft({ ...draft, youtube: v })} />
          </div>
          <p className="text-xs text-muted-foreground">WhatsApp and Call buttons use the phone number above.</p>
          <TextBox label="Footer Content" value={draft.footerText} onChange={(v) => setDraft({ ...draft, footerText: v })} />
          <button type="button" className={`${adminBtn.primary} w-fit`} onClick={save}>Save Settings</button>
        </div>
      </Panel>
      <Panel title="Demo Data">
        <p className="text-sm text-muted-foreground">Everything in this admin panel is saved in this browser only. Resetting restores the original demo content and removes demo orders and enquiries.</p>
        <button type="button" className={`${adminBtn.danger} mt-4`} onClick={() => ask("Reset all demo data to the original content?", () => { resetDemo(); toast("Demo data reset"); })}>Reset Demo Data</button>
      </Panel>
      {confirmNode}
    </div>
  );
}
