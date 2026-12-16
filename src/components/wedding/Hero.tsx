
"use client";

import { wedding } from "@/config/wedding";

export function Hero() {
  return (
    <section className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#151810] px-5 text-center text-[#F2E8D7]">

      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="
          absolute inset-0
          h-full w-full
          object-cover
          object-[center_35%]
          sm:object-center
        "
      >
        <source
          src="/videos/hero.mp4"
          type="video/mp4"
        />
      </video>

      {/* Soft cinematic overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#10150F]/25"
      />

      {/* Gradient for text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/30"
      />

      {/* Couple details */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">

        <h1 className="w-full font-script text-[clamp(2.8rem,8vw,7rem)] leading-[1.15] text-[#E8D8BD] drop-shadow-[0_3px_12px_rgba(0,0,0,0.8)]">
          {wedding.couple.displayNames}
        </h1>

        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4EBDD] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:mt-7 sm:text-sm sm:tracking-[0.35em]">
          {wedding.date.display}
        </p>

      </div>
    </section>
  );
}
