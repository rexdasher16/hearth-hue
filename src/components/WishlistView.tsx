"use client";

import Link from "next/link";
import { getProduct } from "@/data/products";
import { useWishlist } from "@/lib/useShop";
import ProductCard from "./ProductCard";

export default function WishlistView() {
  const { ids } = useWishlist();
  const items = ids.map(getProduct).filter((p) => p !== undefined);
  if (items.length === 0) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <h2 className="font-display text-3xl">Nothing saved yet</h2>
        <p className="muted mt-2">Tap the heart on any product to save it here. Saved items stay in this browser only.</p>
        <Link href="/shop" className="btn btn-md btn-primary mt-6">Browse the shop</Link>
      </div>
    );
  }
  return <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}</ul>;
}
