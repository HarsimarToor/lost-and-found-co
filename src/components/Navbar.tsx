"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBagShopping, FaBars, FaXmark } from "react-icons/fa6";
import { nav, secondaryNav, site } from "@/config/site";
import { useCart } from "./Cart";
import { Marquee } from "./Sections";

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur">
      <Marquee
        className="bg-flare py-1.5 text-ink"
        items={[`Free shipping over ₱${site.freeShippingOver.toLocaleString()}`, site.drop.name + " drops soon", "Same-day delivery in Davao", "GCash · Maya · COD"]}
      />
      <div className="container-page flex h-16 items-center justify-between border-b-2 border-line">
        <Link href="/" className="glitch display text-2xl sm:text-3xl" onClick={() => setOpen(false)}>
          Lost<span className="text-acid">&amp;</span>Found<span className="text-flare">.</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="font-mono text-xs font-bold tracking-widest uppercase transition hover:text-acid">
              {item.label}
            </Link>
          ))}
          <span className="h-4 w-px bg-line" />
          {secondaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="font-mono text-xs tracking-widest text-muted uppercase transition hover:text-paper">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/cart" className="relative flex h-11 w-11 items-center justify-center border-2 border-line transition hover:border-acid" aria-label={`Cart, ${count} items`}>
            <FaBagShopping />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center bg-acid px-1 font-mono text-[10px] font-bold text-ink">{count}</span>
            )}
          </Link>
          <button className="flex h-11 w-11 items-center justify-center border-2 border-line lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-page flex flex-col border-b-2 border-line py-4 lg:hidden">
          {[...nav, ...secondaryNav].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="display py-2 text-4xl hover:text-acid">
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
