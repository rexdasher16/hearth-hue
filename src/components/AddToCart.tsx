"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import type { Product } from "@/data/products";
import { delivery } from "@/lib/config";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/lib/useShop";

export default function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const options = product.options;
  const [option, setOption] = useState(options ? (options.find((o) => o.asPictured) ?? options[0]).label : "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const extra = options?.find((o) => o.label === option)?.extra ?? 0;
  const unit = product.price + extra;

  return (
    <div>
      {options ? (
        <fieldset className="mt-6">
          <legend className="mb-2 text-sm font-semibold">{product.optionName}</legend>
          <div className="flex flex-wrap gap-2.5">
            {options.map((o) => (
              <button key={o.label} type="button" className="pill" aria-pressed={option === o.label} onClick={() => { setOption(o.label); setAdded(false); }}>
                {o.label}{o.extra ? ` (+${formatNaira(o.extra)})` : ""}
              </button>
            ))}
          </div>
          <p className="muted mt-2 text-xs">The photo shows: {options.find((o) => o.asPictured)?.label ?? options[0].label}. Other options are not pictured.</p>
        </fieldset>
      ) : null}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center rounded border border-ink/30" role="group" aria-label="Quantity">
          <button type="button" className="h-11 w-11 text-lg disabled:opacity-40" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => { setQty(qty - 1); setAdded(false); }}>−</button>
          <span aria-live="polite" className="w-10 text-center font-semibold">{qty}</span>
          <button type="button" className="h-11 w-11 text-lg disabled:opacity-40" aria-label="Increase quantity" disabled={qty >= delivery.maxQty} onClick={() => { setQty(qty + 1); setAdded(false); }}>+</button>
        </div>
        <button type="button" className="btn btn-md btn-primary" onClick={() => { add({ slug: product.slug, option, qty }); setAdded(true); }}>
          Add to cart · {formatNaira(unit * qty)}
        </button>
      </div>
      <div aria-live="polite" className="mt-4 min-h-6">
        {added ? (
          <p className="pop-in flex flex-wrap items-center gap-3 text-sm font-semibold text-terra-deep">
            <span className="inline-flex items-center gap-1.5"><Check size={16} aria-hidden="true" /> Added to cart.</span>
            <Link href="/cart" className="underline underline-offset-2">View cart</Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
