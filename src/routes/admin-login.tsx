import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Icon } from "@/components/icons";
import { Brand } from "@/components/site/chrome";
import { inputCls } from "@/components/site/form";
import { btn, DemoNote } from "@/components/site/ui";
import { DEMO_ADMIN, photos } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/admin-login")({
  head: () => ({ meta: [...pageMeta("Admin Login", "Demo admin login for the TS Agri World Organic store.").meta, { name: "robots", content: "noindex" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const { isAdmin, ready, login, toast } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && isAdmin) void navigate({ to: "/admin", replace: true });
  }, [ready, isAdmin, navigate]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (login(email, password)) {
      toast("Welcome back, Admin");
      void navigate({ to: "/admin" });
    } else {
      setError("Incorrect email or password. Use the demo credentials below.");
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative isolate hidden overflow-hidden bg-forest-dark lg:block">
        <img src={photos.soil} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-dark via-forest-dark/60 to-transparent" />
        <div className="flex h-full flex-col justify-between p-12">
          <Brand light />
          <div>
            <h2 className="max-w-md text-4xl font-semibold leading-tight text-primary-foreground">Manage your store from one place</h2>
            <p className="mt-4 max-w-md text-primary-foreground/75">Products, categories, orders, enquiries, gallery and website content.</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden"><Brand /></div>
          <h1 className="mt-8 text-3xl font-semibold text-primary lg:mt-0">Admin Login</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to the demo admin dashboard.</p>
          <form onSubmit={submit} className="mt-8 grid gap-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Email / Username</span>
              <input type="text" autoComplete="username" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Password</span>
              <span className="relative block">
                <input type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} className={`${inputCls} pr-12`} />
                <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((v) => !v)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-primary">
                  <Icon name={show ? "eyeOff" : "eye"} />
                </button>
              </span>
            </label>
            {error ? <p role="alert" className="text-sm font-medium text-destructive">{error}</p> : null}
            <button type="submit" className={`${btn.base} ${btn.primary} w-full rounded-xl py-3.5`}>Login</button>
          </form>
          <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-widest text-organic">Demo Credentials</p>
            <p className="mt-3 text-sm">Email: <span className="font-semibold">{DEMO_ADMIN.email}</span></p>
            <p className="mt-1 text-sm">Password: <span className="font-semibold">{DEMO_ADMIN.password}</span></p>
            <button type="button" onClick={() => { setEmail(DEMO_ADMIN.email); setPassword(DEMO_ADMIN.password); setError(""); }} className={`${btn.base} ${btn.gold} mt-4 w-full rounded-xl py-2.5`}>
              Auto-Fill Demo Credentials
            </button>
          </div>
          <div className="mt-4"><DemoNote>Demo login only — these credentials are checked in the browser and are not secure production authentication.</DemoNote></div>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-organic hover:underline">← Back to website</Link>
        </div>
      </div>
    </div>
  );
}
