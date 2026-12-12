"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBagShopping, FaCheck, FaFacebookMessenger, FaMinus, FaPlus, FaRuler, FaTruckFast } from "react-icons/fa6";
import { type Product, peso, site } from "@/config/site";
import { useCart } from "./Cart";

export default function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const soldOut = product.stock === 0;

  function handleAdd() {
    if (!size) {
      setError("Pick a size first.");
      return;
    }
    add({ slug: product.slug, color, size, qty });
    setError("");
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div>
      {/* Color */}
      <div className="mt-8">
        <p className="font-mono text-[11px] tracking-widest uppercase">
          Color: <span className="text-acid">{color}</span>
        </p>
        <div className="mt-3 flex gap-2">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setColor(c.name)}
              aria-label={c.name}
              aria-pressed={color === c.name}
              className={`h-10 w-10 border-2 transition ${color === c.name ? "border-acid outline-2 outline-offset-2 outline-acid" : "border-line hover:border-paper"}`}
              style={{ background: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="mt-7">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] tracking-widest uppercase">
            Size{size && <>: <span className="text-acid">{size}</span></>}
          </p>
          <Link href="/size-guide" className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-muted uppercase hover:text-acid">
            <FaRuler /> Size guide
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => { setSize(s); setError(""); }}
              disabled={soldOut}
              className={`min-w-14 border-2 px-3 py-2.5 font-mono text-sm font-bold transition disabled:opacity-40 ${size === s ? "border-acid bg-acid text-ink" : "border-line hover:border-paper"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Qty + add */}
      {soldOut ? (
        <div className="mt-8 border-2 border-flare p-5">
          <p className="display text-3xl text-flare">Sold out</p>
          <p className="mt-1 text-sm text-muted">This piece is gone for now. Message us to get notified on restock.</p>
          <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-4"><FaFacebookMessenger /> Notify me</a>
        </div>
      ) : (
        <>
          <div className="mt-8 flex gap-3">
            <div className="flex items-center border-2 border-line">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-12 w-12 items-center justify-center hover:text-acid" aria-label="Decrease quantity"><FaMinus /></button>
              <span className="w-8 text-center font-mono font-bold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="flex h-12 w-12 items-center justify-center hover:text-acid" aria-label="Increase quantity"><FaPlus /></button>
            </div>
            <button onClick={handleAdd} className="btn-acid flex-1">
              {added ? <><FaCheck /> Added to cart</> : <><FaBagShopping /> Add to cart · {peso(product.price * qty)}</>}
            </button>
          </div>
          {error && <p className="mt-3 font-mono text-xs text-flare uppercase">{error}</p>}
          {added && (
            <Link href="/cart" className="mt-3 inline-block font-mono text-xs tracking-widest text-acid uppercase underline underline-offset-4">
              View cart and checkout →
            </Link>
          )}
          {product.stock <= 6 && <p className="mt-4 font-mono text-xs tracking-widest text-flare uppercase">Only {product.stock} left</p>}
        </>
      )}

      <p className="mt-8 flex items-center gap-2 text-sm text-muted">
        <FaTruckFast className="text-acid" /> Same-day delivery in Davao. Free shipping over {peso(site.freeShippingOver)}.
      </p>
    </div>
  );
}
