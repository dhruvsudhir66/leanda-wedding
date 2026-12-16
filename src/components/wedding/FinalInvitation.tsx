import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function FinalInvitation() {
  return (
    <section id="rsvp" className="bg-[var(--forest-deep)] px-6 py-24 text-white sm:py-32">
      <SectionHeading eyebrow="KINDLY REPLY" title="Will you join us?" light />
      <div className="mx-auto mt-10 max-w-xl text-center">
        <p className="text-sm leading-7 text-white/70">Your presence would mean the world to us. Please let us know if you can celebrate with us.</p>
        <p className="mt-8 text-[9px] uppercase tracking-[.25em] text-white/60">{wedding.rsvp.deadline}</p>
        <a href={`mailto:${wedding.rsvp.email}?subject=Wedding%20RSVP`} className="outline-link mt-9 inline-flex min-h-12 items-center px-9 text-[9px] uppercase tracking-[.25em]">Reply by email ↗</a>
        <p className="mt-5 text-[9px] text-white/45">Demo RSVP link · connect a form service before launch.</p>
      </div>
    </section>
  );
}
