import Link from "next/link";
import Photo from "./Photo";
import { type Product, peso } from "@/config/site";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const soldOut = product.stock === 0;
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative">
        <Photo
          src={product.image}
          alt={product.name}
          label={product.subcategory}
          className={`aspect-[4/5] transition duration-300 group-hover:-rotate-1 ${soldOut ? "opacity-50" : ""}`}
          sizes="(max-width: 640px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {soldOut ? (
            <span className="tag bg-flare text-paper">Sold out</span>
          ) : (
            product.badge && <span className={`tag ${product.badge === "Low stock" ? "bg-flare text-paper" : ""}`} style={{ transform: `rotate(${index % 2 ? 2 : -2}deg)` }}>{product.badge}</span>
          )}
          {product.compareAt && !soldOut && <span className="tag bg-paper">Sale</span>}
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-widest text-muted uppercase">{product.category} · {product.subcategory}</p>
          <h3 className="mt-1 font-bold leading-tight group-hover:text-acid">{product.name}</h3>
        </div>
        <div className="shrink-0 text-right font-mono text-sm">
          <p className="font-bold">{peso(product.price)}</p>
          {product.compareAt && <p className="text-xs text-muted line-through">{peso(product.compareAt)}</p>}
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        {product.colors.map((c) => (
          <span key={c.name} title={c.name} className="h-3 w-3 ring-1 ring-paper/30" style={{ background: c.hex }} />
        ))}
      </div>
    </Link>
  );
}
