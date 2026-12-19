import Link from "next/link";
import { FaFacebookMessenger, FaArrowRight } from "react-icons/fa6";
import { site } from "@/config/site";

/** Jagged, torn-paper edge between sections. */
export function Torn({ className = "", flip }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className={`block h-5 w-full sm:h-8 ${flip ? "rotate-180" : ""} ${className}`} aria-hidden="true">
      <path
        d="M0 40V18l38 9 27-14 41 12 22-17 46 15 31-9 36 13 28-19 44 16 25-8 39 12 33-15 30 10 47-13 22 14 41-9 35 15 26-18 43 11 29-7 38 16 31-13 45 9 24-15 39 17 33-10 28 8 46-14 27 12 40-11 34 15 25-12 42 10 31-16 37 13 29-6 44 11 26-14 35 9 32-7V40z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-label={items.join(", ")}>
      <div className="marquee inline-flex" aria-hidden="true">
        {[0, 1].map((k) => (
          <span key={k} className="inline-flex">
            {row.map((t, i) => (
              <span key={i} className="mx-6 inline-flex items-center gap-6 font-mono text-xs font-bold tracking-[0.2em] uppercase">
                {t} <span className="text-flare">✕</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="container-page pt-12 pb-10 sm:pt-16">
      <p className="tag">{kicker}</p>
      <h1 className="display mt-4 text-6xl sm:text-8xl">{title}</h1>
      {intro && <p className="mt-5 max-w-xl text-muted">{intro}</p>}
    </section>
  );
}

export function MessengerCTA() {
  return (
    <section className="mt-28">
      <Torn className="text-acid" />
      <div className="bg-acid py-16 text-ink">
        <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="display text-5xl sm:text-7xl">Can't find your size?</h2>
            <p className="mt-3 max-w-md font-medium">Message us. We restock, take pre-orders and answer sizing questions fast.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-acid hover:bg-coal">
              <FaFacebookMessenger /> Message us
            </a>
            <Link href="/size-guide" className="btn border-2 border-ink hover:bg-ink hover:text-acid">
              Size guide <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Simmerly Web logo, used for the "built by" credit.
 * tone="light" is the cream logo for dark backgrounds, tone="dark" the ink logo for light ones.
 * Links to the agency site once site.agency.url is set.
 */
export function AgencyCredit({ tone, className = "h-4" }: { tone: "light" | "dark"; className?: string }) {
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tone === "light" ? "/brand/simmerly-web-light.webp" : "/brand/simmerly-web-dark.webp"}
      alt={site.agency.name}
      width={335}
      height={64}
      className={`inline-block w-auto align-middle ${className}`}
    />
  );
  if (!site.agency.url) return logo;
  return (
    <a href={site.agency.url} target="_blank" rel="noopener" className="inline-flex align-middle">
      {logo}
    </a>
  );
}

export function DemoRibbon() {
  if (!site.isDemo) return null;
  return (
    <div className="bg-paper py-1.5 text-center font-mono text-[10px] font-bold tracking-widest text-ink uppercase">
      Demo site for a fictional brand. Built by <AgencyCredit tone="dark" className="ml-1 h-3" />
    </div>
  );
}
