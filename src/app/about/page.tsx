import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import Photo from "@/components/Photo";
import { Marquee, MessengerCTA, PageHeader } from "@/components/Sections";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Lost and Found Co., a streetwear label designed and printed in Davao City.",
};

const values = [
  { n: "01", title: "Made here", text: "Designed, printed and distressed in our Poblacion studio. We work with local cut-and-sew shops in Davao." },
  { n: "02", title: "Made few", text: "Every drop is a limited run. We'd rather sell out than sit on dead stock." },
  { n: "03", title: "Made rough", text: "Each piece is ripped and washed by hand, so yours will never look exactly like anyone else's." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader kicker="About" title="Built from what got left behind" />

      <section className="container-page grid items-center gap-12 md:grid-cols-2">
        <div className="relative">
          <Photo src={site.images.about} alt="The founder screen-printing in the studio" label="Founder or studio photo" className="aspect-[4/5] -rotate-2 border-4 border-paper" grayscale />
          <span className="tag absolute -right-3 -bottom-3 rotate-3 bg-flare px-3 py-1 text-paper">Est. 2024 · Davao City</span>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-paper/85">
          <p>
            Lost and Found started in a dorm room with a thrifted screen-printing kit and a box of shirts nobody wanted. We ripped them up, printed over them, and wore them to gigs around Davao.
          </p>
          <p>People kept asking where they were from. So we made more, then a few more, and now every drop sells out in days.</p>
          <p className="font-bold text-paper">We make clothes for the ones who never fit the mold. If you've ever felt a little lost, you've found your people.</p>
          <Link href="/shop" className="btn-acid">Shop the collection <FaArrowRight /></Link>
        </div>
      </section>

      <Marquee className="mt-24 rotate-1 bg-paper py-3 text-ink" items={["Lost", "Found", "Lost", "Found"]} />

      <section className="container-page mt-24 grid gap-4 md:grid-cols-3">
        {values.map((v) => (
          <div key={v.n} className="border-2 border-line p-7 transition hover:border-acid">
            <p className="display text-7xl text-acid">{v.n}</p>
            <h2 className="display mt-4 text-4xl">{v.title}</h2>
            <p className="mt-2 text-sm text-muted">{v.text}</p>
          </div>
        ))}
      </section>

      <MessengerCTA />
    </>
  );
}
