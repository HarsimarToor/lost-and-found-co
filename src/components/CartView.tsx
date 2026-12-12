"use client";

import Link from "next/link";
import { useState } from "react";
import { FaMinus, FaPlus, FaTrash, FaCircleCheck, FaQrcode, FaFacebookMessenger, FaArrowRight } from "react-icons/fa6";
import Photo from "./Photo";
import { useCart } from "./Cart";
import { getProduct, peso, site } from "@/config/site";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
type Status = "idle" | "sending" | "sent" | "error";

export default function CartView() {
  const { lines, subtotal, setQty, remove, clear } = useCart();
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [area, setArea] = useState(site.shipping[0].area);
  const [payment, setPayment] = useState(site.payments[0].id);
  const [status, setStatus] = useState<Status>("idle");
  const [orderNo, setOrderNo] = useState("");

  const zone = site.shipping.find((s) => s.area === area) ?? site.shipping[0];
  const freeShip = subtotal >= site.freeShippingOver;
  const shipping = method === "pickup" || freeShip ? 0 : zone.fee;
  const total = subtotal + shipping;
  const codAllowed = method === "pickup" || area === "Davao City";
  const activePayment = !codAllowed && payment === "cod" ? "gcash" : payment;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    const no = "LF-" + Math.floor(1000 + Math.random() * 9000);
    data.append("order_no", no);
    data.append(
      "items",
      lines.map((l) => `${getProduct(l.slug)?.name} (${l.color}, ${l.size}) x${l.qty}`).join("; ")
    );
    data.append("subtotal", peso(subtotal));
    data.append("shipping", peso(shipping));
    data.append("total", peso(total));

    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error();
      } else {
        await new Promise((r) => setTimeout(r, 800));
      }
      setOrderNo(no);
      setStatus("sent");
      clear();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="mx-auto max-w-xl border-2 border-acid p-10 text-center">
        <FaCircleCheck className="mx-auto h-14 w-14 text-acid" />
        <h2 className="display mt-5 text-5xl">Order received</h2>
        <p className="mt-2 font-mono text-sm tracking-widest text-acid">#{orderNo}</p>
        <p className="mt-4 text-muted">
          We'll check your payment and confirm on Messenger or by text within the day.
          {!ENDPOINT && " (Demo mode: no order was actually sent.)"}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={site.contact.messenger} target="_blank" rel="noopener noreferrer" className="btn-ghost"><FaFacebookMessenger /> Message us</a>
          <Link href="/shop" className="btn-acid">Keep shopping</Link>
        </div>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="border-2 border-dashed border-line py-24 text-center">
        <p className="display text-6xl">Your cart is empty</p>
        <p className="mt-3 text-muted">Nothing lost here yet. Go find something.</p>
        <Link href="/shop" className="btn-acid mt-8">Shop the collection <FaArrowRight /></Link>
      </div>
    );
  }

  const radio = (active: boolean) =>
    `flex cursor-pointer items-start gap-3 border-2 p-4 transition ${active ? "border-acid bg-acid/5" : "border-line hover:border-paper"}`;

  return (
    <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-[1fr_400px]">
      <div className="space-y-10">
        {/* Items */}
        <section>
          <h2 className="display text-4xl">01 / Your pieces</h2>
          <ul className="mt-5 divide-y-2 divide-line border-y-2 border-line">
            {lines.map((l, i) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              return (
                <li key={`${l.slug}-${l.color}-${l.size}`} className="flex gap-4 py-5">
                  <Link href={`/shop/${p.slug}`} className="w-24 shrink-0">
                    <Photo src={p.image} alt={p.name} className="aspect-[4/5]" sizes="96px" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link href={`/shop/${p.slug}`} className="font-bold hover:text-acid">{p.name}</Link>
                        <p className="mt-1 font-mono text-[11px] tracking-widest text-muted uppercase">{l.color} · {l.size}</p>
                      </div>
                      <p className="font-mono font-bold">{peso(p.price * l.qty)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border-2 border-line">
                        <button type="button" onClick={() => setQty(i, l.qty - 1)} className="flex h-9 w-9 items-center justify-center hover:text-acid" aria-label="Decrease"><FaMinus className="h-3 w-3" /></button>
                        <span className="w-7 text-center font-mono text-sm font-bold">{l.qty}</span>
                        <button type="button" onClick={() => setQty(i, Math.min(p.stock, l.qty + 1))} className="flex h-9 w-9 items-center justify-center hover:text-acid" aria-label="Increase"><FaPlus className="h-3 w-3" /></button>
                      </div>
                      <button type="button" onClick={() => remove(i)} className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-muted uppercase hover:text-flare"><FaTrash /> Remove</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Details */}
        <section>
          <h2 className="display text-4xl">02 / Your details</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input name="name" required placeholder="Full name" className="field" autoComplete="name" />
            <input name="mobile" required type="tel" placeholder="Mobile number (09XX…)" pattern="[0-9+ ]{10,15}" className="field" autoComplete="tel" />
            <input name="facebook" placeholder="Facebook or Instagram name (optional)" className="field sm:col-span-2" />
          </div>
        </section>

        {/* Delivery */}
        <section>
          <h2 className="display text-4xl">03 / Delivery</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className={radio(method === "delivery")}>
              <input type="radio" name="method" value="delivery" checked={method === "delivery"} onChange={() => setMethod("delivery")} className="mt-1 accent-[var(--color-acid)]" />
              <span><span className="block font-bold">Deliver to me</span><span className="text-sm text-muted">Nationwide via courier</span></span>
            </label>
            <label className={radio(method === "pickup")}>
              <input type="radio" name="method" value="pickup" checked={method === "pickup"} onChange={() => setMethod("pickup")} className="mt-1 accent-[var(--color-acid)]" />
              <span><span className="block font-bold">Studio pickup</span><span className="text-sm text-muted">Free · Poblacion, Davao</span></span>
            </label>
          </div>
          {method === "delivery" ? (
            <div className="mt-4 grid gap-4">
              <select name="area" value={area} onChange={(e) => setArea(e.target.value)} className="field">
                {site.shipping.map((s) => (
                  <option key={s.area} value={s.area}>{s.area}: {peso(s.fee)} · {s.eta}</option>
                ))}
              </select>
              <textarea name="address" required rows={3} placeholder="House no., street, barangay, city, landmark" className="field resize-none" />
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted">{site.contact.pickup}</p>
          )}
        </section>

        {/* Payment */}
        <section>
          <h2 className="display text-4xl">04 / Payment</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {site.payments.map((p) => {
              const disabled = p.id === "cod" && !codAllowed;
              return (
                <label key={p.id} className={`${radio(activePayment === p.id)} ${disabled ? "pointer-events-none opacity-40" : ""}`}>
                  <input type="radio" name="payment" value={p.name} checked={activePayment === p.id} disabled={disabled} onChange={() => setPayment(p.id)} className="mt-1 accent-[var(--color-acid)]" />
                  <span><span className="block font-bold">{p.name}</span><span className="text-xs text-muted">{p.note}</span></span>
                </label>
              );
            })}
          </div>
          {activePayment !== "cod" && (
            <div className="mt-4 flex flex-col gap-5 border-2 border-line p-5 sm:flex-row sm:items-center">
              <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center bg-paper text-ink">
                <FaQrcode className="h-16 w-16" />
                <span className="mt-2 font-mono text-[9px] font-bold tracking-widest uppercase">{activePayment === "gcash" ? "GCash" : "Maya"} QR here</span>
              </div>
              <div className="flex-1">
                <p className="font-bold">Send {peso(total)} to our {activePayment === "gcash" ? "GCash" : "Maya"}</p>
                <p className="mt-1 text-sm text-muted">Scan the QR, pay the exact total, then upload a screenshot of your receipt.</p>
                <input name="proof" type="file" accept="image/*" required className="mt-3 block w-full text-sm text-muted file:mr-3 file:border-0 file:bg-acid file:px-4 file:py-2 file:font-mono file:text-xs file:font-bold file:tracking-widest file:text-ink file:uppercase" />
              </div>
            </div>
          )}
          <textarea name="notes" rows={2} placeholder="Notes for us (optional)" className="field mt-4 resize-none" />
        </section>
      </div>

      {/* Summary */}
      <aside className="h-fit border-2 border-paper p-6 lg:sticky lg:top-32">
        <h2 className="display text-4xl">Summary</h2>
        <dl className="mt-5 space-y-3 font-mono text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{peso(subtotal)}</dd></div>
          <div className="flex justify-between">
            <dt className="text-muted">Shipping</dt>
            <dd>{method === "pickup" ? "Free (pickup)" : freeShip ? "Free" : peso(shipping)}</dd>
          </div>
          {!freeShip && method === "delivery" && (
            <p className="text-[11px] text-acid">Add {peso(site.freeShippingOver - subtotal)} more for free shipping.</p>
          )}
          <div className="flex justify-between border-t-2 border-line pt-3 text-lg font-bold"><dt>Total</dt><dd>{peso(total)}</dd></div>
        </dl>
        {status === "error" && <p className="mt-4 text-sm text-flare">Couldn't send your order. Please message us on Messenger.</p>}
        <button type="submit" disabled={status === "sending"} className="btn-acid mt-6 w-full disabled:opacity-60">
          {status === "sending" ? "Placing order…" : `Place order · ${peso(total)}`}
        </button>
        <p className="mt-4 text-xs leading-relaxed text-muted">We confirm every order on Messenger or by text before shipping.</p>
      </aside>
    </form>
  );
}
