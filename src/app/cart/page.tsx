import type { Metadata } from "next";
import CartView from "@/components/CartView";
import { PageHeader } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Cart & Checkout",
  description: "Review your cart and place your order. Pay by GCash, Maya or cash on delivery in Davao City.",
};

export default function CartPage() {
  return (
    <div className="pb-28">
      <PageHeader kicker="Checkout" title="Your cart" />
      <section className="container-page">
        <CartView />
      </section>
    </div>
  );
}
