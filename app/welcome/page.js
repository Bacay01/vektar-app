"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import MorphButton from "@/components/MorphButton";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Welcome() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  function go() {
    setLeaving(true);
    setTimeout(() => router.push("/login"), 380);
  }

  return (
    <motion.main
      animate={leaving ? { scale: 1.06, opacity: 0, filter: "blur(4px)" } : { scale: 1, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex h-full flex-col bg-ivory"
    >
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[60%] overflow-hidden rounded-b-[36px]"
      >
        <Image src="/brand/hero.jpg" alt="Bois Impérial by Essential Parfums at Vektar" fill priority sizes="390px" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/50" />
        <div className="absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-ink/70 backdrop-blur-sm">
          <div className="relative h-10 w-10">
            <Image src="/brand/vektar-crest.png" alt="" fill sizes="40px" className="object-contain" />
          </div>
        </div>
      </motion.div>

      <span aria-hidden="true" className="pointer-events-none absolute right-[-36px] bottom-[22%] h-2 w-36 -rotate-[52deg] rounded-full bg-gold/50" />
      <span aria-hidden="true" className="pointer-events-none absolute right-[-20px] bottom-[18%] h-2 w-28 -rotate-[52deg] rounded-full bg-gold/30" />

      <div className="relative flex flex-1 flex-col px-7 pb-10 pt-8">
        <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show" className="text-[11px] uppercase tracking-[0.3em] text-gold-deep">
          Vektar · Prime Mall, Bodija
        </motion.p>
        <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show" className="mt-3 font-serif text-[44px] font-medium leading-[0.95]">
          Your Signature
          <br />
          Awaits
        </motion.h1>
        <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show" className="mt-4 max-w-[17rem] text-sm leading-relaxed text-muted">
          400+ authentic designer, niche and Arabian fragrances — delivered across Nigeria.
        </motion.p>

        <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show" className="mt-auto space-y-3">
          <MorphButton onDone={go}>Get Started</MorphButton>
          <Link href="/home" className="block py-2 text-center text-sm text-muted underline-offset-4 hover:underline">
            Browse as guest
          </Link>
        </motion.div>
      </div>
    </motion.main>
  );
}
