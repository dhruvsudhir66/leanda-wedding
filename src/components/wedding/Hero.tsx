import { wedding } from "@/config/wedding";

export function Hero() {
  return (
    <section className="relative flex min-h-[88svh] items-end justify-center overflow-hidden bg-[var(--forest-deep)] px-6 pb-20 pt-32 text-center text-white sm:min-h-screen sm:pb-28">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${wedding.images.hero}")` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/55" />
      <div className="relative max-w-4xl">
        <p className="mb-6 text-[9px] uppercase tracking-[.34em] text-white/80">A celebration of love</p>
        <h1 className="font-script text-[clamp(4rem,10vw,8.5rem)] leading-none">{wedding.couple.displayNames}</h1>
        <p className="mt-7 text-[10px] uppercase tracking-[.3em] text-white/85">{wedding.date.display} · {wedding.venue.city}</p>
      </div>
    </section>
  );
}
