"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { getProduct } from "@/data/products";
import { resolveLines } from "@/lib/cart";
import { navigation } from "@/lib/config";
import { useCart, useWishlist } from "@/lib/useShop";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  // Remember WHICH page the menu was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const isOpen = openOn === pathname;
  const { lines } = useCart();
  const wishlist = useWishlist().ids.filter((id) => getProduct(id));
  const ids = wishlist;
  // Count the same capped, validated lines the cart page shows, so the badge can never disagree with the cart.
  const count = resolveLines(lines).reduce((s, l) => s + l.qty, 0);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const iconLink = "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:text-terra-deep";
  const badge = "absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-terra px-1 text-[0.65rem] font-bold text-oat";

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-oat/95 backdrop-blur-lg">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[72px]">
        <Link href="/" aria-label="Hearth & Hue, home"><Logo /></Link>
        <ul className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative py-1 text-sm font-semibold transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-terra-deep after:transition-transform after:duration-300 hover:text-terra-deep ${
                  isActive(item.href) ? "text-terra-deep after:scale-x-100" : "text-ink after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <Link href="/wishlist" aria-label={`Wishlist, ${ids.length} saved`} className={iconLink}>
            <Heart size={20} aria-hidden="true" />
            {ids.length > 0 ? <span className={badge} aria-hidden="true">{ids.length}</span> : null}
          </Link>
          <Link href="/cart" aria-label={`Cart, ${count} items`} className={iconLink}>
            <ShoppingBag size={20} aria-hidden="true" />
            {count > 0 ? <span className={badge} aria-hidden="true">{count}</span> : null}
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(isOpen ? null : pathname)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:border-terra-deep hover:text-terra-deep lg:hidden"
          >
            {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {isOpen ? (
        <div id="mobile-menu" className="pop-in border-t border-ink/10 bg-oat lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`block border-b border-ink/10 py-4 font-display text-2xl ${isActive(item.href) ? "text-terra-deep" : "text-ink"}`}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
