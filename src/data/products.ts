/** Sample catalogue for the fictional shop. Prices are illustrative; there are no ratings, reviews or sales counts. */
export type CategoryId = "tableware" | "textiles" | "lighting" | "decor";
export type Stock = "in-stock" | "low-stock" | "made-to-order";
export type ProductOption = { label: string; extra: number; asPictured?: boolean };

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  summary: string;
  description: string;
  details: string[];
  optionName?: string;
  options?: ProductOption[];
  stock: Stock;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const categories: { id: CategoryId; label: string; blurb: string; image: string; imageAlt: string }[] = [
  { id: "tableware", label: "Tableware", blurb: "Plates, bowls and mugs for slow meals.", image: "/images/dinner-set.jpg", imageAlt: "A stack of terracotta plates and bowls on a pale wooden table." },
  { id: "textiles", label: "Textiles", blurb: "Throws, cushions and table linen.", image: "/images/throw.jpg", imageAlt: "A striped terracotta, cream and olive throw folded over a wooden chair." },
  { id: "lighting", label: "Lighting", blurb: "Soft light for evenings at home.", image: "/images/pendant.jpg", imageAlt: "A round rattan pendant light hanging against a plain wall." },
  { id: "decor", label: "Decor", blurb: "Baskets, planters and finishing touches.", image: "/images/baskets.jpg", imageAlt: "Three seagrass baskets stacked in graduated sizes." },
];

export const stockLabels: Record<Stock, string> = { "in-stock": "In stock", "low-stock": "Low stock", "made-to-order": "Made to order" };

