"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { cartTotals, resolveLines } from "@/lib/cart";
import { checkoutLimits, deliveryAreas, emptyCheckout, validateCheckout, type CheckoutErrors, type CheckoutValues } from "@/lib/checkout";
import { disclosure } from "@/lib/config";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/lib/useShop";
import { usePromo } from "@/lib/usePromo";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { OrderSummary } from "./CartView";
import Field from "./ui/Field";
import Notice from "./Notice";

export default function CheckoutForm() {
  const { lines, clear } = useCart();
  const { code } = usePromo();
  const resolved = resolveLines(lines);
  const totals = cartTotals(resolved, code);
  const [values, setValues] = useState<CheckoutValues>(emptyCheckout);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [reviewing, setReviewing] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((c) => ({ ...c, [name]: value }));
    setErrors((c) => ({ ...c, [name]: undefined }));
  };
  const aria = (key: keyof CheckoutValues) => ({ "aria-invalid": errors[key] ? (true as const) : undefined, "aria-describedby": errors[key] ? `k-${key}-error` : undefined });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateCheckout(values, totals.items);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setReviewing(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(`k-${Object.keys(found).find((k) => k !== "cart") ?? ""}`)?.focus();
    }
  };

  if (sent) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-3xl">Demo request prepared</h2>
        <p className="muted mt-3 leading-7">Your cart has been cleared. Nothing was purchased, no payment was taken and no shop received anything.</p>
        <Link href="/shop" className="btn btn-md btn-primary mt-6">Back to the shop</Link>
      </div>
    );
  }

  if (totals.items === 0) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-3xl">Your cart is empty</h2>
        <p className="muted mt-2">Add something to your cart before checking out.</p>
        <Link href="/shop" className="btn btn-md btn-primary mt-6">Browse the shop</Link>
      </div>
    );
  }

  if (reviewing) {
    const message = buildOrderMessage(resolved, totals, values, code);
    return (
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="font-display text-4xl">Review your order request</h2>
          <p className="muted mt-2">Check everything. Nothing has been sent and nothing has been charged.</p>
          <ul className="card mt-6 divide-y hairline text-sm">
            {resolved.map((l) => (
              <li key={l.key} className="flex justify-between gap-4 p-4">
                <span>{l.qty} × {l.product.name}{l.option ? <span className="muted"> ({l.option})</span> : null}</span>
                <span className="font-semibold">{formatNaira(l.total)}</span>
              </li>
            ))}
          </ul>
          <dl className="card mt-4 divide-y hairline text-sm">
            {[["Name", values.name.trim()], ["Phone", values.phone.trim()], ...(values.email.trim() ? [["Email", values.email.trim()]] : []), ["Delivery area", values.area], ["Address", values.address.trim()], ["Payment", "Pay on delivery (demo)"], ...(values.notes.trim() ? [["Notes", values.notes.trim()]] : [])].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1 p-4 sm:flex-row sm:justify-between sm:gap-6"><dt className="muted">{k}</dt><dd className="font-semibold sm:max-w-sm sm:text-right">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6"><Notice>{disclosure.order}</Notice></div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => { clear(); setSent(true); }} className="btn btn-md btn-primary"><MessageCircle size={16} aria-hidden="true" /> Open WhatsApp message</a>
            <button type="button" className="btn btn-md btn-outline" onClick={() => setReviewing(false)}>Edit details</button>
          </div>
        </div>
        <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start"><OrderSummary code={code} /></aside>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <form onSubmit={handleSubmit} noValidate aria-label="Delivery details">
        <Notice>{disclosure.order}</Notice>
        <div className="card mt-6 grid gap-5 p-6 sm:grid-cols-2">
          <Field id="k-name" label="Full name" error={errors.name}><input id="k-name" name="name" className="field" autoComplete="name" maxLength={checkoutLimits.name} value={values.name} onChange={handleChange} {...aria("name")} /></Field>
          <Field id="k-phone" label="Phone number" error={errors.phone}><input id="k-phone" name="phone" type="tel" className="field" autoComplete="tel" placeholder="+234 …" value={values.phone} onChange={handleChange} {...aria("phone")} /></Field>
          <div className="sm:col-span-2"><Field id="k-email" label="Email" optional error={errors.email}><input id="k-email" name="email" type="email" className="field" autoComplete="email" maxLength={checkoutLimits.email} value={values.email} onChange={handleChange} {...aria("email")} /></Field></div>
          <div className="sm:col-span-2"><Field id="k-address" label="Delivery address" error={errors.address}><input id="k-address" name="address" className="field" autoComplete="street-address" maxLength={checkoutLimits.address} value={values.address} onChange={handleChange} {...aria("address")} /></Field></div>
          <div className="sm:col-span-2">
            <Field id="k-area" label="Delivery area" error={errors.area}>
              <select id="k-area" name="area" className="field" value={values.area} onChange={handleChange} {...aria("area")}>
                <option value="">Choose an area</option>
                {deliveryAreas.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </Field>
          </div>
          <div className="sm:col-span-2"><Field id="k-notes" label="Notes" optional error={errors.notes}><textarea id="k-notes" name="notes" rows={3} className="field" maxLength={checkoutLimits.notes + 50} value={values.notes} onChange={handleChange} {...aria("notes")} /></Field></div>
        </div>
        <div className="card mt-4 p-5 text-sm"><p className="font-semibold">Payment</p><p className="muted mt-1">Pay on delivery (demo). There are no card or bank fields on this site and no payment is taken.</p></div>
        <div className="mt-6"><button type="submit" className="btn btn-md btn-primary">Review order request</button></div>
      </form>
      <aside aria-label="Order summary" className="lg:sticky lg:top-28 lg:self-start"><OrderSummary code={code} /></aside>
    </div>
  );
}
