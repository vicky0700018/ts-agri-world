import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addToCart, removeFromCart, setCartQty, type CartLine } from "@/lib/cart";
import { DEMO_ADMIN, defaultDb, type Db } from "@/lib/data";

const DB_KEY = "tsagri_db_v1";
const CART_KEY = "tsagri_cart_v1";
const ADMIN_KEY = "tsagri_admin_v1";

export type Toast = { id: number; message: string; kind: "success" | "error" };

type StoreValue = {
  /** False until browser storage has been read; pages show starter content until then. */
  ready: boolean;
  db: Db;
  setDb: (fn: (db: Db) => Db) => void;
  resetDemo: () => void;
  cart: CartLine[];
  addItem: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  toasts: Toast[];
  toast: (message: string, kind?: Toast["kind"]) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

function read<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [db, setDbState] = useState<Db>(defaultDb);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const toast = useCallback((message: string, kind: Toast["kind"] = "success") => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((t) => [...t, { id, message, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  useEffect(() => {
    const saved = read<Partial<Db>>(DB_KEY);
    if (saved) {
      setDbState({
        ...defaultDb,
        ...saved,
        home: { ...defaultDb.home, ...saved.home, sections: { ...defaultDb.home.sections, ...saved.home?.sections } },
        about: { ...defaultDb.about, ...saved.about },
        settings: { ...defaultDb.settings, ...saved.settings },
      });
    }
    setCart(read<CartLine[]>(CART_KEY) ?? []);
    setIsAdmin(read<boolean>(ADMIN_KEY) === true);
    setReady(true);
    // Lets automated checks know saved browser data has been loaded.
    document.documentElement.dataset["storeReady"] = "true";
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch {
      toast("Browser storage is full — try smaller images.", "error");
    }
  }, [db, ready, toast]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart, ready]);

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      db,
      setDb: (fn) => setDbState((d) => fn(d)),
      resetDemo: () => setDbState(defaultDb),
      cart,
      addItem: (id, qty = 1) => setCart((c) => addToCart(c, id, qty)),
      setQty: (id, qty) => setCart((c) => setCartQty(c, id, qty)),
      removeItem: (id) => setCart((c) => removeFromCart(c, id)),
      clearCart: () => setCart([]),
      isAdmin,
      login: (email, password) => {
        const ok = email.trim().toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password;
        if (ok) {
          setIsAdmin(true);
          try {
            window.localStorage.setItem(ADMIN_KEY, "true");
          } catch {
            /* ignore */
          }
        }
        return ok;
      },
      logout: () => {
        setIsAdmin(false);
        try {
          window.localStorage.removeItem(ADMIN_KEY);
        } catch {
          /* ignore */
        }
      },
      toasts,
      toast,
    }),
    [ready, db, cart, isAdmin, toasts, toast],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function uid(prefix = ""): string {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/** Reads an image file, shrinks it and returns a data URL small enough for browser storage. */
export function fileToDataUrl(file: File, max = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Not an image"));
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
