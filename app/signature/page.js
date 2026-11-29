"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import MorphButton from "@/components/MorphButton";
import { STORE_WHATSAPP } from "@/lib/content";

const steps = [
  { key: "for", title: "Who is it for?", type: "one", options: ["For me", "A gift"] },
  { key: "families", title: "Which notes do you love?", hint: "Pick as many as you like", type: "many", options: ["Fresh & clean", "Woody", "Oud", "Sweet & gourmand", "Floral", "Spicy", "Musky", "Citrus"] },
  { key: "strength", title: "How strong should it be?", type: "one", options: ["Soft — close to skin", "Moderate", "Beast mode"] },
  { key: "when", title: "When will you wear it?", type: "many", options: ["Everyday", "Work", "Evenings", "Owambe & events", "Date night"] },
];

export default function Signature() {
  const [i, setI] = useState(0); // 0..steps.length (last = details)
  const [answers, setAnswers] = useState({ for: "", families: [], strength: "", when: [] });
  const [details, setDetails] = useState({ name: "", phone: "", notes: "" });
  const [error, setError] = useState("");

  const onDetails = i === steps.length;
  const step = steps[i];
  const total = steps.length + 1;

  function pick(opt) {
    if (step.type === "one") {
      setAnswers({ ...answers, [step.key]: opt });
      setTimeout(() => setI((n) => n + 1), 220);
    } else {
      const cur = answers[step.key];
      setAnswers({ ...answers, [step.key]: cur.includes(opt) ? cur.filter((x) => x !== opt) : [...cur, opt] });
    }
  }

  const canNext = step ? (step.type === "one" ? !!answers[step.key] : answers[step.key].length > 0) : true;

  function validate() {
    if (!details.name.trim() || details.phone.replace(/\D/g, "").length < 10) {
      setError("Add your name and phone number.");
      return false;
    }
    setError("");
    return true;
  }

  function send() {
    const msg = [
      "Hello Vektar, I'd like a custom signature scent.",
      `Name: ${details.name.trim()}`,
      `Phone: ${details.phone.trim()}`,
      `For: ${answers.for}`,
      `Notes I love: ${answers.families.join(", ")}`,
      `Strength: ${answers.strength}`,
      `Wear it: ${answers.when.join(", ")}`,
      details.notes.trim() && `Extra: ${details.notes.trim()}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setI(total); // thank-you state
  }

  const field = "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-gold";

  if (i === total) {
    return (
      <main className="flex h-full flex-col items-center justify-center px-8 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="grid h-20 w-20 place-items-center rounded-full bg-gold text-3xl text-white">✓</motion.div>
        <h1 className="mt-6 font-serif text-3xl">Request sent</h1>
        <p className="mt-2 max-w-[16rem] text-sm text-muted">Vektar will reply on WhatsApp to discuss your blend, bottle size and price.</p>
        <Link href="/home" className="mt-8 rounded-full bg-ink px-6 py-3 text-sm text-ivory">Back to shop</Link>
      </main>
    );
  }

  return (
    <main className="flex h-full flex-col">
      <header className="px-6 pt-6">
        <div className="flex items-center justify-between">
          {i === 0 ? (
            <Link href="/home" aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-line">×</Link>
          ) : (
            <button type="button" onClick={() => setI(i - 1)} aria-label="Back" className="grid h-10 w-10 place-items-center rounded-full border border-line text-lg">←</button>
          )}
          <span className="text-xs text-muted">{Math.min(i + 1, total)} / {total}</span>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-line">
          <motion.div className="h-full bg-gold" animate={{ width: `${((i + 1) / total) * 100}%` }} transition={{ type: "spring", stiffness: 140, damping: 22 }} />
        </div>
        <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-gold-deep">Signature scent · blended by Vektar</p>
      </header>

      <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-6">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.28 }}>
            {!onDetails ? (
              <>
                <h1 className="mt-2 font-serif text-[34px] font-medium leading-tight">{step.title}</h1>
                {step.hint && <p className="mt-1 text-sm text-muted">{step.hint}</p>}
                <div className={`mt-6 ${step.type === "many" ? "flex flex-wrap gap-2" : "space-y-3"}`}>
                  {step.options.map((o) => {
                    const on = step.type === "one" ? answers[step.key] === o : answers[step.key].includes(o);
                    return (
                      <motion.button
                        key={o}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => pick(o)}
                        aria-pressed={on}
                        className={`border text-sm transition-colors ${step.type === "one" ? "block w-full rounded-2xl px-5 py-4 text-left" : "rounded-full px-4 py-2.5"} ${on ? "border-ink bg-ink text-ivory" : "border-line bg-white"}`}
                      >
                        {o}
                      </motion.button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <h1 className="mt-2 font-serif text-[34px] font-medium leading-tight">Almost there</h1>
                <p className="mt-1 text-sm text-muted">Vektar will reach you on WhatsApp to finish your blend.</p>
                <div className="mt-6 space-y-3">
                  <input className={field} placeholder="Your name" autoComplete="name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} />
                  <input className={field} placeholder="WhatsApp number" type="tel" inputMode="numeric" autoComplete="tel" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} />
                  <textarea className={`${field} resize-none`} rows={3} placeholder="Anything else? A perfume you love, a budget, a date you need it by…" value={details.notes} onChange={(e) => setDetails({ ...details, notes: e.target.value })} />
                </div>
                <div className="mt-6 rounded-2xl bg-white p-4 text-xs text-muted">
                  <p><span className="text-ink">For:</span> {answers.for}</p>
                  <p className="mt-1"><span className="text-ink">Notes:</span> {answers.families.join(", ")}</p>
                  <p className="mt-1"><span className="text-ink">Strength:</span> {answers.strength}</p>
                  <p className="mt-1"><span className="text-ink">Wear it:</span> {answers.when.join(", ")}</p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="border-t border-line bg-ivory px-6 pb-6 pt-4">
        {onDetails ? (
          <>
            {error && <p className="mb-2 text-center text-xs text-red-700">{error}</p>}
            <MorphButton tone="gold" onBefore={validate} onDone={send}>Send request on WhatsApp</MorphButton>
            <p className="mt-2 text-center text-[11px] text-muted">Price depends on your blend and bottle size.</p>
          </>
        ) : step.type === "many" ? (
          <button type="button" disabled={!canNext} onClick={() => setI(i + 1)} className="w-full rounded-full bg-ink py-4 text-sm text-ivory transition-opacity disabled:opacity-40">Continue</button>
        ) : (
          <p className="text-center text-xs text-muted">Tap an option to continue</p>
        )}
      </footer>
    </main>
  );
}
