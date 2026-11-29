export default function AppShell({ children }) {
  return (
    <div className="min-h-svh md:grid md:place-items-center md:py-10">
      <div className="relative mx-auto h-svh w-full overflow-hidden bg-ivory md:h-[844px] md:w-[390px] md:rounded-[46px] md:border-[10px] md:border-ink md:shadow-2xl">
        {children}
      </div>
      <p className="mt-5 hidden text-center text-[11px] uppercase tracking-[0.3em] text-muted md:block">
        App concept for Vektar Perfumes · by Bacay
      </p>
    </div>
  );
}