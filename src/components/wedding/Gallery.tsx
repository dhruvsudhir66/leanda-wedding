import Image from "next/image";
import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function Gallery() {
  return (
    <section className="bg-[var(--ivory)] px-6 py-24 sm:px-10 sm:py-32">
      <SectionHeading eyebrow="MOMENTS TO KEEP" title="A glimpse of our story" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-3">
        {wedding.images.gallery.map((src, index) => (
          <div className={`relative overflow-hidden ${index === 1 ? "aspect-[3/4] sm:mt-12" : "aspect-[3/4]"}`} key={src}>
            <Image src={src} alt={`Wedding gallery photograph ${index + 1}`} fill sizes="(max-width: 640px) 90vw, 30vw" className="object-cover transition-transform duration-700 hover:scale-[1.035]" />
          </div>
        ))}
      </div>
    </section>
  );
}
