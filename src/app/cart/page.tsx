import type { Metadata } from "next";
import CartView from "@/components/CartView";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/ui/Section";

export const metadata: Metadata = { title: "Cart", description: "Your demo cart at Hearth & Hue. Nothing is sold." };

export default function CartPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Cart" title="Your cart" description="Change quantities, try the demo promo code and check the total. Nothing is sold in this demo." />
      <Section tone="light" className="!pt-10"><CartView /></Section>
    </main>
  );
}
