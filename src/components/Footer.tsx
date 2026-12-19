import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok, FaFacebookMessenger } from "react-icons/fa6";
import { photoCredits, unsplashHome, unsplashProfile } from "@/config/photos";
import { nav, secondaryNav, site } from "@/config/site";
import { AgencyCredit } from "./Sections";

export default function Footer() {
  return (
    <footer className="border-t-2 border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="display text-6xl sm:text-8xl">
            Lost<span className="text-acid">&amp;</span>
            <br />
            Found<span className="text-flare">.</span>
          </p>
          <p className="mt-5 max-w-sm text-sm text-muted">{site.tagline}</p>
          <div className="mt-6 flex gap-2">
            {[
              { href: site.contact.instagram, icon: FaInstagram, label: "Instagram" },
              { href: site.contact.tiktok, icon: FaTiktok, label: "TikTok" },
              { href: site.contact.facebook, icon: FaFacebook, label: "Facebook" },
              { href: site.contact.messenger, icon: FaFacebookMessenger, label: "Messenger" },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center border-2 border-line transition hover:border-acid hover:text-acid">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono text-xs font-bold tracking-widest text-acid uppercase">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}><Link href={item.href} className="hover:text-acid">{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs font-bold tracking-widest text-acid uppercase">Info</p>
          <ul className="mt-4 space-y-2 text-sm">
            {secondaryNav.map((item) => (
              <li key={item.href}><Link href={item.href} className="hover:text-acid">{item.label}</Link></li>
            ))}
            <li><Link href="/cart" className="hover:text-acid">Cart</Link></li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-muted">{site.contact.pickup}</p>
        </div>
      </div>
      <div className="border-t-2 border-line">
        <div className="container-page flex flex-col gap-2 py-5 font-mono text-[10px] tracking-widest text-muted uppercase sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · Made in Davao</p>
          {site.isDemo && (
            <p className="flex flex-wrap items-center gap-1.5">
              Demo by <AgencyCredit tone="light" className="h-3" /> · fictional brand
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-4 text-[11px] leading-relaxed text-muted">
          Photos from{" "}
          <a href={unsplashHome} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Unsplash</a> by{" "}
          {photoCredits.map((c, i) => (
            <span key={c.username}>
              <a href={unsplashProfile(c.username)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.name}</a>
              {i < photoCredits.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
