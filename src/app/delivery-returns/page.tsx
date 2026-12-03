import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Notice from "@/components/Notice";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/ui/Section";
import { delivery, disclosure } from "@/lib/config";
import { formatNaira } from "@/lib/format";

export const metadata: Metadata = { title: "Delivery & returns", description: "Sample delivery and returns policy for the fictional shop Hearth & Hue." };

export default function DeliveryPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Delivery & returns" title="How it would work" description="Example policies written for the demo. A real shop would set its own." />
      <Section tone="light">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-7">
            <h2 className="font-display text-3xl">Delivery</h2>
            <ul className="muted mt-4 space-y-2 leading-7">
              <li>Flat delivery fee of {formatNaira(delivery.fee)}.</li>
              <li>Free delivery on orders over {formatNaira(delivery.freeOver)} (after any discount).</li>
              <li>Delivery areas offered in the demo: Lagos Island, Lagos Mainland, Lekki and Ajah, and outside Lagos.</li>
              <li>Payment on delivery. No card or bank details are collected on this site.</li>
            </ul>
          </div>
          <div className="card p-7">
            <h2 className="font-display text-3xl">Returns</h2>
            <ul className="muted mt-4 space-y-2 leading-7">
              <li>Example policy: tell us within a few days if an item arrives damaged or isn&apos;t as described.</li>
              <li>Send a photo and the order details so a replacement or refund can be arranged.</li>
              <li>Made-to-order items would be handled case by case.</li>
            </ul>
          </div>
        </div>
        <div className="mt-8"><Notice>{disclosure.order} {disclosure.prices}</Notice></div>
      </Section>
      <Section tone="clay">
        <h2 className="font-display text-4xl sm:text-5xl">Questions</h2>
        <div className="mt-8 max-w-3xl"><Faq /></div>
      </Section>
    </main>
  );
}
