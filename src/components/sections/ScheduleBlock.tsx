"use client";

import { useState } from "react";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import scheduleBloom from "@/data/pixel-blooms/schedule-bloom.json";
import { GrowthFlower, type GrowthStage } from "@/components/sections/GrowthFlower";

const SCHEDULE = [
  {
    label: "Registrations Open",
    title: "Doors are open",
    date: "Dec 28",
    desc: "Registrations for Fable: Chapter 01 open on Dec 28. Gather your team of 3-4 and sign up before Jan 04.",
  },
  {
    label: "Registrations Close",
    title: "Last call",
    date: "Jan 04",
    desc: "Last call! Registrations close on Jan 04, so lock in your team before the doors shut.",
  },
  {
    label: "Shortlisting",
    title: "The big shortlist",
    date: "Jan 04-05",
    desc: "We go through every application and pick the teams that make the cut. Fingers crossed.",
  },
  {
    label: "Announce Participants",
    title: "You’re in?",
    date: "Jan 06",
    desc: "Shortlisted teams are announced on Jan 06. The ₹300 per head fee is collected only after you're shortlisted.",
  },
  {
    label: "Join us at Fable",
    title: "Let’s build",
    date: "Jan 16-17",
    desc: "Show up, build for 24 hours and turn your idea into reality. Food and power naps are on us.",
  },
] as const;

// Showcase background per stage: green while sprouting, shifting toward the bloom's pink/yellow.
const STAGE_GRADIENTS = [
  "linear-gradient(to bottom, #afe5a8, #eaffab 91%)",
  "linear-gradient(to bottom, #b9e3a8, #f3f3b4 91%)",
  "linear-gradient(to bottom, #cddfaa, #fbe7bd 91%)",
  "linear-gradient(to bottom, #e6d0b6, #ffdcd0 91%)",
  "linear-gradient(to bottom, #ffd0e4, #fff1c9 91%)",
] as const;

export function ScheduleBlock() {
  const [activePhase, setActivePhase] = useState(0);
  const activeStage = (activePhase + 1) as GrowthStage;

  return (
    <div className="relative min-h-svh w-full bg-[#2551f2] overflow-hidden px-5 sm:px-12 lg:px-20 pt-28 sm:pt-36 pb-16 sm:pb-20 flex flex-col justify-center">
      {/* Decorative Bloom, matching the corner-flower scale of other sections */}
      <PixelBloom
        data={scheduleBloom as PixelBloomData}
        data-scroll-parallax="12"
        data-scroll-swirl="9"
        className="pointer-events-none select-none absolute -top-16 -right-12 w-[170px] sm:-top-20 sm:-right-16 sm:w-[240px] lg:-top-24 lg:-right-20 lg:w-[340px] h-auto"
      />

      <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col gap-8 lg:gap-12 my-auto">
        <header className="max-w-[848px]">
          <h2
            data-scroll-rise
            data-scroll-y="44"
            data-scroll-scale="0.96"
            data-scroll-origin="left center"
            className="font-space font-normal text-[#ebebeb] text-[2.5rem] min-[400px]:text-5xl sm:text-6xl xl:text-[84px] leading-[1.04] tracking-[-0.05em]"
          >
            Schedule
          </h2>
          <p
            data-scroll-rise
            data-scroll-y="30"
            className="font-crimson-pro font-light text-[#f2f2f2] text-base sm:text-lg leading-relaxed mt-3 sm:mt-4 max-w-[600px]"
          >
            From registration to the final build, here&apos;s how Fable: Chapter
            01 unfolds. Tap a milestone to see what&apos;s coming up.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] gap-8 lg:gap-12 items-start">
          {/* Interactive timeline */}
          <ol className="flex flex-col gap-2.5 sm:gap-3">
            {SCHEDULE.map((item, index) => {
              const isCurrent = index === 0;
              const isActive = activePhase === index;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setActivePhase(index)}
                    aria-pressed={isActive}
                    className={`w-full flex items-center justify-between gap-2 rounded-[20px] border h-[64px] sm:h-[74px] lg:h-[84px] px-4 sm:px-6 lg:pl-9 lg:pr-6 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eaffab] ${
                      isCurrent
                        ? "bg-[#e5e5e5] border-[#2e2e2e] rounded-[100px] text-[#2552f2]"
                        : "border-white text-[#92b6ff] hover:bg-white/10"
                    } ${isActive ? "ring-2 ring-[#eaffab] ring-offset-2 ring-offset-[#2551f2]" : ""}`}
                  >
                    <span className="font-crimson-pro font-normal text-lg sm:text-2xl lg:text-[32px] leading-none tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span
                      className={`font-crimson-pro font-normal text-xs sm:text-base lg:text-xl leading-none tracking-[-0.06em] whitespace-nowrap shrink-0 ${
                        isCurrent ? "text-[#2552f2]" : "text-white"
                      }`}
                    >
                      {item.date}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Green showcase box containing the growing flower */}
          <div
            data-scroll-rise
            data-scroll-y="48"
            data-scroll-scale="0.94"
          >
            <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] rounded-[32px] sm:rounded-[44px] lg:rounded-[56px] border-4 border-[#bd193a] overflow-hidden flex items-center justify-center">
              {STAGE_GRADIENTS.map((gradient, index) => (
                <div
                  key={index}
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none"
                  style={{
                    backgroundImage: gradient,
                    opacity: activePhase === index ? 1 : 0,
                  }}
                />
              ))}
              <GrowthFlower
                stage={activeStage}
                className="relative size-[155px] sm:size-[190px] lg:size-[225px]"
              />
            </div>
            <div className="mt-4 sm:mt-5">
              <h3 className="font-space font-normal text-white text-xl sm:text-2xl lg:text-[32px] leading-tight tracking-[-0.03em]">
                {SCHEDULE[activePhase].title}
              </h3>
              <p className="font-crimson-pro font-light text-[#dbe4ff] text-sm sm:text-base lg:text-lg leading-snug mt-2">
                {SCHEDULE[activePhase].desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
