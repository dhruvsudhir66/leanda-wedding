
import Image from "next/image";
import { wedding } from "@/config/wedding";

export function Story() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#F1EBDD] px-5 py-20 text-[#263629] sm:px-10 sm:py-28 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px]">

        {/* Section introduction */}
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#A18D68]" />
            <span className="text-[9px] font-medium uppercase tracking-[0.38em] text-[#8C7958]">
              A little about us
            </span>
            <span className="h-px w-9 bg-[#A18D68]" />
          </div>

          <h2 className="font-serif text-[clamp(3.4rem,7vw,6rem)] font-light leading-none tracking-[-0.045em] text-[#263629]">
            Our Story
          </h2>

          <p className="mt-4 font-script text-3xl text-[#8B795B] sm:text-4xl">
            A journey meant to be.
          </p>
        </div>

        {/* Editorial image and story */}
        <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16 lg:gap-24">

          {/* Photograph */}
          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={wedding.images.story}
                alt="An intimate moment together"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="
                  object-cover
                  object-[center_40%]
                  brightness-[0.94]
                  saturate-[0.88]
                "
              />
            </div>

            {/* Fine offset frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 -z-0 h-full w-full border border-[#A18D68]/45"
            />
          </div>

          {/* Story text */}
          <div className="mx-auto flex w-full max-w-[490px] flex-col justify-center py-5 md:py-12">

            <div className="space-y-7 font-serif text-[16px] font-light leading-[2.05] text-[#455447] sm:text-[17px]">
              <p>
                We didn&apos;t plan to meet each other, but life had other
                plans! Our families brought us together, and somewhere
                between the conversations and little moments, we found
                our person.
              </p>

              <p>
                Now, we&apos;re all set to make a lifetime of memories
                together.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-12 flex items-center gap-4">
              <span className="font-script text-4xl text-[#65745D]">
                A &amp; L
              </span>
              <span className="h-px w-14 bg-[#A18D68]/60" />
            </div>
          </div>
        </div>

        {/* Bottom ornament */}
        <div className="mt-20 flex items-center justify-center gap-3 sm:mt-28">
          <span className="h-px w-12 bg-[#A18D68]/50" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#A18D68]" />
          <span className="h-px w-12 bg-[#A18D68]/50" />
        </div>
      </div>
    </section>
  );
}
