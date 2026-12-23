import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { MessengerCTA } from "@/components/Sections";
import { ReviewCard, Stars } from "@/components/Reviews";
import { getProduct, peso, productRating, site } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const rating = productRating(product.slug);
  const reviews = site.reviews.filter((r) => r.product === product.slug);
  const related = site.products.filter((p) => p.slug !== product.slug && (p.category === product.category || p.subcategory === product.subcategory)).slice(0, 4);

  return (
    <>
      <section className="container-page pt-8">
        <nav className="font-mono text-[11px] tracking-widest text-muted uppercase">
          <Link href="/shop" className="hover:text-acid">Shop</Link> /{" "}
          <Link href={`/shop?category=${product.category}`} className="hover:text-acid">{product.category}</Link> /{" "}
          <span className="text-paper">{product.name}</span>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Photo src={product.image} alt={product.name} label="Product photo" className="aspect-[4/5] sm:col-span-2" priority />
            <Photo src={product.image} alt={`${product.name}, close-up`} label="Detail shot" className="aspect-square" grayscale />
            <div className="flex aspect-square flex-col justify-end bg-acid p-5 text-ink">
              <p className="display text-5xl">No two alike</p>
              <p className="mt-2 text-sm font-medium">Every piece is finished by hand in our Davao studio.</p>
            </div>
          </div>

          <div className="lg:sticky lg:top-32 lg:h-fit">
            <div className="flex flex-wrap gap-2">
              {product.badge && <span className="tag">{product.badge}</span>}
              <span className="tag bg-paper">{product.category} · {product.subcategory}</span>
            </div>
            <h1 className="display mt-4 text-6xl sm:text-7xl">{product.name}</h1>
            <div className="mt-4 flex items-center gap-4">
              <p className="font-mono text-2xl font-bold">{peso(product.price)}</p>
              {product.compareAt && <p className="font-mono text-lg text-muted line-through">{peso(product.compareAt)}</p>}
              {rating && (
                <a href="#reviews" className="flex items-center gap-2 text-sm text-muted hover:text-paper">
                  <Stars rating={rating.avg} className="text-xs" /> {rating.count} {rating.count === 1 ? "review" : "reviews"}
                </a>
              )}
            </div>
            <p className="mt-5 leading-relaxed text-paper/80">{product.description}</p>

            <ProductDetail product={product} />

            <ul className="mt-8 space-y-2 border-t-2 border-line pt-6">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3 text-sm"><span className="text-acid">✕</span> {d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section id="reviews" className="container-page mt-24 scroll-mt-28">
          <h2 className="display text-5xl sm:text-6xl">What buyers say</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {reviews.map((r) => <ReviewCard key={r.name} review={r} showProduct={false} />)}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-page mt-24">
          <h2 className="display text-5xl sm:text-6xl">Pairs well with</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        </section>
      )}

      <MessengerCTA />
    </>
  );
}
