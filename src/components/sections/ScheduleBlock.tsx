"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import scheduleBloom from "@/data/pixel-blooms/schedule-bloom.json";
import { GrowthFlower, type GrowthStage } from "@/components/sections/GrowthFlower";

const SCHEDULE = [
  {
    label: "Registrations Open",
    title: "Doors are open",
    date: "Dec 28",
    desc: "Registrations for Fable: Chapter 01 open on Dec 28. Gather your team of 3-4 and sign up before Jan 07.",
  },
  {
    label: "Registrations Close",
    title: "Last call",
    date: "Jan 07",
    desc: "Last call! Registrations close on Jan 07, so lock in your team before the doors shut.",
  },
  {
    label: "Shortlisting",
    title: "The big shortlist",
    date: "Jan 08-09",
    desc: "We read every idea and pick the teams with the strongest ones, so make your pitch count. Fingers crossed.",
  },
  {
    label: "Announce Participants",
    title: "You’re in?",
    date: "Jan 09",
    desc: "Shortlisted teams are announced on Jan 09. The ₹300 per head fee is collected only after you're shortlisted.",
  },
  {
    label: "Join us at Fable",
    title: "Let’s build",
    date: "Jan 16-17",
    desc: "Show up, build for 24 hours and turn your idea into reality. Food and power naps are on us.",
  },
] as const;

// Showcase background per stage: soft blue tints that drift toward the brand pink as the flower blooms.
const STAGE_GRADIENTS = [
  "linear-gradient(to bottom, #c9dbff, #eef3ff 91%)",
  "linear-gradient(to bottom, #d0d8ff, #f1eeff 91%)",
  "linear-gradient(to bottom, #dbd3ff, #f6eaff 91%)",
  "linear-gradient(to bottom, #e9cfff, #fbe6fa 91%)",
  "linear-gradient(to bottom, #f8afff, #ffeaf6 91%)",
] as const;

export function ScheduleBlock() {
  const [activePhase, setActivePhase] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  // Pin the section and step through the milestones as the user scrolls.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: `+=${SCHEDULE.length * 110}%`,
      pin: true,
      // Settle on one milestone at a time so a hard swipe can't fly past them.
      snap: {
        snapTo: (value) => {
          const n = SCHEDULE.length;
          const i = Math.min(n - 1, Math.max(0, Math.floor(value * n)));
          return (i + 0.5) / n;
        },
        duration: { min: 0.25, max: 0.6 },
        delay: 0.08,
        ease: "power2.inOut",
      },
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const i = Math.min(SCHEDULE.length - 1, Math.floor(self.progress * SCHEDULE.length));
        setActivePhase((prev) => (prev === i ? prev : i));
      },
    });
    return () => trigger.kill();
  }, []);

  const activeStage = (activePhase + 1) as GrowthStage;

  return (
    <div ref={rootRef} className="relative min-h-svh w-full bg-[#2551f2] overflow-hidden px-5 sm:px-12 lg:px-20 pt-24 sm:pt-36 lg:pt-28 pb-8 sm:pb-20 lg:pb-10 flex flex-col justify-center">
      {/* Decorative Bloom, matching the corner-flower scale of other sections */}
      <PixelBloom
        data={scheduleBloom as PixelBloomData}
        data-scroll-parallax="12"
        data-scroll-swirl="9"
        className="pointer-events-none select-none absolute -top-16 -right-12 w-[170px] sm:-top-20 sm:-right-16 sm:w-[240px] lg:-top-24 lg:-right-20 lg:w-[340px] h-auto"
      />

      <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col gap-5 sm:gap-8 lg:gap-6 my-auto">
        <header className="max-w-[848px]">
          <h2
            data-scroll-rise
            data-scroll-y="44"
            data-scroll-scale="0.96"
            data-scroll-origin="left center"
            className="font-space font-normal text-[#ebebeb] text-[2.5rem] min-[400px]:text-5xl sm:text-6xl xl:text-7xl leading-[1.04] tracking-[-0.05em]"
          >
            Schedule
          </h2>
          <p
            data-scroll-rise
            data-scroll-y="30"
            className="hidden sm:block font-crimson-pro font-light text-[#f2f2f2] text-base sm:text-lg leading-relaxed mt-3 sm:mt-4 max-w-[600px]"
          >
            From registration to the final build, here&apos;s how Fable: Chapter
            01 unfolds. Scroll through the milestones, or tap one to jump to it.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] gap-5 sm:gap-8 lg:gap-12 items-start">
          {/* Interactive timeline */}
          <ol className="flex flex-col gap-1 sm:gap-2">
            {SCHEDULE.map((item, index) => {
              const isActive = activePhase === index;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setActivePhase(index)}
                    aria-pressed={isActive}
                    className={`w-full flex items-center justify-between gap-4 rounded-[24px] px-4 sm:px-7 py-2 sm:py-5 lg:py-3 text-left cursor-pointer transition-[background-color,color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eaffab] ${
                      isActive
                        ? "bg-white/15 text-white"
                        : index < activePhase
                        ? "text-white/25 hover:text-white/80 hover:bg-white/5"
                        : "text-white/45 hover:text-white/80 hover:bg-white/5"
                    }`}
                  >
                    <span className="font-crimson-pro font-normal text-2xl sm:text-4xl lg:text-[34px] xl:text-[38px] leading-none tracking-[-0.03em]">
                      {item.label}
                      <sup className="ml-1.5 align-super font-space text-[10px] sm:text-xs tracking-normal">
                        0{index + 1}
                      </sup>
                    </span>
                    <span className="font-space text-xs sm:text-base lg:text-lg leading-none whitespace-nowrap shrink-0 tracking-[-0.02em]">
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
            <div className="relative h-[150px] sm:h-[320px] lg:h-[300px] rounded-[20px] sm:rounded-[26px] lg:rounded-[32px] overflow-hidden flex items-center justify-center">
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
                className="relative size-[110px] sm:size-[190px] lg:size-[190px]"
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
