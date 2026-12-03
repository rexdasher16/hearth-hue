import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/ui/Section";

export const metadata: Metadata = { title: "Checkout", description: "Demo checkout at Hearth & Hue. It prepares a WhatsApp message and takes no payment." };

export default function CheckoutPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Checkout" title="Delivery details" description="Enter your details and review. In this demo the order request only prepares a WhatsApp message; no payment is taken." />
      <Section tone="light" className="!pt-10"><CheckoutForm /></Section>
    </main>
  );
}
