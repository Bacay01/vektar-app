"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useCart } from "@/components/CartProvider";
import MorphButton from "@/components/MorphButton";
import { naira } from "@/lib/format";
import { deliveryOptions, paymentOptions, deliveryFee } from "@/lib/checkout";

function Radio({ checked }) {
  return (
    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${checked ? "border-gold" : "border-line"}`}>
      {checked && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-2.5 w-2.5 rounded-full bg-gold" />}
    </span>
  );
}

export default function Checkout() {
  const router = useRouter();
  const { lines, subtotal, clear } = useCart();
  const [delivery, setDelivery] = useState("pickup");
  const [payment, setPayment] = useState("card");
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");

  const fee = deliveryFee(delivery, subtotal);
  const total = subtotal + fee;
  const needsAddress = delivery !== "pickup";

  function validate() {
    if (!lines.length) {
      setError("Your bag is empty.");
      return false;
    }
    if (!form.name.trim() || form.phone.replace(/\D/g, "").length < 10 || (needsAddress && !form.address.trim())) {
      setError(needsAddress ? "Add your name, phone number and delivery address." : "Add your name and phone number.");
      return false;
    }
    setError("");
    return true;
  }

  function placeOrder() {
    const order = {
      id: "AM" + Math.floor(100000 + Math.random() * 900000),
      items: lines.map((l) => ({ slug: l.slug, name: l.product.name, image: l.product.image, qty: l.qty })),
      total,
      delivery: deliveryOptions.find((o) => o.id === delivery),
      payment: paymentOptions.find((o) => o.id === payment).label,
      name: form.name.trim().split(" ")[0],
    };
    try {
      sessionStorage.setItem("ambrelle-last-order", JSON.stringify(order));
    } catch {}
    clear();
    router.push("/order-placed");
  }

  const field = "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-gold";
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <main className="flex h-full flex-col">
      <header className="flex items-center gap-4 px-6 pt-6">
        <Link href="/cart" aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full border border-line text-lg">←</Link>
        <h1 className="font-serif text-3xl font-medium">Checkout</h1>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-6 pt-5">
        <section>
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted">Delivery</h2>
          <div className="mt-3 space-y-2">
            {deliveryOptions.map((o) => {
              const f = deliveryFee(o.id, subtotal);
              return (
                <button key={o.id} type="button" onClick={() => setDelivery(o.id)} className={`flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left transition-colors ${delivery === o.id ? "border-gold" : "border-line"}`}>
                  <Radio checked={delivery === o.id} />
                  <span className="flex-1">
                    <span className="block text-sm">{o.label}</span>
                    <span className="block text-[11px] text-muted">{o.eta}</span>
                  </span>
                  <span className="text-xs text-gold-deep">{f === 0 ? "Free" : naira(f)}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-6 space-y-3">
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted">Your details</h2>
          <input className={field} placeholder="Full name" autoComplete="name" value={form.name} onChange={set("name")} />
          <input className={field} placeholder="Phone number" type="tel" inputMode="numeric" autoComplete="tel" value={form.phone} onChange={set("phone")} />
          {needsAddress && (
            <motion.textarea initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className={`${field} resize-none`} rows={3} placeholder="Delivery address" autoComplete="street-address" value={form.address} onChange={set("address")} />
          )}
        </section>

        <section className="mt-6">
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted">Payment</h2>
          <div className="mt-3 space-y-2">
            {paymentOptions.map((o) => (
              <button key={o.id} type="button" onClick={() => setPayment(o.id)} className={`flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left transition-colors ${payment === o.id ? "border-gold" : "border-line"}`}>
                <Radio checked={payment === o.id} />
                <span>
                  <span className="block text-sm">{o.label}</span>
                  <span className="block text-[11px] text-muted">{o.note}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-muted">Demo only — no payment is taken.</p>
        </section>

        <section className="mt-6 space-y-2 rounded-2xl bg-white p-4 text-sm">
          <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{naira(subtotal)}</span></div>
          <div className="flex justify-between"><span className="text-muted">Delivery</span><span>{fee === 0 ? "Free" : naira(fee)}</span></div>
          <div className="flex justify-between border-t border-line pt-2 font-serif text-xl"><span>Total</span><span>{naira(total)}</span></div>
        </section>
      </div>

      <footer className="border-t border-line bg-ivory px-6 pb-6 pt-4">
        {error && <p className="mb-2 text-center text-xs text-red-700">{error}</p>}
        <MorphButton tone="gold" delay={1300} onBefore={validate} onDone={placeOrder}>
          Place order · {naira(total)}
        </MorphButton>
      </footer>
    </main>
  );
}
