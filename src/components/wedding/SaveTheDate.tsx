
"use client";

import { useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/wedding/Monogram";

export function SaveTheDate() {
  const router = useRouter();
  const [isLeaving, setIsLeaving] = useState(false);

  const displayNames = wedding.couple.displayNames;
  const firstSpaceIndex = displayNames.indexOf(" ");

  const firstName =
    firstSpaceIndex === -1
      ? displayNames
      : displayNames.slice(0, firstSpaceIndex);

  const remainingNames =
    firstSpaceIndex === -1 ? "" : displayNames.slice(firstSpaceIndex);

  const coverStyle = {
    "--cover-image": `url("${wedding.cover.image}")`,
  } as CSSProperties;

  const openInvitation = () => {
    setIsLeaving(true);

    window.setTimeout(() => {
      router.push("/invitation");
    }, 650);
  };

  return (
    <main
      style={coverStyle}
      className={`cover-shell grain relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#10150F] text-white transition-opacity duration-700 ${
        isLeaving ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Background image with adjusted focal position */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[image:var(--cover-image)] bg-cover bg-[position:54%_45%]"
      />

      {/* Main overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[#080D09]/55 via-[#101810]/35 to-[#080D09]/60"
      />

      {/* Subtle uniform darkening */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[#080D09]/12"
      />

      {/* Vignette for text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] bg-[linear-gradient(to_bottom,rgba(5,10,7,0.30)_0%,transparent_28%,transparent_58%,rgba(5,10,7,0.22)_76%,rgba(5,10,7,0.42)_100%)]"
      />

      {/* Content - original top and bottom distribution preserved */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-5xl flex-col items-center justify-between px-6 pb-14 pt-14 text-center sm:px-10 sm:pb-16 sm:pt-16">

        {/* Header */}
        <header className="flex w-full flex-col items-center">
          <Monogram />

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#F3E9D8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-xs">
            Together with their families
          </p>

          <span className="mt-5 h-px w-11 bg-[#E8DDC8]/85" />

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F3E9D8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-xs">
            Joyfully invite you to celebrate
          </p>
        </header>

        {/* Lower content - remains in the lower portion */}
        <section className="flex w-full flex-col items-center">

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#E8DDC8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xs">
            The Wedding Of
          </p>

          <h1 className="w-full text-center font-script text-[3.5rem] leading-[1.1] text-[#E8DDC8] drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl">
            <span className="font-script-initial">
              {firstName.charAt(0)}
            </span>
            {firstName.slice(1)}
            {remainingNames}
          </h1>

          {/* Divider */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#E8DDC8]/85" />
            <span className="text-sm text-[#E8DDC8]">✧</span>
            <span className="h-px w-10 bg-[#E8DDC8]/85" />
          </div>

          {/* Date */}
          <p className="mt-7 text-base font-medium uppercase tracking-[0.28em] text-[#F3E9D8] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-xl">
            {wedding.date.display}
          </p>

          {/* Venue */}
          <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#F3E9D8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-[10px]">
            {wedding.venue.name}
          </p>

          {/* Invitation button */}
          <button
            type="button"
            onClick={openInvitation}
            className="mt-12 flex min-h-[62px] w-full max-w-[250px] items-center justify-center gap-4 border border-[#E8DDC8]/90 bg-[#101810]/40 px-8 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#F3E9D8] shadow-[0_4px_20px_rgba(0,0,0,0.2)] backdrop-blur-[2px] transition-colors duration-300 hover:bg-[#E8DDC8]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8DDC8]"
          >
            Open Invitation
            <span aria-hidden="true">↗</span>
          </button>

          {/* Footer */}
          <p className="mt-6 text-[8px] font-semibold uppercase tracking-[0.22em] text-[#F3E9D8] drop-shadow-md sm:text-[9px]">
            We would love to celebrate with you
          </p>
        </section>
      </div>
    </main>
  );
}
