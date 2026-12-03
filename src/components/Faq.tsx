import { Plus } from "lucide-react";
import { disclosure } from "@/lib/config";

const faqs = [
  { q: "Can I really buy these products?", a: "No. Hearth & Hue is a fictional shop built for demonstration. Nothing is sold, charged or delivered." },
  { q: "What happens when I check out?", a: "Checkout prepares a WhatsApp message with your order details to a KOVA demo number. No payment is taken and no shop receives it." },
  { q: "How would delivery work?", a: "Example answer: flat-rate delivery within Lagos, free above a set order value. See the Delivery & returns page for the sample rules." },
  { q: "What if something arrives damaged?", a: "Example policy: contact the shop within a few days with photos and it would arrange a replacement or refund." },
  { q: "Is the DEMO10 promo code real?", a: "It only exists in this demo, to show how a discount code can work in the cart." },
];

export default function Faq() {
  return (
    <div>
      <ul className="divide-y hairline border-y hairline">
        {faqs.map((item) => (
          <li key={item.q}>
            <details className="faq group py-5">
              <summary className="flex items-center justify-between gap-6 font-display text-xl sm:text-2xl">
                {item.q}
                <Plus aria-hidden="true" size={22} className="faq-icon shrink-0 transition-transform accent" />
              </summary>
              <p className="muted mt-3 max-w-2xl leading-7">{item.a}</p>
            </details>
          </li>
        ))}
      </ul>
      <p className="muted mt-4 text-xs">These are example answers written for the demo. {disclosure.full}</p>
    </div>
  );
}
