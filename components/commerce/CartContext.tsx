'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Line = {
  key: string;
  slug: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  image: string;
};

type CartApi = {
  lines: Line[];
  add: (l: Omit<Line, 'key' | 'qty'>, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  ready: boolean;
};

const CartCtx = createContext<CartApi | null>(null);
const KEY = 'amara-cart-v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const api = useMemo<CartApi>(() => {
    const add: CartApi['add'] = (l, qty = 1) => {
      const key = `${l.slug}-${l.variant}`;
      setLines((prev) => {
        const found = prev.find((x) => x.key === key);
        if (found) return prev.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x));
        return [...prev, { ...l, key, qty }];
      });
    };
    return {
      lines,
      add,
      setQty: (key, qty) =>
        setLines((prev) =>
          qty <= 0 ? prev.filter((x) => x.key !== key) : prev.map((x) => (x.key === key ? { ...x, qty } : x))
        ),
      remove: (key) => setLines((prev) => prev.filter((x) => x.key !== key)),
      clear: () => setLines([]),
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.price, 0),
      ready,
    };
  }, [lines, ready]);

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error('useCart outside CartProvider');
  return c;
}
