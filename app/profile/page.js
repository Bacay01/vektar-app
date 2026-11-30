"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import BottomNav from "@/components/BottomNav";
import { naira } from "@/lib/format";
import { STORE_WHATSAPP } from "@/lib/content";

const store = {
  address: "Prime Mall, No 33 Awolowo Way, opposite Domino's Pizza, Bodija, Ibadan",
  phones: ["0703 494 7276", "0703 367 6979"],
  hours: [
    ["Mon – Sat", "8:00am – 9:00pm"],
    ["Sunday", "12:00pm – 9:00pm"],
  ],
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Vektar Perfumes Prime Mall Bodija Ibadan"),
  tiktok: "https://www.tiktok.com/@vektarperfumes",
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.05 + i * 0.07, duration: 0.45 } }),
};

export default function Profile() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOrder(JSON.parse(sessionStorage.getItem("vektar-last-order") || "null"));
    } catch {}
  }, []);

  const row = "flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-4 text-sm";

  return (
    <main className="relative h-full">
      <div className="no-scrollbar h-full overflow-y-auto pb-28">
        <header className="relative overflow-hidden rounded-b-[40px] bg-ink px-6 pb-8 pt-8 text-ivory">
          <span aria-hidden="true" className="absolute -right-8 top-6 h-2 w-40 -rotate-[52deg] rounded-full bg-gold/60" />
          <span aria-hidden="true" className="absolute -right-4 top-16 h-2 w-32 -rotate-[52deg] rounded-full bg-gold/35" />
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-ivory/10">
              <div className="relative h-11 w-11">
                <Image src="/brand/vektar-crest.png" alt="" fill sizes="44px" className="object-contain" />
              </div>
            </div>
            <div>
              <p className="text-xs text-ivory/60">Signed in as</p>
              <p className="font-serif text-2xl">{order?.name || "Guest"}</p>
            </div>
          </div>
        </header>

        <div className="space-y-6 px-6 pt-6">
          <motion.section custom={0} variants={item} initial="hidden" animate="show">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted">Your orders</h2>
            {order ? (
              <div className="mt-3 rounded-2xl border border-line bg-white p-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Order <span className="text-gold-deep">#{order.id}</span></span>
                  <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] text-gold-deep">Confirmed</span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {order.items.slice(0, 3).map((it) => (
                      <div key={it.slug} className="relative h-11 w-11 rounded-xl border-2 border-white bg-ivory">
                        <Image src={it.image} alt="" fill sizes="44px" className="object-contain p-1" />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted">{order.items.reduce((n, i) => n + i.qty, 0)} item(s) · {naira(order.total)} · {order.delivery.label}</p>
                </div>
              </div>
            ) : (
              <div className="mt-3 rounded-2xl border border-line bg-white p-4 text-sm text-muted">
                No orders yet. <Link href="/home" className="text-gold-deep">Start shopping →</Link>
              </div>
            )}
          </motion.section>

          <motion.section custom={1} variants={item} initial="hidden" animate="show">
            <Link href="/signature" className="block rounded-2xl bg-linear-to-br from-[#f3ead9] to-[#e5d4b4] p-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep">Bespoke</p>
              <p className="mt-1 font-serif text-xl">Request your signature scent →</p>
            </Link>
          </motion.section>

          <motion.section custom={2} variants={item} initial="hidden" animate="show">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted">Visit the store</h2>
            <div className="mt-3 rounded-2xl border border-line bg-white p-4 text-sm">
              <p className="font-serif text-lg">Vektar Perfumes</p>
              <p className="mt-1 text-muted">{store.address}</p>
              <dl className="mt-3 space-y-1 text-xs">
                {store.hours.map(([d, h]) => (
                  <div key={d} className="flex justify-between"><dt className="text-muted">{d}</dt><dd>{h}</dd></div>
                ))}
              </dl>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a href={store.maps} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line py-2.5 text-center text-xs">Directions</a>
                <a href={`https://wa.me/${STORE_WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink py-2.5 text-center text-xs text-ivory">WhatsApp us</a>
              </div>
            </div>
          </motion.section>

          <motion.section custom={3} variants={item} initial="hidden" animate="show" className="space-y-2">
            {store.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className={row}><span>Call {p}</span><span className="text-muted">→</span></a>
            ))}
            <a href={store.tiktok} target="_blank" rel="noopener noreferrer" className={row}><span>Watch our reviews on TikTok</span><span className="text-muted">↗</span></a>
            <Link href="/welcome" className={row}><span>Sign out</span><span className="text-muted">→</span></Link>
          </motion.section>

          <p className="pb-2 text-center text-[11px] text-muted">App concept for Vektar Perfumes · by Bacay</p>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}
