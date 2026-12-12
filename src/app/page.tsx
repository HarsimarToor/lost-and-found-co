import Link from "next/link";
import { FaArrowRight, FaFacebookMessenger } from "react-icons/fa6";
import Photo from "@/components/Photo";
import ProductCard from "@/components/ProductCard";
import Countdown from "@/components/Countdown";
import { Marquee, MessengerCTA, Torn } from "@/components/Sections";
import { ReviewCard, SampleBadge } from "@/components/Reviews";
import { categories, site } from "@/config/site";

export default function HomePage() {
  const bestSellers = site.products.filter((p) => p.badge === "Bestseller" || p.badge === "New").slice(0, 4);
  const lookbook = site.products.filter((p) => p.category !== "Accessories").slice(0, 6);
  const categoryCover = (c: string) => site.products.find((p) => p.category === c);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid gap-8 pt-8 pb-14 md:grid-cols-[1.2fr_1fr] md:items-end md:pt-14">
          <div className="relative z-10">
            <p className="tag -rotate-2">{site.drop.name}</p>
            <h1 className="display mt-5 text-[19vw] sm:text-[9rem] lg:text-[11rem]">
              Lost<span className="text-acid">.</span>
              <br />
              <span className="relative inline-block">
                Found
                <span className="absolute top-1/2 left-0 h-[0.12em] w-full -rotate-3 bg-flare mix-blend-screen" />
              </span>
              <span className="text-flare">.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-paper/80">{site.tagline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="btn-acid">Shop the collection <FaArrowRight /></Link>
              <a href="#drop" className="btn-ghost">Next drop</a>
            </div>
          </div>
          <div className="relative">
            <Photo
              src={site.images.hero}
              alt="Model wearing the Lost Tee and Rigged Cargo Pants on a Davao street"
              label="Hero lookbook photo"
              className="aspect-[4/5] rotate-2 border-4 border-paper"
              priority
              grayscale
            />
            <span className="tag absolute -top-3 -left-3 -rotate-6 bg-flare px-3 py-1 text-paper">Hand-distressed</span>
            <span className="absolute -right-2 -bottom-4 rotate-3 bg-paper px-4 py-2 font-mono text-xs font-bold tracking-widest text-ink uppercase">Made in Davao ✕ 2026</span>
          </div>
        </div>
      </section>

      <Marquee className="-rotate-1 border-y-2 border-ink bg-acid py-3 text-ink" items={["No two pieces the same", "Printed in Davao City", "Limited runs only", "Lost it? We found it"]} />

      {/* Categories */}
      <section className="container-page mt-24">
        <h2 className="display text-6xl sm:text-8xl">Pick your poison</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
          {categories.map((c, i) => {
            const cover = categoryCover(c);
            return (
              <Link key={c} href={`/shop?category=${c}`} className={`group relative block ${i === 0 ? "col-span-2 md:col-span-1" : ""}`}>
                <Photo src={cover?.image} alt={`${c} collection`} className="aspect-[3/4] transition group-hover:opacity-70" sizes="(max-width: 768px) 50vw, 20vw" grayscale />
                <span className="display absolute bottom-3 left-3 bg-ink px-2 pt-1 text-3xl group-hover:bg-acid group-hover:text-ink">{c}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Best sellers */}
      <section className="container-page mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display text-6xl sm:text-8xl">Most wanted</h2>
          <Link href="/shop" className="hidden items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase hover:text-acid sm:flex">Shop all <FaArrowRight /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {bestSellers.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>

      {/* Drop */}
      <section id="drop" className="mt-28 scroll-mt-28">
        <Torn className="text-paper" />
        <div className="bg-paper py-16 text-ink">
          <div className="container-page grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="tag bg-ink text-acid">Next drop</p>
              <h2 className="display mt-4 text-7xl sm:text-9xl">{site.drop.name.split(": ")[1] ?? site.drop.name}</h2>
              <p className="mt-4 max-w-md text-lg font-medium">{site.drop.blurb}</p>
              <div className="mt-8 text-paper">
                <Countdown date={site.drop.date} />
              </div>
              <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-ink text-acid hover:bg-coal">
                <FaFacebookMessenger /> Get early access on Messenger
              </a>
            </div>
            <Photo src={site.images.drop} alt="Teaser for the upcoming drop" label="Drop teaser photo" className="aspect-square -rotate-2 border-4 border-ink" grayscale />
          </div>
        </div>
        <Torn className="text-paper" flip />
      </section>

      {/* Lookbook */}
      <section className="container-page mt-24">
        <h2 className="display text-6xl sm:text-8xl">Lookbook</h2>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {lookbook.map((p, i) => (
            <Link key={p.slug} href={`/shop/${p.slug}`} className="group w-64 shrink-0 snap-start sm:w-72">
              <Photo src={p.image} alt={p.name} className={`aspect-[3/4] ${i % 2 ? "rotate-1" : "-rotate-1"} transition group-hover:rotate-0`} sizes="288px" grayscale={i % 2 === 0} />
              <p className="mt-3 font-mono text-[11px] tracking-widest uppercase group-hover:text-acid">{String(i + 1).padStart(2, "0")} / {p.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-6xl sm:text-8xl">Word on the street</h2>
          <SampleBadge />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {site.reviews.slice(0, 3).map((r) => <ReviewCard key={r.name} review={r} />)}
        </div>
        <Link href="/reviews" className="btn-ghost mt-8">All reviews</Link>
      </section>

      <MessengerCTA />
    </>
  );
}
