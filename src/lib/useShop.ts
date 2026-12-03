"use client";

import { useSyncExternalStore } from "react";
import { addLine, removeLine, sanitizeCart, setQty, type CartLine } from "./cart";
import { createStore } from "./store";

const EMPTY_CART: CartLine[] = [];
const EMPTY_WISH: string[] = [];

const cartStore = createStore<CartLine[]>("hearth-hue-cart", EMPTY_CART, sanitizeCart);
const wishStore = createStore<string[]>("hearth-hue-wishlist", EMPTY_WISH, (raw) => (Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : []));

export function useCart() {
  const lines = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  return {
    lines,
    add: (line: CartLine) => cartStore.set(addLine(cartStore.getSnapshot(), line)),
    setQty: (key: string, qty: number) => cartStore.set(setQty(cartStore.getSnapshot(), key, qty)),
    remove: (key: string) => cartStore.set(removeLine(cartStore.getSnapshot(), key)),
    clear: () => cartStore.set([]),
  };
}

export function useWishlist() {
  const ids = useSyncExternalStore(wishStore.subscribe, wishStore.getSnapshot, wishStore.getServerSnapshot);
  return {
    ids,
    has: (slug: string) => ids.includes(slug),
    toggle: (slug: string) => {
      const cur = wishStore.getSnapshot();
      wishStore.set(cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]);
    },
  };
}
