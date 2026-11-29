"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "@/components/CartProvider";

const tabs = [
  { href: "/home", label: "Shop" },
  { href: "/cart", label: "Bag" },
  { href: "/profile", label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav className="absolute inset-x-4 bottom-4 z-30 flex justify-between rounded-full bg-ink/95 p-1.5 shadow-lg backdrop-blur">
      {tabs.map((t) => {
        const active = pathname === t.href;
        return (
          <Link key={t.href} href={t.href} className="relative flex-1 rounded-full py-3 text-center text-xs tracking-wide">
            {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className={`relative z-10 ${active ? "text-white" : "text-ivory/70"}`}>
              {t.label}
              {t.href === "/cart" && (
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="ml-1.5 inline-grid h-5 min-w-5 place-items-center rounded-full bg-ivory px-1 text-[10px] text-ink">
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
