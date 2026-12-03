import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ShopExplorer from "@/components/ShopExplorer";
import Section from "@/components/ui/Section";
import { disclosure } from "@/lib/config";

export const metadata: Metadata = { title: "Shop", description: "Browse the sample products of the fictional shop Hearth & Hue." };

export default function ShopPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="Shop" title="The collection" description={`Twelve sample products across tableware, textiles, lighting and decor. ${disclosure.prices}`} />
      <Section tone="light" className="!pt-10">
        <Suspense fallback={<p className="muted">Loading products…</p>}>
          <ShopExplorer />
        </Suspense>
        <p className="muted mt-10 text-xs">{disclosure.images} {disclosure.stock}</p>
      </Section>
    </main>
  );
}
