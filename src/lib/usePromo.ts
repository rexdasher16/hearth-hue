"use client";

import { useSyncExternalStore } from "react";
import { promo } from "./config";
import { createStore } from "./store";

export const PROMO_KEY = "hearth-hue-promo";
const promoStore = createStore<string>(PROMO_KEY, "", (raw) => (raw === promo.code ? promo.code : ""));

export function usePromo() {
  const code = useSyncExternalStore(promoStore.subscribe, promoStore.getSnapshot, promoStore.getServerSnapshot);
  return { code, setCode: (c: string) => promoStore.set(c) };
}
