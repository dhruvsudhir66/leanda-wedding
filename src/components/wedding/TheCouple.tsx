import Image from "next/image";
import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function TheCouple() {
  return (
    <section className="bg-[var(--paper)] px-6 py-24 sm:px-10 sm:py-32">
      <SectionHeading eyebrow="THE TWO OF US" title="Meet the couple" />
      <div className="mx-auto mt-16 grid max-w-5xl items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src={wedding.images.couple} alt="Wedding couple portrait placeholder" fill sizes="(max-width: 768px) 90vw, 45vw" className="object-cover" />
        </div>
        <div className="space-y-9 text-center md:px-10">
          <div><h3 className="font-editorial text-4xl">The Bride</h3><p className="mt-3 text-[9px] uppercase tracking-[.25em] text-[var(--muted)]">{wedding.couple.firstNameTwo}</p><p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[var(--muted)]">A short introduction about the bride will go here. Add a few personal details, favourite things and a little note from her.</p></div>
          <div className="mx-auto h-px w-12 bg-[var(--olive)]/60" />
          <div><h3 className="font-editorial text-4xl">The Groom</h3><p className="mt-3 text-[9px] uppercase tracking-[.25em] text-[var(--muted)]">{wedding.couple.firstNameOne}</p><p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[var(--muted)]">A short introduction about the groom will go here. Share his story, what he loves and what makes this day special.</p></div>
        </div>
      </div>
    </section>
  );
}
