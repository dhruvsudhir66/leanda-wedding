import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function Venue() {
  return (
    <section className="bg-[var(--paper)] px-6 py-20 text-center">
      <SectionHeading eyebrow="THE PLACE" title={wedding.venue.name} />
      <p className="mt-8 text-sm leading-7 text-[var(--muted)]">{wedding.venue.address}</p>
      <a className="mt-6 inline-block text-[9px] uppercase tracking-[.2em] underline underline-offset-4" href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">View location</a>
    </section>
  );
}