export const products: Product[] = [
  {
    slug: "terra-dinner-set", name: "Terra Dinner Set", category: "tableware", price: 48000, featured: true, stock: "in-stock",
    summary: "Four-piece stoneware set in a warm terracotta glaze.",
    description: "A stacked set of plates and bowls in a matte terracotta finish. The colour is designed to sit warmly next to oat linen and wooden tables.",
    details: ["Stoneware, matte terracotta glaze", "Set includes plates and bowls shown", "Illustrative product for the demo"],
    image: "/images/dinner-set.jpg", imageAlt: "A stack of terracotta plates and bowls on a pale wooden table against a plain wall.",
  },
  {
    slug: "speckle-mug-pair", name: "Speckle Mug Pair", category: "tableware", price: 14500, stock: "in-stock",
    summary: "Two speckled cream mugs with an oak serving tray.",
    description: "A pair of cream mugs with a speckled glaze and simple handles, shown on a small oak tray.",
    details: ["Speckled cream glaze", "Pair of mugs with tray", "Illustrative product for the demo"],
    image: "/images/mugs.jpg", imageAlt: "Two speckled cream ceramic mugs standing on a small oval oak tray.",
  },
  {
    slug: "oat-serving-bowl", name: "Oat Serving Bowl", category: "tableware", price: 16000, stock: "low-stock",
    summary: "A wide, shallow bowl with a soft oat glaze.",
    description: "A generous serving bowl with a low foot and a glossy oat glaze, made for salads, fruit or sharing dishes.",
    details: ["Glazed ceramic, oat colour", "Wide and shallow", "Illustrative product for the demo"],
    image: "/images/serving-bowl.jpg", imageAlt: "A wide shallow cream ceramic serving bowl on a natural linen cloth.",
  },
  {
    slug: "stripe-throw", name: "Stripe Throw", category: "textiles", price: 32000, featured: true, stock: "in-stock",
    summary: "A woven cotton throw with fringed ends.",
    description: "A woven throw with broad stripes and hand-knotted-style fringe, made to drape over a chair or the end of a bed.",
    details: ["Woven cotton", "Fringed ends", "Illustrative product for the demo"],
    optionName: "Colourway",
    options: [{ label: "Terracotta stripe", extra: 0, asPictured: true }, { label: "Olive stripe", extra: 0 }, { label: "Oat stripe", extra: 0 }],
    image: "/images/throw.jpg", imageAlt: "A woven throw with terracotta, cream and olive stripes and fringed ends folded over a wooden chair.",
  },
  {
    slug: "linen-cushion-covers", name: "Linen Cushion Covers (pair)", category: "textiles", price: 22000, stock: "in-stock",
    summary: "Two stonewashed linen cushion covers.",
    description: "A pair of soft, stonewashed linen cushion covers with a relaxed crinkle, shown here in olive and oat.",
    details: ["Stonewashed linen", "Pair of covers", "Inserts not included", "Illustrative product for the demo"],
    optionName: "Colours",
    options: [{ label: "Olive and oat", extra: 0, asPictured: true }, { label: "Both oat", extra: 0 }, { label: "Both olive", extra: 0 }],
    image: "/images/cushions.jpg", imageAlt: "Two square linen cushions, one deep olive and one oat, side by side on a cream sofa.",
  },
  {
    slug: "linen-table-runner", name: "Linen Table Runner", category: "textiles", price: 18500, stock: "made-to-order",
    summary: "A natural linen runner for everyday tables.",
    description: "A stonewashed linen runner in natural oat. Lay it down the centre of a table for a calm, lived-in look.",
    details: ["Stonewashed linen, natural oat", "Hemmed edges", "Illustrative product for the demo"],
    optionName: "Length",
    options: [{ label: "150 cm", extra: 0, asPictured: true }, { label: "200 cm", extra: 3000 }, { label: "250 cm", extra: 6000 }],
    image: "/images/runner.jpg", imageAlt: "A natural linen table runner on a wooden table with a cream vase of dried grasses and eucalyptus.",
  },
  {
    slug: "rattan-pendant", name: "Rattan Pendant Light", category: "lighting", price: 45000, featured: true, stock: "in-stock",
    summary: "A round woven rattan shade on a chain.",
    description: "A domed rattan pendant that throws patterned warm light. Hang it over a dining table or in a stairwell.",
    details: ["Natural rattan shade", "Hangs on a chain", "Bulb not included", "Illustrative product for the demo"],
    image: "/images/pendant.jpg", imageAlt: "A round natural rattan pendant light hanging on a dark chain against a plain warm wall.",
  },
  {
    slug: "clay-table-lamp", name: "Clay Table Lamp", category: "lighting", price: 52000, stock: "low-stock",
    summary: "A ceramic base with a cream linen shade.",
    description: "A rounded ceramic lamp base in a soft clay colour, topped with a cream linen shade for a gentle bedside glow.",
    details: ["Ceramic base, linen shade", "Bulb not included", "Illustrative product for the demo"],
    image: "/images/lamp.jpg", imageAlt: "A clay-coloured ceramic table lamp with a cream linen shade on a wooden bedside table beside a speckled mug.",
  },
  {
    slug: "amber-candle-trio", name: "Amber Candle Trio", category: "lighting", price: 15000, stock: "in-stock",
    summary: "Three amber glass holders with pillar candles.",
    description: "Three amber glass holders in graduated heights with pillar candles, shown on a rough stone tray.",
    details: ["Amber glass holders", "Three heights", "Tray shown for styling and not included", "Illustrative product for the demo"],
    image: "/images/candles.jpg", imageAlt: "Three lit pillar candles in amber glass holders of different heights on a rough stone tray.",
  },
  {
    slug: "seagrass-basket-set", name: "Seagrass Basket Set", category: "decor", price: 28000, featured: true, stock: "in-stock",
    summary: "Three nesting baskets for storage.",
    description: "Three woven seagrass baskets in graduated sizes. Use them for blankets, toys or fruit, or stack them as shown.",
    details: ["Woven seagrass", "Set of three", "Illustrative product for the demo"],
    image: "/images/baskets.jpg", imageAlt: "Three woven seagrass baskets stacked in graduated sizes on a pale wooden surface.",
  },
  {
    slug: "terracotta-planter", name: "Terracotta Planter", category: "decor", price: 9500, stock: "in-stock",
    summary: "A plain planter with a matching saucer.",
    description: "A simple terracotta planter with a matching saucer. Plant not included.",
    details: ["Terracotta with saucer", "Plant not included", "Illustrative product for the demo"],
    optionName: "Size",
    options: [{ label: "Small", extra: 0 }, { label: "Medium", extra: 3000, asPictured: true }, { label: "Large", extra: 6000 }],
    image: "/images/planter.jpg", imageAlt: "A terracotta planter on a matching saucer holding a leafy green plant, standing on a wooden floor.",
  },
  {
    slug: "oak-round-mirror", name: "Oak Round Mirror", category: "decor", price: 38000, stock: "made-to-order",
    summary: "A round wall mirror with a slim oak frame.",
    description: "A round mirror with a thin, light oak frame. Lean it against a wall or hang it above a console.",
    details: ["Slim oak frame", "Hanging hardware not included", "Illustrative product for the demo"],
    optionName: "Diameter",
    options: [{ label: "50 cm", extra: 0, asPictured: true }, { label: "70 cm", extra: 9000 }],
    image: "/images/mirror.jpg", imageAlt: "A round mirror with a slim light oak frame standing against a plain cream wall.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
