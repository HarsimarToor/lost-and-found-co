import type { Metadata } from "next";
import { MessengerCTA, PageHeader } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Size charts for Lost and Found Co. tops, bottoms, women's pieces and kids' sizes.",
};

const tables = [
  { id: "tops", title: "Tops & Outerwear", data: site.sizeGuide.tops },
  { id: "bottoms", title: "Bottoms", data: site.sizeGuide.bottoms },
  { id: "women", title: "Women", data: site.sizeGuide.women },
  { id: "kids", title: "Kids", data: site.sizeGuide.kids },
];

const tips = [
  { n: "01", title: "Chest", text: "Measure around the fullest part of your chest, under your arms." },
  { n: "02", title: "Waist", text: "Measure around your natural waistline, above the belly button." },
  { n: "03", title: "Length", text: "Lay your favorite tee flat and measure from the shoulder to the hem." },
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader kicker="Fit" title="Size guide" intro="All measurements are of the garment laid flat, in inches unless noted. Between sizes? Message us your height and weight." />

      <nav className="container-page flex flex-wrap gap-2">
        {tables.map((t) => (
          <a key={t.id} href={`#${t.id}`} className="border-2 border-line px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase hover:border-acid hover:text-acid">{t.title}</a>
        ))}
      </nav>

      <div className="container-page mt-12 space-y-16">
        {tables.map((t) => (
          <section key={t.id} id={t.id} className="scroll-mt-32">
            <h2 className="display text-5xl">{t.title}</h2>
            <p className="mt-2 text-sm text-muted">{t.data.note}</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[480px] border-2 border-line font-mono text-sm">
                <thead className="bg-paper text-ink">
                  <tr>
                    {t.data.headers.map((h) => <th key={h} className="px-4 py-3 text-left text-[11px] tracking-widest uppercase">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {t.data.rows.map((row) => (
                    <tr key={row[0]} className="border-t-2 border-line hover:bg-coal">
                      {row.map((cell, i) => (
                        <td key={i} className={`px-4 py-3 ${i === 0 ? "font-bold text-acid" : "text-right sm:text-left"}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <section className="container-page mt-20">
        <h2 className="display text-5xl">How to measure</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tips.map((t) => (
            <div key={t.n} className="border-2 border-line p-6">
              <p className="display text-6xl text-acid">{t.n}</p>
              <p className="mt-3 font-bold">{t.title}</p>
              <p className="mt-1 text-sm text-muted">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <MessengerCTA />
    </>
  );
}
