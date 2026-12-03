import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import WishlistView from "@/components/WishlistView";
import Section from "@/components/ui/Section";

export const metadata: Metadata = { title: "Wishlist", description: "Your saved products at Hearth & Hue." };

export default function WishlistPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Wishlist" title="Saved for later" description="Products you've saved. They're stored in this browser only." />
      <Section tone="light" className="!pt-10"><WishlistView /></Section>
    </main>
  );
}
