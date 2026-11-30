import Image from "next/image";

const features = [
  "Signature scent requests straight to WhatsApp",
  "Layering combos as one-tap bundles",
  "Vektar's own reviews on every perfume",
  "Pickup or delivery, with the price shown upfront",
];

export default function AppShell({ children }) {
  return (
    <div className="min-h-svh lg:flex lg:items-center lg:justify-center lg:gap-20 lg:px-10 md:py-10">
      {/* desktop showcase panel */}
      <aside className="hidden max-w-sm lg:block">
        <div className="relative h-24 w-32">
          <Image src="/brand/vektar-logo.png" alt="Vektar — Luxury and Lifestyle" fill sizes="128px" className="object-contain object-left" />
        </div>
        <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-gold-deep">App concept</p>
        <h1 className="mt-3 font-serif text-5xl font-medium leading-[1.02]">Vektar, in your customers&apos; pocket.</h1>
        <p className="mt-5 leading-relaxed text-muted">A mobile shopping experience for Vektar Perfumes, Prime Mall, Bodija. Try it in the phone on the right.</p>
        <ul className="mt-6 space-y-3 text-sm">
          {features.map((f) => (
            <li key={f} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-2xl border border-line bg-ivory px-4 py-3 text-xs text-muted">Best experienced on a phone — open this same link on your mobile.</p>
        <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted">Concept by Bacay</p>
      </aside>

      <div>
        <div className="relative mx-auto h-svh w-full overflow-hidden bg-ivory md:h-[min(844px,calc(100svh-5rem))] md:w-[390px] md:rounded-[46px] md:border-[10px] md:border-ink md:shadow-2xl">
          {children}
        </div>
        <p className="mt-5 hidden text-center text-[11px] uppercase tracking-[0.3em] text-muted md:block lg:hidden">
          App concept for Vektar Perfumes · by Bacay
        </p>
      </div>
    </div>
  );
}
