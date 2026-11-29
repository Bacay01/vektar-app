"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Pill button that folds into a spinning loader, then runs onDone.
export default function MorphButton({ children, onDone, onBefore, delay = 900, tone = "ink", disabled = false, className = "" }) {
  const [state, setState] = useState("idle"); // idle | loading
  const [ripple, setRipple] = useState(null);

  function handleClick(e) {
    if (state !== "idle" || disabled) return;
    if (onBefore && onBefore() === false) return;
    const r = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - r.left, y: e.clientY - r.top, id: Date.now() });
    setTimeout(() => setState("loading"), 140);
    setTimeout(() => onDone?.(), 140 + delay);
  }

  const loading = state === "loading";

  return (
    <div className="flex justify-center">
      <motion.button
        type="button"
        onClick={handleClick}
        whileTap={!loading ? { scale: 0.96 } : undefined}
        animate={{ width: loading ? 56 : "100%", borderRadius: 999 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        aria-busy={loading}
        className={`relative h-14 overflow-hidden text-sm tracking-wide disabled:opacity-50 ${tone === "gold" ? "bg-gold text-white" : "bg-ink text-ivory"} ${className}`}
        disabled={disabled}
      >
        {/* shine sweep */}
        {!loading && <span aria-hidden="true" className="animate-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-white/25 to-transparent" />}

        {/* tap ripple */}
        <AnimatePresence>
          {ripple && (
            <motion.span
              key={ripple.id}
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.35 }}
              animate={{ scale: 8, opacity: 0 }}
              transition={{ duration: 0.6 }}
              onAnimationComplete={() => setRipple(null)}
              style={{ left: ripple.x - 20, top: ripple.y - 20 }}
              className="pointer-events-none absolute h-10 w-10 rounded-full bg-white"
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          {loading ? (
            <motion.span key="spin" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 grid place-items-center">
              <span className={`h-6 w-6 animate-spin rounded-full border-2 ${tone === "gold" ? "border-white/30 border-t-white" : "border-gold/30 border-t-gold"}`} />
            </motion.span>
          ) : (
            <motion.span key="label" exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.12 }} className="relative">
              {children}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
