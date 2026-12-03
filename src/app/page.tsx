import { CategoryCards, FeaturedProducts, Hero, Perks, ShopCTA, StudioBand } from "@/components/home";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <CategoryCards />
      <FeaturedProducts />
      <StudioBand />
      <Perks />
      <ShopCTA />
    </main>
  );
}
