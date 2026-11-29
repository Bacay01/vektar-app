"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { products } from "@/lib/products";
import { categoryLabels, naira, tintFor } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import BottomNav from "@/components/BottomNav";
import ComboCard from "@/components/ComboCard";
import { SHOW_PLACEHOLDERS, combos } from "@/lib/content";

const tabs = ["all", "designer", "arabian", "oils", "sprays", "home"];

export default function Home() {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) => (tab === "all" || p.category === tab) && (!q || `${p.brand} ${p.name}`.toLowerCase().includes(q))
    );
  }, [tab, query]);

  const bestSellers = products.filter((p) => p.badge === "Best seller");

  function onAdded(p) {
    setToast(p.name);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1600);
  }

  return (
    <main className="relative h-full">
      <div className="no-scrollbar h-full overflow-y-auto pb-28">
        {/* header */}
        <header className="flex items-center justify-between px-6 pt-6">
          <div>
            <p className="text-xs text-muted">Welcome to Vektar</p>
            <h1 className="font-serif text-3xl font-medium leading-tight">Find your scent</h1>
          </div>
          <div className="relative h-11 w-11">
            <Image src="/brand/vektar-crest.png" alt="Vektar" fill sizes="44px" className="object-contain" />
          </div>
        </header>

        {/* search */}
        <div className="px-6 pt-5">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Lattafa, Armaf, Bois Impérial…"
            className="w-full rounded-full border border-line bg-white px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-gold"
          />
        </div>

        {/* category tabs */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto px-6">
          {tabs.map((t) => {
            const active = tab === t;
            return (
              <button key={t} type="button" onClick={() => setTab(t)} className="relative shrink-0 rounded-full px-4 py-2 text-xs">
                {active && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className={`relative z-10 ${active ? "text-ivory" : "text-muted"}`}>{t === "all" ? "All" : categoryLabels[t]}</span>
              </button>
            );
          })}
        </div>

        {/* carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab + query}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.length ? (
              <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2">
                {filtered.map((p) => (
                  <ProductCard key={p.slug} product={p} wide onAdded={onAdded} />
                ))}
              </div>
            ) : (
              <div className="mx-6 mt-5 rounded-[26px] border border-dashed border-line p-8 text-center text-sm text-muted">
                {query ? "No scents match your search." : "This collection is coming soon in the demo."}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* promo banner */}
        <section className="relative mx-6 mt-8 overflow-hidden rounded-[26px] bg-ink p-6 text-ivory">
          <span aria-hidden="true" className="absolute -right-6 -top-4 h-2 w-36 -rotate-[52deg] rounded-full bg-gold/70" />
          <span aria-hidden="true" className="absolute -right-2 top-6 h-2 w-28 -rotate-[52deg] rounded-full bg-gold/45" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Free delivery</p>
          <p className="mt-2 max-w-[14rem] font-serif text-2xl leading-tight">On every order above {naira(50000)}</p>
          <p className="mt-2 text-xs text-ivory/60">Ibadan in 1–2 days · Lagos &amp; Abuja in 2–3</p>
          <button type="button" onClick={() => setTab("all")} className="mt-5 rounded-full bg-gold px-5 py-2.5 text-xs tracking-wide text-white">
            Shop now
          </button>
        </section>

        {/* signature scent */}
        <Link href="/signature" className="relative mx-6 mt-8 block overflow-hidden rounded-[26px] border border-gold/40 bg-linear-to-br from-[#f3ead9] to-[#e5d4b4] p-6">
          <span aria-hidden="true" className="absolute -right-6 bottom-6 h-2 w-36 -rotate-[52deg] rounded-full bg-ivory/60" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">Bespoke</p>
          <p className="mt-2 max-w-[15rem] font-serif text-2xl leading-tight">Your own signature scent, blended by Vektar</p>
          <p className="mt-2 max-w-[15rem] text-xs text-muted">Tell us what you love — we&apos;ll create a scent no one else wears.</p>
          <span className="mt-4 inline-block rounded-full bg-ink px-5 py-2.5 text-xs text-ivory">Create mine →</span>
        </Link>

        {/* combos */}
        {(combos.length > 0 || SHOW_PLACEHOLDERS) && (
          <section className="mt-8">
            <div className="flex items-baseline justify-between px-6">
              <h2 className="font-serif text-2xl font-medium">Layering combos</h2>
              <span className="text-xs text-muted">Her pairings</span>
            </div>
            {combos.length > 0 ? (
              <div className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6">
                {combos.map((c) => (<ComboCard key={c.id} combo={c} className="w-[85%] shrink-0 snap-start" />))}
              </div>
            ) : (
              <div className="mx-6 mt-4 rounded-[22px] border border-dashed border-line p-4 text-xs text-muted">Her layering combos go here (lib/content.js)</div>
            )}
          </section>
        )}

        {/* best sellers */}
        <section className="mt-8 px-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-2xl font-medium">Best sellers</h2>
            <span className="text-xs text-muted">Chosen by you</span>
          </div>
          <ul className="mt-4 space-y-3">
            {bestSellers.map((p, i) => (
              <motion.li key={p.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link href={`/product/${p.slug}`} className="flex items-center gap-4 rounded-[22px] border border-line bg-white p-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl" style={{ background: tintFor(p.slug) }}>
                    <Image src={p.image} alt="" fill sizes="80px" className="object-contain p-2" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{p.brand}</p>
                    <p className="truncate font-serif text-lg font-medium">{p.name}</p>
                    <p className="text-sm text-gold-deep">{naira(p.price)}</p>
                  </div>
                  <span className="pr-2 text-muted">→</span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* all scents grid */}
        <section className="mt-8 px-6">
          <h2 className="font-serif text-2xl font-medium">All scents</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} onAdded={onAdded} />
            ))}
          </div>
        </section>
      </div>

      {/* added-to-bag toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-x-6 bottom-24 z-40 rounded-2xl bg-white px-4 py-3 text-center text-sm shadow-lg"
          >
            <span className="text-gold-deep">✓</span> {toast} added to bag
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </main>
  );
}
