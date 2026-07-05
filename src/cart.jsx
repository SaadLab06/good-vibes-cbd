import React, { createContext, useContext, useState, useEffect } from 'react';

// Quote/cart state, shared across every route and persisted to localStorage.
// A "line" is { slug, name, unit (€/kg), qty (kg) }.
const CartCtx = createContext(null);

const load = () => {
  try { return JSON.parse(localStorage.getItem('gv_cart') || '[]'); }
  catch { return []; }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);

  useEffect(() => {
    try { localStorage.setItem('gv_cart', JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  const add = (lot, qty = 5) =>
    setItems((prev) => {
      const i = prev.findIndex((x) => x.slug === lot.slug);
      if (i >= 0) {
        const c = [...prev];
        c[i] = { ...c[i], qty: c[i].qty + qty };
        return c;
      }
      return [...prev, { slug: lot.slug, name: lot.name, unit: lot.unit, qty }];
    });

  const setQty = (slug, qty) =>
    setItems((prev) => prev.map((x) => (x.slug === slug ? { ...x, qty: Math.max(1, qty) } : x)));
  const changeQty = (slug, delta) =>
    setItems((prev) => prev.map((x) => (x.slug === slug ? { ...x, qty: Math.max(1, x.qty + delta) } : x)));
  const remove = (slug) => setItems((prev) => prev.filter((x) => x.slug !== slug));
  const clear = () => setItems([]);

  const subtotal = items.reduce((s, x) => s + x.qty * x.unit, 0);
  const totalKg = items.reduce((s, x) => s + x.qty, 0);
  const count = items.length;

  return (
    <CartCtx.Provider value={{ items, add, setQty, changeQty, remove, clear, subtotal, totalKg, count }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);
