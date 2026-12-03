"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { categories, products, type CategoryId } from "@/data/products";
import ProductCard from "./ProductCard";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function ShopExplorer() {
  const params = useSearchParams();
  const requested = params.get("category");
  const [category, setCategory] = useState<CategoryId | "all">(categories.some((c) => c.id === requested) ? (requested as CategoryId) : "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => (category === "all" || p.category === category) && (!q || `${p.name} ${p.summary} ${p.description}`.toLowerCase().includes(q)));
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [category, query, sort]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div role="group" aria-label="Category" className="flex flex-wrap gap-2.5">
          <button type="button" className="pill" aria-pressed={category === "all"} onClick={() => setCategory("all")}>All</button>
          {categories.map((c) => (
            <button key={c.id} type="button" className="pill" aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>{c.label}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <div>
            <label htmlFor="shop-search" className="sr-only">Search products</label>
            <input id="shop-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="field !w-56" />
          </div>
          <div>
            <label htmlFor="shop-sort" className="sr-only">Sort by</label>
            <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field !w-48">
              <option value="featured">Featured first</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="muted mt-5 text-sm">{visible.length} {visible.length === 1 ? "product" : "products"}</p>
      {visible.length === 0 ? (
        <div className="card mt-6 p-8 text-center">
          <h2 className="font-display text-2xl">Nothing matches that</h2>
          <p className="muted mt-2 text-sm">Try a different word, or clear the category.</p>
          <button type="button" className="btn btn-sm btn-outline mt-4" onClick={() => { setQuery(""); setCategory("all"); }}>Clear filters</button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      )}
    </div>
  );
}
