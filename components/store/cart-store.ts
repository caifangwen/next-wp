"use client";
import { useSyncExternalStore } from "react";

export type CartLine = { id: number; quantity: number };
const key = "shiwu-cart-v1";
const empty: CartLine[] = [];
let snapshot: CartLine[] | undefined;
const listeners = new Set<() => void>();
function read(): CartLine[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(value)) return [];
    const quantities = new Map<number, number>();
    for (const line of value) {
      if (line && Number.isInteger(line.id) && line.id > 0 && Number.isInteger(line.quantity) && line.quantity > 0) quantities.set(line.id, Math.min(99, (quantities.get(line.id) || 0) + line.quantity));
    }
    return Array.from(quantities, ([id, quantity]) => ({ id, quantity }));
  } catch { return []; }
}
function getSnapshot() { return snapshot ?? (snapshot = read()); }
function emit() { listeners.forEach((listener) => listener()); }
function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => { if (event.key === key || event.key === null) { snapshot = read(); emit(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
function update(lines: CartLine[]) {
  snapshot = lines;
  try { localStorage.setItem(key, JSON.stringify(lines)); } catch { /* Keep the cart usable without storage. */ }
  emit();
}
export function useCart() {
  const lines = useSyncExternalStore(subscribe, getSnapshot, () => empty);
  return {
    lines,
    count: lines.reduce((count, line) => count + line.quantity, 0),
    add(id: number, quantity = 1, stock = 99) {
      if (!Number.isInteger(quantity) || quantity < 1 || stock < 1) return;
      const current = getSnapshot(), found = current.find((line) => line.id === id);
      const nextQuantity = Math.min(99, stock, (found?.quantity || 0) + quantity);
      update(found ? current.map((line) => line.id === id ? { ...line, quantity: nextQuantity } : line) : [...current, { id, quantity: nextQuantity }]);
    },
    setQuantity(id: number, quantity: number) {
      if (!Number.isInteger(quantity)) return;
      update(quantity <= 0 ? getSnapshot().filter((line) => line.id !== id) : getSnapshot().map((line) => line.id === id ? { ...line, quantity: Math.min(99, quantity) } : line));
    },
    clear() { update([]); },
  };
}
