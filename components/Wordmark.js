// Ambrelle brand marks — pure type (Cormorant), no image files.

export function Wordmark({ className = "", tagline = false }) {
  return (
    <div className={className}>
      <p className="font-serif font-medium tracking-[0.22em] text-gold-deep">AMBRELLE</p>
      {tagline && <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-gold-deep">Fine fragrance</p>}
    </div>
  );
}

export function Monogram({ className = "", tone = "gold-deep" }) {
  const color = tone === "light" ? "border-gold/70 text-gold" : "border-gold/60 text-gold-deep";
  return (
    <div aria-label="Ambrelle" className={`grid place-items-center rounded-full border font-serif leading-none ${color} ${className}`}>
      <span className="-mt-[0.08em]">A</span>
    </div>
  );
}
