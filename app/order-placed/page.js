"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { naira } from "@/lib/format";

export default function OrderPlaced() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOrder(JSON.parse(sessionStorage.getItem("ambrelle-last-order") || "null"));
    } catch {}
  }, []);

  return (
    <main className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-ink px-7 text-center text-ivory">
      <span aria-hidden="true" className="absolute -right-10 top-16 h-2.5 w-48 -rotate-[52deg] rounded-full bg-gold/50" />
      <span aria-hidden="true" className="absolute -left-12 bottom-24 h-2.5 w-48 -rotate-[52deg] rounded-full bg-gold/30" />

      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }} className="grid h-24 w-24 place-items-center rounded-full bg-gold">
        <svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.45 }} />
        </svg>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="w-full">
        <h1 className="mt-8 font-serif text-4xl">Order placed!</h1>
        <p className="mx-auto mt-3 max-w-[16rem] text-sm text-ivory/70">
          {order ? <>Thank you{order.name ? `, ${order.name}` : ""}. Order <span className="text-gold">#{order.id}</span> is confirmed — {order.delivery.id === "pickup" ? "we'll call you when it's ready at Prime Mall." : `arriving in ${order.delivery.eta}.`}</> : "Thank you for shopping with Ambrelle."}
        </p>

        {order && (
          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/5 p-3 text-left">
            <div className="flex -space-x-3">
              {order.items.slice(0, 3).map((it) => (
                <div key={it.slug} className="relative h-12 w-12 rounded-xl border-2 border-ink bg-ivory">
                  <Image src={it.image} alt="" fill sizes="48px" className="object-contain p-1" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <p>{order.items.reduce((n, i) => n + i.qty, 0)} item(s) · {order.payment}</p>
              <p className="text-ivory/60">Total {naira(order.total)}</p>
            </div>
          </div>
        )}

        <div className="mt-8 space-y-3">
          <button type="button" className="w-full rounded-full bg-ivory py-4 text-sm text-ink">Track order</button>
          <Link href="/home" className="block w-full rounded-full border border-ivory/30 py-4 text-sm">Continue shopping</Link>
        </div>
      </motion.div>
    </main>
  );
}
