import { wedding } from "@/config/wedding";

export function Footer() {
  return (
    <footer className="bg-[var(--forest-deep)] px-6 py-14 text-center text-white">
      <div className="font-script text-5xl">{wedding.couple.displayNames}</div>
      <p className="mt-4 text-[8px] uppercase tracking-[.3em] text-white/60">A day to remember · {wedding.date.display}</p>
    </footer>
  );
}
