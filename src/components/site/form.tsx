import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-organic focus:ring-3 focus:ring-ring/20";

export function Field({ label, error, ...rest }: { label: string; error?: string | undefined } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <input className={inputCls} aria-invalid={error ? true : undefined} {...rest} />
      {error ? <span className="mt-1 block text-xs font-medium text-destructive">{error}</span> : null}
    </label>
  );
}

export function TextArea({ label, error, ...rest }: { label: string; error?: string | undefined } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <textarea className={inputCls} rows={4} aria-invalid={error ? true : undefined} {...rest} />
      {error ? <span className="mt-1 block text-xs font-medium text-destructive">{error}</span> : null}
    </label>
  );
}

export function validEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}
export function validPhone(v: string) {
  const d = v.replace(/\D/g, "");
  return d.length >= 10 && d.length <= 12;
}
