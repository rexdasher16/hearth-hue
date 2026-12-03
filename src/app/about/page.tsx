import type { Metadata } from "next";
import Image from "next/image";
import { Hammer, Palette, Sprout } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { ShopCTA } from "@/components/home";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { disclosure } from "@/lib/config";

export const metadata: Metadata = { title: "About", description: "The idea behind Hearth & Hue, a fictional home and living shop concept." };

const values = [
  { icon: Palette, title: "Colours that sit together", text: "Clay, oat and olive tones, so pieces from different categories work in one room." },
  { icon: Hammer, title: "Materials you can name", text: "Stoneware, linen, rattan, seagrass and oak, listed plainly on every product page." },
  { icon: Sprout, title: "Honest listings", text: "What's included, what isn't and which option is pictured, all stated up front." },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHeader eyebrow="About" title="A shop for slower homes" description={disclosure.full} />
      <Section tone="light">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl">The concept</h2>
            <p className="muted mt-5 text-lg leading-8">Hearth &amp; Hue imagines a Lagos home shop built around natural materials and a small, consistent palette.</p>
            <p className="muted mt-4 text-lg leading-8">It is fictional. KOVA Technologies created it to show what an online shop can do: filterable catalogue, product options, a cart that remembers, a wishlist, a promo code and a checkout that clearly takes no payment.</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src="/images/studio.jpg" alt="A wooden workshop table with terracotta bowls, speckled mugs, folded linens and a basket of dried grasses in front of a sunny window." fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <p className="muted mt-2 text-xs">{disclosure.images}</p>
          </Reveal>
        </div>
      </Section>
      <Section tone="clay">
        <h2 className="font-display text-4xl sm:text-5xl">What we care about</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="h-full">
              <div className="card h-full p-7">
                <Icon className="accent" size={28} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="muted mt-2 leading-7">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <ShopCTA />
    </main>
  );
}
