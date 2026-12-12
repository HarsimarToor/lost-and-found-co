import type { Metadata } from "next";
import { FaPenToSquare, FaFacebookMessenger } from "react-icons/fa6";
import { MessengerCTA, PageHeader } from "@/components/Sections";
import { ReviewCard, Stars, averageRating, SampleBadge } from "@/components/Reviews";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Customer reviews of Lost and Found Co. streetwear.",
};

export default function ReviewsPage() {
  const avg = averageRating();

  return (
    <>
      <PageHeader kicker="Reviews" title="Word on the street" />

      <section className="container-page">
        <div className="flex flex-col gap-6 border-2 border-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <p className="display text-8xl text-acid">{avg.toFixed(1)}</p>
            <div>
              <Stars rating={avg} />
              <p className="mt-2 font-mono text-[11px] tracking-widest text-muted uppercase">{site.reviews.length} reviews · Facebook, Instagram, Google</p>
              <div className="mt-3"><SampleBadge /></div>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.contact.facebook} target="_blank" rel="noopener noreferrer" className="btn-acid"><FaPenToSquare /> Leave a review</a>
            <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn-ghost"><FaFacebookMessenger /> Send us a photo</a>
          </div>
        </div>

        <div className="mt-10 columns-1 gap-4 space-y-4 md:columns-2 lg:columns-3">
          {site.reviews.map((r) => (
            <div key={r.name} className="break-inside-avoid"><ReviewCard review={r} /></div>
          ))}
        </div>
      </section>

      <MessengerCTA />
    </>
  );
}
