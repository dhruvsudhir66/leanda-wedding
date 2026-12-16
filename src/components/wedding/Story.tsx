import Image from "next/image";
import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function Story() {
  return (
    <section id="story" className="grid bg-[var(--ivory)] md:grid-cols-2">
      <div className="relative min-h-[420px] md:min-h-[660px]">
        <Image src={wedding.images.story} alt="Quiet landscape representing the couple's story" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-8 py-20 sm:px-16 lg:px-24">
        <SectionHeading eyebrow={wedding.story.eyebrow} title={wedding.story.title} />
        <div className="mx-auto mt-10 max-w-md space-y-5 text-center text-sm leading-8 text-[var(--muted)]">
          {wedding.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
