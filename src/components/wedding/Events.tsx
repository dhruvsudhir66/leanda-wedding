import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function Events() {
  return (
    <section id="details" className="bg-[var(--paper)] px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="SAVE THE DATE" title="Where it all happens" />
      <div className="mx-auto mt-16 grid max-w-4xl gap-12 text-center md:grid-cols-2 md:gap-20">
        <div className="border-t border-[var(--olive)]/40 pt-8">
          <p className="text-[9px] uppercase tracking-[.3em] text-[var(--muted)]">The ceremony</p>
          <h3 className="font-editorial mt-5 text-3xl">A day of promises</h3>
          <p className="mt-4 text-xs leading-7 text-[var(--muted)]">{wedding.date.weekday}, {wedding.date.display}<br />{wedding.date.time}</p>
          <p className="mt-4 text-sm">{wedding.venue.name}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">{wedding.venue.address}</p>
        </div>
        <div className="border-t border-[var(--olive)]/40 pt-8">
          <p className="text-[9px] uppercase tracking-[.3em] text-[var(--muted)]">The celebration</p>
          <h3 className="font-editorial mt-5 text-3xl">Dinner & dancing</h3>
          <p className="mt-4 text-xs leading-7 text-[var(--muted)]">Join us after the ceremony<br />for dinner, music and memories.</p>
          <a href={wedding.venue.mapUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block border-b border-[var(--olive)] pb-1 text-[9px] uppercase tracking-[.2em]">View location ↗</a>
        </div>
      </div>
    </section>
  );
}
