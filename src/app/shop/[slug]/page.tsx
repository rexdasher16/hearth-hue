import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import AddToCart from "@/components/AddToCart";
import Notice from "@/components/Notice";
import ProductCard from "@/components/ProductCard";
import WishlistButton from "@/components/WishlistButton";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getCategory, getProduct, products, stockLabels } from "@/data/products";
import { delivery, disclosure } from "@/lib/config";
import { formatNaira } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? { title: product.name, description: product.summary } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  return (
    <main id="main">
      <Container className="pt-8">
        <nav aria-label="Breadcrumb" className="muted text-sm">
          <Link href="/shop" className="hover:text-terra-deep">Shop</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={`/shop?category=${product.category}`} className="hover:text-terra-deep">{category?.label}</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page" className="text-ink">{product.name}</span>
        </nav>
      </Container>
      <Section tone="light" className="!pt-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-clay">
              <Image src={product.image} alt={product.imageAlt} fill preload sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
            </div>
            <p className="muted mt-2 text-xs">{disclosure.images}</p>
          </div>
          <div>
            <p className="eyebrow accent">{category?.label}</p>
            <div className="mt-2 flex items-start justify-between gap-4">
              <h1 className="font-display text-4xl leading-tight sm:text-5xl">{product.name}</h1>
              <WishlistButton slug={product.slug} name={product.name} className="shrink-0 border border-ink/15" />
            </div>
            <p className="mt-4 text-2xl"><span className="font-display font-semibold">{formatNaira(product.price)}</span>{product.options?.some((o) => o.extra) ? <span className="muted text-sm"> from</span> : null}</p>
            <p className="muted mt-1 text-sm">{stockLabels[product.stock]} · {disclosure.stock}</p>
            <p className="muted mt-5 leading-7">{product.description}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {product.details.map((d) => <li key={d} className="flex gap-2.5"><Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 accent" />{d}</li>)}
            </ul>
            <AddToCart product={product} />
            <div className="mt-6"><Notice>{disclosure.order} Delivery is {formatNaira(delivery.fee)}, free over {formatNaira(delivery.freeOver)} (demo rules).</Notice></div>
          </div>
        </div>
      </Section>
      {related.length > 0 ? (
        <Section tone="clay">
          <h2 className="font-display text-3xl sm:text-4xl">More {category?.label.toLowerCase()}</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
          </ul>
        </Section>
      ) : null}
    </main>
  );
}
