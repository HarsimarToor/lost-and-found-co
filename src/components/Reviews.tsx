import Link from "next/link";
import { FaStar, FaRegStar } from "react-icons/fa6";
import { type Review, site, getProduct } from "@/config/site";

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 text-star ${className}`} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (i <= Math.round(rating) ? <FaStar key={i} /> : <FaRegStar key={i} />))}
    </span>
  );
}

export function ReviewCard({ review, showProduct = true }: { review: Review; showProduct?: boolean }) {
  const product = getProduct(review.product);
  return (
    <figure className="flex h-full flex-col border-2 border-line bg-coal p-6 transition hover:border-paper">
      <div className="flex items-center justify-between">
        <Stars rating={review.rating} className="text-sm" />
        <span className="font-mono text-[10px] tracking-widest text-muted uppercase">via {review.source}</span>
      </div>
      <blockquote className="mt-4 flex-1 text-lg leading-snug font-medium">“{review.text}”</blockquote>
      <figcaption className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
        <span>
          <span className="block font-bold">{review.name}</span>
          <span className="block font-mono text-[10px] tracking-widest text-muted uppercase">{review.date}</span>
        </span>
        {showProduct && product && (
          <Link href={`/shop/${product.slug}`} className="text-right font-mono text-[10px] tracking-widest text-acid uppercase hover:underline">
            {product.name} →
          </Link>
        )}
      </figcaption>
    </figure>
  );
}

export const averageRating = () => site.reviews.reduce((s, r) => s + r.rating, 0) / site.reviews.length;

export function SampleBadge() {
  if (!site.isDemo) return null;
  return <span className="tag bg-paper">Sample reviews for demo purposes</span>;
}
