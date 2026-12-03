import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, PackageCheck, Truck } from "lucide-react";
import type { CSSProperties } from "react";
import { categories, products } from "@/data/products";
import { delivery, disclosure, siteConfig } from "@/lib/config";
import { formatNaira } from "@/lib/format";
import ProductCard from "./ProductCard";
import LinkButton from "./ui/LinkButton";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="tone-light relative isolate overflow-hidden">
      <Image src="/images/hero.jpg" alt="A warm living space with a rattan pendant light, a clay table lamp, a round oak mirror, a terracotta planter and a striped throw on an olive sofa." fill preload sizes="100vw" className="-z-20 object-cover object-[65%_50%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-oat/70 md:bg-transparent md:bg-gradient-to-r md:from-oat md:via-oat/80 md:to-transparent" />
      <div className="mx-auto flex min-h-[540px] max-w-7xl items-center px-5 py-16 sm:px-8 md:min-h-[620px]">
        <div className="max-w-xl">
          <p style={delay(0)} className="hero-in eyebrow accent">Home &amp; living · Lagos</p>
          <h1 style={delay(100)} className="hero-in mt-4 font-display text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Warm things for <em className="text-terra-deep">lived-in homes.</em>
          </h1>
          <p style={delay(200)} className="hero-in mt-5 text-base leading-7 sm:text-lg sm:leading-8">
            Tableware, textiles, lighting and decor in clay, oat and olive tones, chosen to sit well together.
          </p>
          <div style={delay(300)} className="hero-in mt-8 flex flex-wrap gap-3">
            <LinkButton href="/shop">Shop the collection</LinkButton>
            <LinkButton href="/delivery-returns" variant="outline">Delivery &amp; returns</LinkButton>
          </div>
          <p style={delay(400)} className="hero-in mt-6 max-w-md text-xs text-slate">Fictional shop for demonstration. {disclosure.images}</p>
        </div>
      </div>
    </section>
  );
}

export function CategoryCards() {
  return (
    <Section tone="light">
      <SectionHeading eyebrow="Shop by category" title="Four ways to warm a room" />
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={i * 70} className="h-full">
              <Link href={`/shop?category=${c.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-clay">
                  <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 flex items-center justify-between font-display text-2xl">{c.label}<ArrowRight size={18} aria-hidden="true" className="accent transition-transform group-hover:translate-x-1" /></h3>
                <p className="muted mt-1 text-sm">{c.blurb}</p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);
  return (
    <Section tone="clay">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Featured" title="A few favourites" description="Sample products at illustrative prices." />
        <LinkButton href="/shop" variant="outline">All products <ArrowRight size={16} aria-hidden="true" /></LinkButton>
      </div>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => (
          <li key={p.slug}><Reveal delay={i * 70} className="h-full"><ProductCard product={p} /></Reveal></li>
        ))}
      </ul>
      <p className="muted mt-8 text-xs">{disclosure.prices} {disclosure.stock}</p>
    </Section>
  );
}

export function StudioBand() {
  return (
    <section aria-label="About the shop" className="tone-dark">
      <div className="mx-auto grid max-w-7xl md:grid-cols-2">
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[440px]">
          <Image src="/images/studio.jpg" alt="A wooden workshop table with terracotta bowls, speckled mugs, folded linens and a basket of dried grasses in front of a sunny window." fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-16">
          <p className="eyebrow accent">The idea</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Natural materials, calm colours.</h2>
          <p className="muted mt-5 text-lg leading-8">Hearth &amp; Hue imagines a small Lagos shop for clay, linen, rattan and wood: things meant to be used every day and to look good together.</p>
          <p className="muted mt-3 text-xs">{disclosure.images}</p>
          <div className="mt-6"><LinkButton href="/about" variant="outline">About the shop</LinkButton></div>
        </div>
      </div>
    </section>
  );
}

const perks = [
  { icon: Truck, title: "Simple delivery", text: `A flat ${formatNaira(delivery.fee)} in this demo, free over ${formatNaira(delivery.freeOver)}.` },
  { icon: PackageCheck, title: "Clear returns", text: "Example policy: tell us within a few days if something isn't right." },
  { icon: Leaf, title: "Honest descriptions", text: "Materials and what's included are listed on every product page." },
];

export function Perks() {
  return (
    <Section tone="light">
      <ul className="grid gap-6 md:grid-cols-3">
        {perks.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Reveal delay={i * 80} className="h-full">
              <div className="card h-full p-7">
                <Icon className="accent" size={26} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl">{title}</h3>
                <p className="muted mt-2 leading-7">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ShopCTA() {
  return (
    <Section tone="dark">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl font-normal sm:text-5xl">Fill a cart, see how it works</h2>
        <p className="muted mt-4 text-lg leading-8">Checkout prepares a WhatsApp message to {siteConfig.kova.name}&apos;s demo line. Nothing is bought, charged or shipped.</p>
        <div className="mt-8 flex justify-center"><LinkButton href="/shop">Start shopping</LinkButton></div>
      </div>
    </Section>
  );
}
