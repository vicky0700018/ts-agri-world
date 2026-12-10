import { useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { inputCls } from "@/components/site/form";
import { Img } from "@/components/site/ui";
import { fileToDataUrl, useStore } from "@/lib/store";

export const adminBtn = {
  primary: "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-forest-dark disabled:opacity-50",
  ghost: "inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary",
  danger: "inline-flex items-center justify-center gap-2 rounded-xl bg-destructive px-4 py-2.5 text-sm font-semibold text-destructive-foreground transition-opacity hover:opacity-90",
};

export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card shadow-soft">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 className="text-lg font-semibold text-primary">{title}</h2>
        {action}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-forest-dark/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`animate-fade-up flex max-h-[92vh] w-full flex-col rounded-t-3xl bg-card shadow-lift sm:rounded-3xl ${wide ? "sm:max-w-3xl" : "sm:max-w-xl"}`}>
        <header className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <h3 className="text-lg font-semibold text-primary">{title}</h3>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-9 place-items-center rounded-full hover:bg-secondary"><Icon name="close" /></button>
        </header>
        <div className="overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

/** Returns [ask, dialog]; ask(message, run) shows a confirmation before running a delete. */
export function useConfirm(): [(message: string, run: () => void) => void, ReactNode] {
  const [pending, setPending] = useState<{ message: string; run: () => void } | null>(null);
  const node = pending ? (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-forest-dark/60 p-4 backdrop-blur-sm" role="alertdialog" aria-modal="true" aria-label="Confirm delete">
      <div className="animate-fade-up w-full max-w-sm rounded-3xl bg-card p-6 text-center shadow-lift">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-destructive/10 text-destructive"><Icon name="trash" /></span>
        <p className="mt-4 font-semibold text-foreground">{pending.message}</p>
        <p className="mt-1 text-sm text-muted-foreground">This cannot be undone.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" className={adminBtn.ghost} onClick={() => setPending(null)}>Cancel</button>
          <button type="button" className={adminBtn.danger} onClick={() => { pending.run(); setPending(null); }}>Delete</button>
        </div>
      </div>
    </div>
  ) : null;
  return [(message, run) => setPending({ message, run }), node];
}

export function IconBtn({ icon, label, onClick, danger = false }: { icon: IconName; label: string; onClick: () => void; danger?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={`grid size-9 place-items-center rounded-lg border border-border transition-colors ${danger ? "text-destructive hover:bg-destructive hover:text-destructive-foreground" : "text-primary hover:bg-primary hover:text-primary-foreground"}`}>
      <Icon name={icon} className="size-4" />
    </button>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-organic" : "bg-input"}`}>
      <span className={`absolute top-0.5 size-5 rounded-full bg-card shadow transition-all ${checked ? "left-[1.375rem]" : "left-0.5"}`} />
    </button>
  );
}

export function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

export function TextInput({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <Labeled label={label}>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputCls} />
    </Labeled>
  );
}

export function TextBox({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <Labeled label={label}>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} />
    </Labeled>
  );
}

export function ImageField({ label, value, onChange, contain = false }: { label: string; value: string; onChange: (v: string) => void; contain?: boolean }) {
  const { toast } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3">
        <Img src={value} alt="" className={`size-20 rounded-xl border border-border bg-secondary/40 ${contain ? "object-contain p-1" : "object-cover"}`} />
        <div className="grid gap-2">
          <input aria-label={`${label} URL`} value={value.startsWith("data:") ? "" : value} placeholder={value.startsWith("data:") ? "Uploaded image in use" : "Paste an image link"} onChange={(e) => onChange(e.target.value)} className={inputCls} />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            aria-label={`Upload ${label}`}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              fileToDataUrl(file).then(onChange, () => toast("That file could not be read as an image", "error"));
            }}
          />
          <button type="button" onClick={() => fileRef.current?.click()} className={`${adminBtn.ghost} w-fit px-3 py-2 text-xs`}>
            <Icon name="upload" className="size-4" /> Upload Image
          </button>
        </div>
      </div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "New" || status === "Pending" ? "bg-gold/25 text-gold-foreground"
    : status === "Cancelled" ? "bg-destructive/10 text-destructive"
    : "bg-accent text-accent-foreground";
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{status}</span>;
}

export const th = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground";
export const td = "px-4 py-3 align-middle text-sm";

export function fmtDate(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
