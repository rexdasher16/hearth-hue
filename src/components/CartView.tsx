"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { delivery, disclosure, promo } from "@/lib/config";
import { cartTotals, resolveLines } from "@/lib/cart";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/lib/useShop";
import { usePromo } from "@/lib/usePromo";

export function OrderSummary({ code, showPromo }: { code: string; showPromo?: boolean }) {
  const { lines } = useCart();
  const { setCode } = usePromo();
  const resolved = resolveLines(lines);
  const t = cartTotals(resolved, code);
  const [message, setMessage] = useState("");
  return (
    <div className="card p-6">
      <h2 className="font-display text-2xl">Order summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between"><dt className="muted">Subtotal ({t.items} {t.items === 1 ? "item" : "items"})</dt><dd>{formatNaira(t.subtotal)}</dd></div>
        {t.promoApplied ? <div className="flex justify-between"><dt className="muted">Promo {promo.code}</dt><dd>−{formatNaira(t.discount)}</dd></div> : null}
        <div className="flex justify-between"><dt className="muted">Delivery</dt><dd>{t.items === 0 ? "–" : t.delivery === 0 ? "Free" : formatNaira(t.delivery)}</dd></div>
        <div className="hairline flex justify-between border-t pt-3"><dt className="font-semibold">Total</dt><dd className="font-display text-2xl font-semibold">{formatNaira(t.total)}</dd></div>
      </dl>
      {t.items > 0 && t.freeDeliveryRemaining > 0 ? <p className="muted mt-3 text-xs">Add {formatNaira(t.freeDeliveryRemaining)} more for free delivery (over {formatNaira(delivery.freeOver)}).</p> : null}
      {showPromo ? (
        <form
          className="mt-5"
          onSubmit={(e) => {
            e.preventDefault();
            const draft = String(new FormData(e.currentTarget).get("promo") ?? "").trim();
            const ok = draft.toUpperCase() === promo.code;
            setCode(ok ? promo.code : "");
            setMessage(ok ? `${promo.code} applied.` : draft ? "That code isn't valid in this demo." : "");
          }}
        >
          <label htmlFor="promo" className="mb-1.5 block text-sm font-medium">Promo code</label>
          <div className="flex gap-2">
            <input key={code} id="promo" name="promo" className="field" defaultValue={code} placeholder={promo.code} autoComplete="off" />
            <button type="submit" className="btn btn-sm btn-outline shrink-0">Apply</button>
          </div>
          <p aria-live="polite" className="muted mt-1.5 text-xs">{message || disclosure.promo}</p>
        </form>
      ) : null}
      <p className="muted mt-4 text-xs leading-5">{disclosure.prices}</p>
    </div>
  );
}

export default function CartView() {
  const { lines, setQty, remove, clear } = useCart();
  const { code } = usePromo();
  const resolved = resolveLines(lines);

  if (resolved.length === 0) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-3xl">Your cart is empty</h2>
        <p className="muted mt-2">Nothing has been added yet.</p>
        <Link href="/shop" className="btn btn-md btn-primary mt-6">Browse the shop</Link>
      </div>
    );
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <ul className="divide-y hairline border-y hairline">
          {resolved.map((l) => (
            <li key={l.key} className="flex gap-4 py-5">
              <Link href={`/shop/${l.product.slug}`} className="relative h-24 w-32 shrink-0 overflow-hidden rounded bg-clay">
                <Image src={l.product.image} alt="" fill sizes="128px" className="object-cover" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/shop/${l.product.slug}`} className="font-display text-xl hover:text-terra-deep">{l.product.name}</Link>
                    {l.option ? <p className="muted text-sm">{l.product.optionName}: {l.option}</p> : null}
                    <p className="muted text-sm">{formatNaira(l.unitPrice)} each</p>
                  </div>
                  <p className="font-semibold">{formatNaira(l.total)}</p>
                </div>
                <div className="mt-3 flex items-center gap-4">
                  <div className="inline-flex items-center rounded border border-ink/30" role="group" aria-label={`Quantity for ${l.product.name}`}>
                    <button type="button" className="h-9 w-9" aria-label={`Decrease quantity of ${l.product.name}`} onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                    <span className="w-8 text-center text-sm font-semibold">{l.qty}</span>
                    <button type="button" className="h-9 w-9 disabled:opacity-40" aria-label={`Increase quantity of ${l.product.name}`} disabled={l.qty >= delivery.maxQty} onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                  </div>
                  <button type="button" onClick={() => remove(l.key)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-terra-deep underline-offset-2 hover:underline" aria-label={`Remove ${l.product.name} from cart`}>
                    <Trash2 size={15} aria-hidden="true" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/shop" className="btn btn-sm btn-outline">Continue shopping</Link>
          <button type="button" className="btn btn-sm btn-outline" onClick={clear}>Clear cart</button>
        </div>
      </div>
      <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start">
        <OrderSummary code={code} showPromo />
        <Link href="/checkout" className="btn btn-md btn-primary mt-4 w-full">Checkout</Link>
        <p className="muted mt-3 text-xs leading-5">{disclosure.order}</p>
      </aside>
    </div>
  );
}
