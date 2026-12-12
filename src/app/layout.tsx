import type { Metadata } from "next";
import { Anton, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MessengerButton from "@/components/MessengerButton";
import { CartProvider } from "@/components/Cart";
import { DemoRibbon } from "@/components/Sections";
import { site } from "@/config/site";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono-face", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Streetwear from Davao City`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website", locale: "en_PH" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${grotesk.variable} ${mono.variable}`}>
      <body>
        <CartProvider>
          <DemoRibbon />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MessengerButton />
        </CartProvider>
      </body>
    </html>
  );
}
