"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { naira, tintFor } from "@/lib/format";
import { useCart } from "@/components/CartProvider";

export default function ProductCard({ product, wide = false, onAdded }) {
  const { add } = useCart();

  function handleAdd(e) {
    e.preventDefault();
    add(product.slug, 1, product.sizes[0] ?? null);
    onAdded?.(product);
  }

  return (
    <Link href={`/product/${product.slug}`} className={`group block shrink-0 snap-start ${wide ? "w-[68%]" : "w-full"}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[26px]" style={{ background: tintFor(product.slug) }}>
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-ivory/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-gold-deep">
            {product.badge}
          </span>
        )}
        <Image src={product.image} alt={`${product.brand} ${product.name}`} fill sizes="(max-width: 768px) 70vw, 270px" className="object-contain p-5 transition-transform duration-500 group-hover:scale-105" />
        <motion.button
          type="button"
          onClick={handleAdd}
          whileTap={{ scale: 0.85 }}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-ink text-lg text-ivory"
        >
          +
        </motion.button>
      </div>
      <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-muted">{product.brand}</p>
      <p className="mt-0.5 line-clamp-1 font-serif text-lg font-medium leading-tight">{product.name}</p>
      <p className="mt-0.5 text-sm text-gold-deep">{naira(product.price)}</p>
    </Link>
  );
}
