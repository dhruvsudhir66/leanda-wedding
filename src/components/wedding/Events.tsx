
import Image from "next/image";
import { wedding } from "@/config/wedding";
import { SectionHeading } from "@/components/wedding/SectionHeading";

export function Events() {
  const events = [
    {
      number: "01",
      label: "The ceremony",
      title: "Wedding Ceremony",
      venue: wedding.venue.ceremony.name,
      time: wedding.venue.ceremony.time,
      mapUrl: wedding.venue.ceremony.mapUrl,
    },
    {
      number: "02",
      label: "The celebration",
      title: "Wedding Reception",
      venue: wedding.venue.reception.name,
      time: wedding.venue.reception.time,
      mapUrl: wedding.venue.reception.mapUrl,
    },
  ];

  return (
    <section
      id="details"
      className="relative isolate overflow-hidden bg-[#19231B] px-5 py-16 text-[#F1EBDD] sm:px-8 sm:py-20"
    >
      {/* Top-right champagne wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-[480px] w-[42%] opacity-[0.15] sm:h-[580px] sm:w-[34%]"
      >
        <Image
          src="/images/events-wave-right.png"
          alt=""
          fill
          sizes="(max-width: 640px) 42vw, 34vw"
          className="object-contain object-right-top"
        />
      </div>

      {/* Bottom-left champagne wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[300px] w-[36%] opacity-[0.12] sm:h-[380px] sm:w-[30%]"
      >
        <Image
          src="/images/events-wave-left.png"
          alt=""
          fill
          sizes="(max-width: 640px) 36vw, 30vw"
          className="object-contain object-left-bottom"
        />
      </div>

      <div className="relative mx-auto max-w-5xl">

        {/* Compact heading */}
        <div className="[&_h2]:!text-[#F1EBDD] [&_h2]:!text-5xl [&_h2]:!leading-tight [&_span]:!text-[#C2AD83]">
          <SectionHeading
            eyebrow="A DAY TO REMEMBER"
            title="Join us"
          />
        </div>

        {/* Wedding date */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <span className="h-px w-7 bg-[#B7A47E]/40" />

          <span className="font-script text-2xl text-[#D3C19D]">
            {wedding.date.display}
          </span>

          <span className="h-px w-7 bg-[#B7A47E]/40" />
        </div>

        {/* Event details */}
        <div className="mx-auto mt-10 max-w-4xl">
          {events.map((event, index) => (
            <article
              key={event.number}
              className={`grid gap-5 py-8 sm:grid-cols-[1fr_1fr] sm:items-center sm:gap-8 sm:py-9 ${
                index === 0
                  ? "border-y border-[#B7A47E]/25"
                  : "border-b border-[#B7A47E]/25"
              }`}
            >
              {/* Event title */}
              <div>
                <span className="text-[8px] font-medium uppercase tracking-[0.3em] text-[#C2AD83]">
                  {event.number} / {event.label}
                </span>

                <h3 className="mt-3 font-editorial text-3xl font-light leading-tight tracking-[-0.025em] text-[#F1EBDD] sm:text-4xl md:text-5xl">
                  {event.title}
                </h3>
              </div>

              {/* Venue and timing */}
              <div className="sm:border-l sm:border-[#B7A47E]/25 sm:pl-7">
                <span className="text-[8px] uppercase tracking-[0.24em] text-[#B7A47E]">
                  Venue
                </span>

                <p className="mt-2 font-editorial text-xl leading-snug text-[#F1EBDD] sm:text-2xl">
                  {event.venue}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  {/* Time */}
                  <div>
                    <span className="text-[8px] uppercase tracking-[0.24em] text-[#B7A47E]">
                      Time
                    </span>

                    <p className="mt-1 font-editorial text-lg text-[#E8DCC8]">
                      {event.time}
                    </p>
                  </div>

                  {/* Map link */}
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 border-b border-[#B7A47E]/60 pb-1.5 text-[8px] font-medium uppercase tracking-[0.18em] text-[#E8DCC8] transition-colors duration-300 hover:border-[#F1EBDD] hover:text-white"
                  >
                    View location
                    <span className="text-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing line */}
        <div className="mt-10 text-center">
          <p className="font-script text-3xl text-[#D3C19D] sm:text-4xl">
            A beautiful day, made even better with you.
          </p>
        </div>
      </div>
    </section>
  );
}
