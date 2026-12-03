import Image from "next/image";
import Link from "next/link";
import { getCategory, stockLabels, type Product } from "@/data/products";
import { formatNaira } from "@/lib/format";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-clay">
          <Image src={product.image} alt={product.imageAlt} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <p className="eyebrow accent mt-4">{getCategory(product.category)?.label}</p>
        <h3 className="mt-1 font-display text-2xl">{product.name}</h3>
        <p className="muted mt-1 text-sm leading-6">{product.summary}</p>
        <p className="mt-2 text-sm"><span className="font-semibold">{formatNaira(product.price)}</span><span className="muted"> · {stockLabels[product.stock]}</span></p>
      </Link>
      <WishlistButton slug={product.slug} name={product.name} className="absolute right-3 top-3" />
    </div>
  );
}
