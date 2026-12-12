"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { categories, site, type Category } from "@/config/site";

type Sort = "featured" | "low" | "high";

export default function ShopGrid({ initialCategory }: { initialCategory?: Category }) {
  const [category, setCategory] = useState<Category | "All">(initialCategory ?? "All");
  const [sub, setSub] = useState<string>("All");
  const [size, setSize] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);

  const inCategory = useMemo(
    () => site.products.filter((p) => category === "All" || p.category === category),
    [category]
  );
  const subcategories = useMemo(() => ["All", ...Array.from(new Set(inCategory.map((p) => p.subcategory)))], [inCategory]);
  const sizes = useMemo(() => ["All", ...Array.from(new Set(inCategory.flatMap((p) => p.sizes)))], [inCategory]);

  const products = useMemo(() => {
    const list = inCategory.filter(
      (p) => (sub === "All" || p.subcategory === sub) && (size === "All" || p.sizes.includes(size)) && (!inStock || p.stock > 0)
    );
    if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [inCategory, sub, size, sort, inStock]);

  const pickCategory = (c: Category | "All") => {
    setCategory(c);
    setSub("All");
    setSize("All");
  };

  const chip = (active: boolean) =>
    `shrink-0 border-2 px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase transition ${
      active ? "border-acid bg-acid text-ink" : "border-line text-paper hover:border-paper"
    }`;

  return (
    <div>
      {/* Category tabs */}
      <div className="flex gap-1 overflow-x-auto border-b-2 border-line">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            onClick={() => pickCategory(c)}
            className={`display shrink-0 px-4 pt-2 pb-3 text-2xl transition sm:text-3xl ${category === c ? "-mb-0.5 border-b-4 border-acid text-acid" : "text-paper/60 hover:text-paper"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {subcategories.map((s) => (
            <button key={s} onClick={() => setSub(s)} className={chip(sub === s)}>{s === "All" ? "All types" : s}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase">
            Size
            <select value={size} onChange={(e) => setSize(e.target.value)} className="border-2 border-line bg-coal px-2 py-1.5 text-paper">
              {sizes.map((s) => <option key={s} value={s}>{s === "All" ? "Any" : s}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="border-2 border-line bg-coal px-2 py-1.5 text-paper">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-mono text-[11px] tracking-widest uppercase">
            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-4 w-4 accent-[var(--color-acid)]" />
            In stock
          </label>
        </div>
      </div>

      <p className="mt-6 font-mono text-[11px] tracking-widest text-muted uppercase">{products.length} {products.length === 1 ? "piece" : "pieces"}</p>

      {products.length ? (
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      ) : (
        <div className="mt-6 border-2 border-dashed border-line py-20 text-center">
          <p className="display text-4xl">Nothing found</p>
          <p className="mt-2 text-sm text-muted">Try another size or type, or message us for restocks.</p>
        </div>
      )}
    </div>
  );
}
