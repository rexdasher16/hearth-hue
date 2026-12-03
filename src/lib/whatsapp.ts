import { siteConfig } from "./config";
import { formatNaira } from "./format";
import type { ResolvedLine, Totals } from "./cart";
import type { CheckoutValues } from "./checkout";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

const DEMO_LINE = "[DEMO] Hearth & Hue is a fictional shop built by KOVA Technologies. This is a demonstration message only.";

export function buildOrderMessage(lines: ResolvedLine[], totals: Totals, v: CheckoutValues, promoCode: string): string {
  return [
    DEMO_LINE,
    "",
    "Hello Hearth & Hue, I'd like to request this order (demo):",
    ...lines.map((l) => `- ${l.qty} x ${l.product.name}${l.option ? ` (${l.option})` : ""}: ${formatNaira(l.total)}`),
    `Subtotal: ${formatNaira(totals.subtotal)}`,
    ...(totals.promoApplied ? [`Promo ${promoCode.trim().toUpperCase()}: -${formatNaira(totals.discount)}`] : []),
    `Delivery: ${totals.delivery === 0 ? "Free" : formatNaira(totals.delivery)}`,
    `Total: ${formatNaira(totals.total)}`,
    "Payment: pay on delivery (demo)",
    "",
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    ...(v.email.trim() ? [`Email: ${v.email.trim()}`] : []),
    `Delivery area: ${v.area}`,
    `Address: ${v.address.trim()}`,
    ...(v.notes.trim() ? [`Notes: ${v.notes.trim()}`] : []),
    "",
    "This is a request only. No payment has been taken and nothing has been ordered.",
  ].join("\n");
}

export function buildGeneralMessage(): string {
  return [DEMO_LINE, "", "Hello Hearth & Hue, I'm trying the demo contact link on your website."].join("\n");
}
