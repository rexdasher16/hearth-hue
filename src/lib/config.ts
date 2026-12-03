/**
 * One place for every invented detail about HEARTH & HUE.
 * Hearth & Hue is a FICTIONAL online shop built as a KOVA Technologies demonstration.
 */
export const siteConfig = {
  name: "Hearth & Hue",
  descriptor: "Home & Living",
  tagline: "Warm things for lived-in homes.",
  description:
    "Hearth & Hue is a fictional home and living shop in Lagos, created by KOVA Technologies as a website demonstration. Browse sample products, fill a cart and see how an order request can work. Nothing is sold or shipped.",
  kova: { name: "KOVA Technologies", url: "https://kova-agency-beta.vercel.app" },
  /** Demo WhatsApp line: KOVA's own number, NOT a shop. Digits only, international format. */
  whatsapp: { number: "2347059876929", display: "+234 705 987 6929" },
  address: { lines: ["Demonstration studio", "Lagos, Nigeria"], mapQuery: "Lekki Phase 1, Lagos, Nigeria" },
} as const;

/** Illustrative delivery rules, kept here so the cart, checkout and delivery page always agree. */
export const delivery = { fee: 3500, freeOver: 60000, maxQty: 10 } as const;

/** One sample promo code, clearly labelled as a demo code. */
export const promo = { code: "DEMO10", percent: 10 } as const;

export const openingHours = [
  { days: "Monday – Saturday", hours: "9:00 AM – 6:00 PM" },
  { days: "Sunday", hours: "Closed" },
] as const;

export const disclosure = {
  full: "Hearth & Hue is a fictional shop created for demonstration purposes. The products, prices, stock, delivery details and contact information are illustrative. Nothing here can be bought and nothing will be delivered.",
  images: "Images are illustrative and AI-generated. They do not show real products.",
  prices: "Prices are illustrative examples in naira.",
  stock: "Stock labels are illustrative examples.",
  order: "This is an order request, not a purchase. No payment is taken. In this demo it only prepares a WhatsApp message to a KOVA demo number; no shop receives it and nothing is shipped.",
  contact: "Showroom address, phone, WhatsApp number and hours are demonstration placeholders. This is not an active shop line.",
  promo: "DEMO10 is a sample promo code that exists only in this demo.",
} as const;

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Delivery & returns", href: "/delivery-returns" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;
