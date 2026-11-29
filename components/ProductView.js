"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { getProduct } from "@/lib/products";
import { categoryLabels, naira } from "@/lib/format";
import { useCart } from "@/components/CartProvider";
import ComboCard from "@/components/ComboCard";
import { SHOW_PLACEHOLDERS, reviewFor, combosFor } from "@/lib/content";

export default function ProductView({ slug }) {
  const router = useRouter();
  const product = getProduct(slug);
  const { add } = useCart();
  const review = reviewFor(slug);
  const productCombos = combosFor(slug);

  const [size, setSize] = useState(product?.sizes[0] ?? null);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <main className="grid h-full place-items-center p-8 text-center">
        <div>
          <p className="font-serif text-3xl">Scent not found</p>
          <Link href="/home" className="mt-4 inline-block text-sm text-gold-deep">Back to shop</Link>
        </div>
      </main>
    );
  }

  const total = product.price * qty;

  function addToBag() {
    add(product.slug, qty, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function buyNow() {
    add(product.slug, qty, size);
    router.push("/cart");
  }

  return (
    <main className="relative flex h-full flex-col">
      <div className="no-scrollbar flex-1 overflow-y-auto pb-6">
        {/* curved gold header with floating bottle */}
        <section className="relative h-[52svh] max-h-[440px] overflow-hidden rounded-b-[56px] bg-linear-to-b from-[#e8dcc6] to-[#d9c6a4]">
          <span aria-hidden="true" className="absolute -left-10 top-24 h-2 w-44 -rotate-[52deg] rounded-full bg-ivory/40" />
          <span aria-hidden="true" className="absolute -right-8 bottom-24 h-2 w-40 -rotate-[52deg] rounded-full bg-ivory/30" />

          <div className="relative z-10 flex items-center justify-between px-6 pt-6">
            <button type="button" onClick={() => router.back()} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full bg-ivory/80 text-lg">
              ←
            </button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.8 }}
              onClick={() => setLiked(!liked)}
              aria-pressed={liked}
              aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
              className={`grid h-10 w-10 place-items-center rounded-full bg-ivory/80 text-lg ${liked ? "text-red-700" : "text-ink"}`}
            >
              {liked ? "♥" : "♡"}
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-8 bottom-6 top-16"
          >
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="relative h-full w-full">
              <Image src={product.image} alt={`${product.brand} ${product.name}`} fill priority sizes="330px" className="object-contain drop-shadow-xl" />
            </motion.div>
          </motion.div>
        </section>

        {/* details */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="px-7 pt-7">
          <div className="flex items-center gap-2">
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted">{product.brand}</p>
            <span className="h-1 w-1 rounded-full bg-line" />
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold-deep">{categoryLabels[product.category]}</p>
          </div>
          <h1 className="mt-2 font-serif text-[34px] font-medium leading-[1.05]">{product.name}</h1>

          {product.badge && (
            <span className="mt-3 inline-block rounded-full bg-gold/15 px-3 py-1 text-[11px] text-gold-deep">{product.badge}</span>
          )}

          {product.sizes.length > 0 && (
            <div className="mt-6">
              <p className="text-xs text-muted">Size</p>
              <div className="mt-2 flex gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => setSize(s)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${size === s ? "border-ink bg-ink text-ivory" : "border-line"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.note && (
            <p className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm text-muted">
              <span className="text-gold-deep">Tip · </span>
              {product.note}
            </p>
          )}


          {/* Vektar's take */}
          {review ? (
            <div className="mt-6 rounded-[22px] border border-gold/40 bg-white p-4">
              <p className="text-[10px] uppercase tracking-[0.25em] text-gold-deep">Vektar&apos;s take</p>
              <p className="mt-2 font-serif text-lg leading-snug">“{review.verdict}”</p>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {review.longevity && (<div><dt className="text-muted">Lasts</dt><dd>{review.longevity}</dd></div>)}
                {review.wearWhen && (<div><dt className="text-muted">Wear it</dt><dd>{review.wearWhen}</dd></div>)}
              </dl>
              {review.tiktok && (
                <a href={review.tiktok} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-gold-deep underline underline-offset-4">Watch her review ↗</a>
              )}
            </div>
          ) : SHOW_PLACEHOLDERS ? (
            <div className="mt-6 rounded-[22px] border border-dashed border-line p-4 text-xs text-muted">Vektar&apos;s take — her review of this scent goes here (lib/content.js)</div>
          ) : null}

          {/* layering combos */}
          {productCombos.length > 0 ? (
            <div className="mt-6">
              <p className="text-xs text-muted">Layer it with</p>
              <div className="mt-2 space-y-3">
                {productCombos.map((c) => (<ComboCard key={c.id} combo={c} />))}
              </div>
            </div>
          ) : SHOW_PLACEHOLDERS ? (
            <div className="mt-3 rounded-[22px] border border-dashed border-line p-4 text-xs text-muted">Layer it with — her combo advice goes here (lib/content.js)</div>
          ) : null}

          <ul className="mt-6 space-y-2 text-sm text-muted">
            <li>Free delivery on orders above {naira(50000)}</li>
            <li>Ibadan in 1–2 days · pickup at Prime Mall, Bodija</li>
            <li>14-day returns</li>
          </ul>
        </motion.section>
      </div>

      {/* sticky footer: qty + price + actions */}
      <footer className="border-t border-line bg-ivory px-6 pb-6 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-full border border-line bg-white p-1">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="grid h-9 w-9 place-items-center rounded-full text-lg">−</button>
            <span className="w-6 text-center text-sm">{qty}</span>
            <button type="button" onClick={() => setQty(qty + 1)} aria-label="Increase quantity" className="grid h-9 w-9 place-items-center rounded-full bg-ink text-lg text-ivory">+</button>
          </div>
          <AnimatePresence mode="popLayout">
            <motion.p key={total} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="font-serif text-3xl font-medium">
              {naira(total)}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={addToBag} className="rounded-full border border-ink py-3.5 text-sm transition-transform active:scale-[0.98]">
            {added ? "Added ✓" : "Add to bag"}
          </button>
          <button type="button" onClick={buyNow} className="rounded-full bg-gold py-3.5 text-sm text-white transition-transform active:scale-[0.98]">
            Buy now
          </button>
        </div>
      </footer>
    </main>
  );
}
