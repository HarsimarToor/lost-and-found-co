import type { Metadata } from "next";
import ShopGrid from "@/components/ShopGrid";
import { MessengerCTA, PageHeader } from "@/components/Sections";
import { categories, type Category } from "@/config/site";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop Lost and Found Co. streetwear: tees, hoodies, cargos and accessories for men, women and kids.",
};

type Props = { searchParams: Promise<{ category?: string }> };

export default async function ShopPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const initial = categories.includes(category as Category) ? (category as Category) : undefined;

  return (
    <>
      <PageHeader kicker="Shop" title={initial ?? "Everything"} intro="Limited runs, hand-finished in Davao. When a piece sells out, it might not come back." />
      <section className="container-page">
        {/* key resets the filters when the category in the URL changes */}
        <ShopGrid key={initial ?? "all"} initialCategory={initial} />
      </section>
      <MessengerCTA />
    </>
  );
}
