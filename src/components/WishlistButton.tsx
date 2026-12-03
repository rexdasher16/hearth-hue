"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/useShop";

export default function WishlistButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const saved = has(slug);
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-colors hover:text-terra-deep ${className}`}
    >
      <Heart size={18} aria-hidden="true" className={saved ? "fill-terra text-terra" : ""} />
    </button>
  );
}
