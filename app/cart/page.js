"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/components/CartProvider";
import BottomNav from "@/components/BottomNav";
import { naira, tintFor } from "@/lib/format";
import { FREE_DELIVERY_FROM } from "@/lib/checkout";

export default function CartPage() {
  const { lines, subtotal, setQty } = useCart();
  const toFree = Math.max(0, FREE_DELIVERY_FROM - subtotal);
  const progress = Math.min(1, subtotal / FREE_DELIVERY_FROM);

  return (
    <main className="relative flex h-full flex-col">
      <header className="px-6 pt-6">
        <h1 className="font-serif text-3xl font-medium">Your bag</h1>
        <p className="mt-1 text-xs text-muted">{lines.length ? `${lines.reduce((n, l) => n + l.qty, 0)} item(s)` : "Nothing here yet"}</p>
      </header>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 pb-28 text-center">
          <p className="font-serif text-2xl">Your bag is empty</p>
          <p className="mt-2 text-sm text-muted">Find a scent that feels like you.</p>
          <Link href="/home" className="mt-6 rounded-full bg-ink px-6 py-3 text-sm text-ivory">Start shopping</Link>
        </div>
      ) : (
        <>
          <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-4 pt-4">
            {/* free delivery meter */}
            <div className="rounded-2xl bg-white p-4">
              <p className="text-xs text-muted">
                {toFree > 0 ? <>Add <span className="text-gold-deep">{naira(toFree)}</span> more for free delivery</> : <span className="text-gold-deep">You&apos;ve unlocked free delivery ✓</span>}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                <motion.div className="h-full rounded-full bg-gold" initial={false} animate={{ width: `${progress * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <motion.li
                    key={l.slug + l.size}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -60, height: 0, marginTop: 0 }}
                    className="flex items-center gap-3 overflow-hidden rounded-[22px] border border-line bg-white p-3"
                  >
                    <div className="relative h-20 w-20 shrink-0 rounded-2xl" style={{ background: tintFor(l.slug) }}>
                      <Image src={l.product.image} alt="" fill sizes="80px" className="object-contain p-2" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-lg font-medium leading-tight">{l.product.name}</p>
                      <p className="text-[11px] text-muted">{l.product.brand}{l.size ? ` · ${l.size}` : ""}</p>
                      <p className="mt-1 text-sm text-gold-deep">{naira(l.product.price * l.qty)}</p>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-full border border-line p-1">
                      <button type="button" onClick={() => setQty(l.slug, l.size, l.qty + 1)} aria-label="Increase" className="grid h-7 w-7 place-items-center rounded-full bg-ink text-ivory">+</button>
                      <span className="text-xs">{l.qty}</span>
                      <button type="button" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label={l.qty === 1 ? "Remove" : "Decrease"} className="grid h-7 w-7 place-items-center rounded-full">{l.qty === 1 ? "×" : "−"}</button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          <footer className="border-t border-line bg-ivory px-6 pb-24 pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted">Subtotal</span>
              <span className="font-serif text-2xl font-medium">{naira(subtotal)}</span>
            </div>
            <Link href="/checkout" className="mt-3 block rounded-full bg-gold py-4 text-center text-sm text-white transition-transform active:scale-[0.98]">
              Checkout
            </Link>
          </footer>
        </>
      )}

      <BottomNav />
    </main>
  );
}
