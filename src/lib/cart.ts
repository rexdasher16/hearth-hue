import { delivery, promo } from "./config";
import { getProduct, type Product } from "@/data/products";

export type CartLine = { slug: string; option: string; qty: number };

export const lineKey = (l: Pick<CartLine, "slug" | "option">) => `${l.slug}|${l.option}`;

export type ResolvedLine = { key: string; product: Product; option: string; unitPrice: number; qty: number; total: number };

/** Turns stored lines into priced lines. Unknown products and options are dropped, so old or tampered storage can't break the cart. */
export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  const out: ResolvedLine[] = [];
  for (const l of lines) {
    const product = getProduct(l.slug);
    if (!product) continue;
    let extra = 0;
    if (product.options) {
      const opt = product.options.find((o) => o.label === l.option);
      if (!opt) continue;
      extra = opt.extra;
    }
    const qty = Math.min(Math.max(Math.floor(l.qty), 1), delivery.maxQty);
    const unitPrice = product.price + extra;
    out.push({ key: lineKey(l), product, option: l.option, unitPrice, qty, total: unitPrice * qty });
  }
  return out;
}

export function normalisePromo(input: string): string {
  return input.trim().toUpperCase();
}

export type Totals = { items: number; subtotal: number; discount: number; delivery: number; total: number; promoApplied: boolean; freeDeliveryRemaining: number };

export function cartTotals(lines: ResolvedLine[], promoCode = ""): Totals {
  const items = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const promoApplied = normalisePromo(promoCode) === promo.code && subtotal > 0;
  const discount = promoApplied ? Math.round((subtotal * promo.percent) / 100) : 0;
  const afterDiscount = subtotal - discount;
  const fee = items === 0 ? 0 : afterDiscount >= delivery.freeOver ? 0 : delivery.fee;
  return { items, subtotal, discount, delivery: fee, total: afterDiscount + fee, promoApplied, freeDeliveryRemaining: items === 0 ? 0 : Math.max(delivery.freeOver - afterDiscount, 0) };
}

export function sanitizeCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const lines: CartLine[] = [];
  for (const r of raw) {
    if (!r || typeof r !== "object") continue;
    const { slug, option, qty } = r as Record<string, unknown>;
    if (typeof slug !== "string" || typeof option !== "string" || typeof qty !== "number" || !Number.isFinite(qty)) continue;
    lines.push({ slug, option, qty });
  }
  return lines;
}

/** Pure helpers that return a NEW array, so React and the store always see a change. */
export function addLine(lines: CartLine[], add: CartLine): CartLine[] {
  const key = lineKey(add);
  const found = lines.find((l) => lineKey(l) === key);
  if (!found) return [...lines, { ...add, qty: Math.min(add.qty, delivery.maxQty) }];
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(l.qty + add.qty, delivery.maxQty) } : l));
}
export function setQty(lines: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((l) => lineKey(l) !== key);
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(qty, delivery.maxQty) } : l));
}
export function removeLine(lines: CartLine[], key: string): CartLine[] {
  return lines.filter((l) => lineKey(l) !== key);
}
