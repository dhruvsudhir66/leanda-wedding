
"use client";

import { wedding } from "@/config/wedding";

export function Hero() {
  const displayNames = wedding.couple.displayNames;
  const monogram = wedding.couple.monogram;

  const firstSpaceIndex = displayNames.indexOf(" ");

  const firstName =
    firstSpaceIndex === -1
      ? displayNames
      : displayNames.slice(0, firstSpaceIndex);

  const remainingNames =
    firstSpaceIndex === -1 ? "" : displayNames.slice(firstSpaceIndex);

  return (
    <section className="relative flex min-h-svh w-full items-end justify-center overflow-hidden bg-[#151810] px-5 pb-[18svh] text-center text-[#F2E8D7] sm:pb-[16svh]">

      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        disablePictureInPicture
        className="
          absolute inset-0
          h-full w-full
          object-cover
          object-[center_35%]
          sm:object-center
          [backface-visibility:hidden]
          [transform:translateZ(0)]
        "
        style={{
          filter: "brightness(0.96) contrast(1.06) saturate(0.92)",
        }}
      >
        <source
          src="https://media.wyvernstack.com/wedding_video_enhanced_1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Base cinematic olive tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#172016]/20"
      />

      {/* Cinematic lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-[#10150F]/40 via-transparent to-[#10150F]/55"
      />

      {/* Soft edge vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,13,9,0.42)_100%)]"
      />

      {/* Subtle lower contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#10150F]/15"
      />

      {/* Top-centered monogram */}
      <div
        aria-label={`${displayNames} monogram`}
        className="
          absolute
          top-[8svh]
          left-1/2
          z-10
          -translate-x-1/2
          flex
          items-center
          justify-center
          font-script
          text-5xl
          leading-none
          text-[#E8D8BD]
          drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)]
          sm:top-[7svh]
          sm:text-6xl
        "
      >
        {monogram}
      </div>

      {/* Couple details */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">

        {/* Couple names */}
        <h1 className="w-full font-script text-[clamp(2.8rem,8vw,7rem)] leading-[1.15] text-[#E8D8BD] drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]">
          <span className="font-script-initial">
            {firstName.charAt(0)}
          </span>
          {firstName.slice(1)}
          {remainingNames}
        </h1>

        {/* Wedding date */}
        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F4EBDD] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:mt-7 sm:text-sm sm:tracking-[0.35em]">
          {wedding.date.display}
        </p>

      </div>
    </section>
  );
}
