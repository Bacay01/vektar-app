"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";

const hasLogo = true;

const stripes = [
  { top: "-6%", right: "-18%", w: "70%", delay: 0.1 },
  { top: "4%", right: "-26%", w: "75%", delay: 0.2 },
  { top: "14%", right: "-34%", w: "80%", delay: 0.3 },
  { bottom: "8%", left: "-30%", w: "75%", delay: 0.2 },
  { bottom: "-2%", left: "-22%", w: "70%", delay: 0.3 },
];

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.replace("/welcome"), 2600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <main className="relative grid h-full place-items-center overflow-hidden bg-ivory">
      {stripes.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0, x: s.left ? -60 : 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: s.delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ top: s.top, bottom: s.bottom, left: s.left, right: s.right, width: s.w }}
          className="absolute h-3 -rotate-[52deg] rounded-full bg-gold/70"
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center"
      >
        {hasLogo ? (
          <div className="relative mx-auto h-44 w-56">
            <Image src="/brand/vektar-logo.png" alt="Vektar Luxury and Lifestyle" fill priority sizes="224px" className="object-contain" />
          </div>
        ) : (
          <>
            <p className="text-5xl font-medium tracking-[0.18em] text-gold-deep">VEKTAR</p>
            <p className="mt-2 font-serif text-sm uppercase tracking-[0.25em] text-gold-deep">Luxury and Lifestyle</p>
          </>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mx-auto mt-6 h-px w-24 origin-center bg-gold"
        />
      </motion.div>
    </main>
  );
}