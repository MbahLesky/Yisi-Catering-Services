'use client';
// The cart: the dishes a visitor picks, plus whether the cart panel is open.
// It is a tiny store saved in the browser (localStorage), so the selection
// survives a page reload. Components read it with useCart().
import { useSyncExternalStore } from 'react';

type State = { items: string[]; open: boolean };
const KEY = 'yisi-cart';
const EMPTY: State = { items: [], open: false };

let state: State | null = null;            // loaded lazily, in the browser only
const listeners = new Set<() => void>();

function load(): State {
  if (state) return state;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    state = { items: Array.isArray(saved) ? saved.filter(x => typeof x === 'string') : [], open: false };
  } catch {
    state = { ...EMPTY };
  }
  return state;
}
function set(next: Partial<State>) {
  state = { ...load(), ...next };
  localStorage.setItem(KEY, JSON.stringify(state.items));
  listeners.forEach(l => l());
}
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

export const cart = {
  toggle: (name: string) => {
    const items = load().items;
    set({ items: items.includes(name) ? items.filter(i => i !== name) : [...items, name] });
  },
  remove: (name: string) => set({ items: load().items.filter(i => i !== name) }),
  clear: () => set({ items: [] }),
  open: () => set({ open: true }),
  close: () => set({ open: false }),
};

/** Read the cart. On the server (and during the first paint) it is empty. */
export function useCart(): State {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}
