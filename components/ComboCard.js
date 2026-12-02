"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { getProduct } from "@/lib/products";
import { naira, tintFor } from "@/lib/format";
import { useCart } from "@/components/CartProvider";

export default function ComboCard({ combo, className = "" }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  const items = combo.items.map(getProduct).filter(Boolean);
  if (items.length < 2) return null;
  const total = items.reduce((n, p) => n + p.price, 0);

  function addAll() {
    items.forEach((p) => add(p.slug, 1, p.sizes[0] ?? null));
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  }

  return (
    <div className={`rounded-[24px] bg-ink p-4 text-ivory ${className}`}>
      <p className="text-[10px] uppercase tracking-[0.25em] text-gold">Ambrelle combo</p>
      <p className="mt-1 font-serif text-xl">{combo.title}</p>
      <div className="mt-3 flex items-center gap-2">
        {items.map((p, i) => (
          <div key={p.slug} className="flex items-center gap-2">
            {i > 0 && <span className="text-gold">+</span>}
            <div className="relative h-16 w-16 rounded-2xl" style={{ background: tintFor(p.slug) }}>
              <Image src={p.image} alt={p.name} fill sizes="64px" className="object-contain p-1.5" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-ivory/60">{items.map((p) => p.name).join(" + ")}</p>
      {combo.tip && <p className="mt-2 text-sm text-ivory/80">“{combo.tip}”</p>}
      <motion.button whileTap={{ scale: 0.96 }} type="button" onClick={addAll} className="mt-4 w-full rounded-full bg-gold py-3 text-sm text-white">
        {done ? "Combo added ✓" : `Add the combo · ${naira(total)}`}
      </motion.button>
    </div>
  );
}
