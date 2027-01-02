"use client";

import { ArrowRight } from "lucide-react";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import bloom24 from "@/data/pixel-blooms/stat-bloom-24hours.json";
import bloom60k from "@/data/pixel-blooms/stat-bloom-60k.json";
import bloom20 from "@/data/pixel-blooms/stat-bloom-20teams.json";
import aboutBloom from "@/data/pixel-blooms/about-blue-bloom.json";
import { ScheduleBlock } from "@/components/sections/ScheduleBlock";

const STATS = [
  {
    bloom: bloom24 as PixelBloomData,
    bloomClass: "w-[96px] h-[92px]",
    value: "24 hours",
    valueColor: "text-[#394b2d]",
    description:
      "Fable: Chapter 01 will be conducted over a time-period of 24 hours",
  },
  {
    bloom: bloom60k as PixelBloomData,
    bloomClass: "w-[98px] h-[102px] rotate-[17deg]",
    value: "₹50k",
    valueColor: "text-[#704852]",
    description:
      "A massive prize pool of 50k INR for the winners of Fable: Chapter 01",
  },
  {
    bloom: bloom20 as PixelBloomData,
    bloomClass: "w-[88px] h-[92px]",
    value: "20 teams",
    valueColor: "text-[#385381]",
    description:
      "We’ll have 20 teams competing against each other for a better future.",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-[#ebebeb] overflow-hidden">
      <div className="relative min-h-svh w-full px-5 sm:px-12 lg:px-20 pt-28 sm:pt-36 pb-16 sm:pb-20 flex flex-col justify-between">
        {/* Top-left & Bottom-left/right corner frame accents */}
        <div
          aria-hidden="true"
          className="flex items-center gap-6 absolute top-7 left-6 pointer-events-none select-none"
        >
          <div
            data-scroll-rise
            data-scroll-y="24"
            data-scroll-scale="0.65"
            data-scroll-origin="center center"
            data-scroll-start="top 97%"
            data-scroll-end="top 60%"
          >
            <img
              alt=""
              src="/assets/corner-flower-blue.png"
              className="size-[22px] md:size-[16px] lg:size-[22px] motion-safe:animate-[spin_10s_linear_infinite]"
            />
          </div>
          <div
            data-scroll-line
            data-scroll-origin="left center"
            className="h-[2px] w-[150px] sm:w-[220px] md:w-[130px] lg:w-[280px] bg-[#b8668f]/60"
          />
        </div>
        <div
          aria-hidden="true"
          data-scroll-line="vertical"
          data-scroll-origin="center top"
          className="hidden md:block absolute top-20 left-[34px] w-[2px] h-[130px] lg:h-[240px] bg-[#b8668f]/60 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute bottom-10 left-8 pointer-events-none select-none"
        >
          <div
            data-scroll-rise
            data-scroll-y="24"
            data-scroll-scale="0.65"
            data-scroll-origin="center center"
            data-scroll-start="top 115%"
            data-scroll-end="top 96%"
          >
            <img
              alt=""
              src="/assets/corner-flower-blue.png"
              className="size-[22px] md:size-[16px] lg:size-[22px] rotate-180"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="hidden md:flex items-center gap-6 absolute bottom-10 right-8 pointer-events-none select-none"
        >
          <div
            data-scroll-line
            data-scroll-origin="right center"
            data-scroll-start="top 115%"
            data-scroll-end="top 96%"
            className="h-[2px] w-[130px] lg:w-[280px] bg-[#b8668f]/60"
          />
          <div
            data-scroll-rise
            data-scroll-y="24"
            data-scroll-scale="0.65"
            data-scroll-origin="center center"
            data-scroll-start="top 115%"
            data-scroll-end="top 96%"
          >
            <img
              alt=""
              src="/assets/corner-flower-blue.png"
              className="size-[22px] md:size-[16px] lg:size-[22px] motion-safe:animate-[spin_10s_linear_infinite]"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          data-scroll-line="vertical"
          data-scroll-origin="center bottom"
          data-scroll-start="top 100%"
          data-scroll-end="top 72%"
          className="hidden md:block absolute bottom-20 right-[42px] w-[2px] h-[130px] lg:h-[240px] bg-[#b8668f]/60 pointer-events-none"
        />

        {/* Top-right blue pixel flower */}
        <div
          aria-hidden="true"
          data-scroll-parallax="9"
          data-scroll-swirl="7"
          className="hidden md:block absolute [--b:clamp(110px,14vw,420px)] lg:[--b:clamp(240px,15vw,420px)] w-(--b) h-(--b) top-[calc(var(--b)*-0.24)] right-[calc(var(--b)*-0.2)] pointer-events-none select-none"
        >
          <PixelBloom
            data={aboutBloom as PixelBloomData}
            className="size-full -rotate-[28.7deg]"
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col gap-4 lg:gap-14 md:portrait:gap-20 my-auto">
          <div className="flex flex-col gap-2 lg:gap-6 md:portrait:contents">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-5 lg:gap-4 md:portrait:contents">
              {/* Staggered Display Headline */}
              <h2 className="font-space font-normal text-[#393939] text-[50px] max-[375.98px]:text-[45px] sm:text-6xl md:text-5xl md:portrait:text-[68px] lg:text-[56px] xl:text-[80px] md:portrait:order-1 leading-[1.04] tracking-[-0.05em]">
                <span
                  data-scroll-rise
                  data-scroll-y="48"
                  data-scroll-scale="0.96"
                  data-scroll-origin="left center"
                  data-scroll-start="top 98%"
                  data-scroll-end="top 52%"
                  className="block sm:pl-12 md:pl-10 lg:pl-28"
                >
                  Built for
                </span>
                <span
                  data-scroll-rise
                  data-scroll-y="48"
                  data-scroll-scale="0.96"
                  data-scroll-origin="left center"
                  data-scroll-start="top 94%"
                  data-scroll-end="top 48%"
                  className="block"
                >
                  ideas, people
                </span>
                <span
                  data-scroll-rise
                  data-scroll-y="48"
                  data-scroll-scale="0.96"
                  data-scroll-origin="left center"
                  data-scroll-start="top 90%"
                  data-scroll-end="top 44%"
                  className="block sm:pl-12 md:pl-10 lg:pl-28"
                >
                  and possibilities
                </span>
              </h2>

              {/* Register Pill CTA */}
              <div
                data-scroll-rise
                data-scroll-y="36"
                data-scroll-scale="0.94"
                data-scroll-origin="center center"
                className="shrink-0 self-end sm:self-start md:self-center md:mr-[1vw] lg:mr-[3vw] md:portrait:order-4 md:portrait:self-end md:portrait:mr-[3vw] md:portrait:[--s:1.28]"
              >
                <a
                  href="https://makemypass.com/event/fable-chapter-1"
                  data-umami-event="register-click-about"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-between bg-[#d9d9d9] hover:bg-[#d0d0d0] rounded-full transition-[background-color,transform] duration-150 active:scale-[0.96] [--s:1.2] sm:[--s:1.42] md:[--s:1] md:portrait:[--s:1.28] lg:[--s:1.2] xl:[--s:1.95] w-[calc(var(--s)*239px)] h-[calc(var(--s)*53px)] pl-[calc(var(--s)*26px)] pr-[calc(var(--s)*8px)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 239 53"
                    className="pointer-events-none absolute inset-0 size-full"
                  >
                    <rect
                      x="1.065"
                      y="1.065"
                      width="236.87"
                      height="50.87"
                      rx="25.435"
                      fill="none"
                      stroke="#2551f2"
                      strokeWidth="2.13"
                      strokeDasharray="6.82 6.82"
                      className="dash-march motion-safe:animate-[dash-march_1.4s_linear_infinite]"
                    />
                  </svg>
                  <span className="font-space font-normal text-[#2551f2] text-[length:calc(var(--s)*28px)] leading-none tracking-[-0.05em]">
                    register
                  </span>
                  <span className="relative overflow-hidden bg-[#2551f2] group-hover:bg-[#1b41cf] text-white rounded-full transition-colors w-[calc(var(--s)*74px)] h-[calc(var(--s)*33px)]">
                    {/* On hover the arrow shoots out right while a fresh one slides in from the left */}
                    <span className="absolute top-1/2 right-[calc(var(--s)*13px)] -translate-y-1/2 transition-transform duration-300 ease-in group-hover:translate-x-[calc(var(--s)*64px)]">
                      <ArrowRight
                        className="stroke-[2.75]"
                        style={{ width: "calc(var(--s) * 18px)", height: "calc(var(--s) * 18px)" }}
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 right-[calc(var(--s)*13px)] -translate-y-1/2 -translate-x-[calc(var(--s)*64px)] transition-transform duration-300 ease-out delay-150 group-hover:translate-x-0"
                    >
                      <ArrowRight
                        className="stroke-[2.75]"
                        style={{ width: "calc(var(--s) * 18px)", height: "calc(var(--s) * 18px)" }}
                      />
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Right-aligned description */}
            <div className="flex justify-end mt-6 sm:mt-0 md:mt-3 md:portrait:mt-0 md:portrait:order-2">
              <p
                data-scroll-rise
                data-scroll-y="30"
                data-scroll-scale="0.98"
                className="font-crimson-pro font-normal text-[#7f7f7f] text-[17px] leading-relaxed max-w-[600px] text-left md:text-right"
              >
                Fable: Chapter 01 is a national-level <strong className="font-semibold text-[#2551f2]">24-hour hackathon</strong>{" "}
                bringing builders together to create, collaborate, and explore
                what&apos;s possible.
              </p>
            </div>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 pt-4 md:portrait:order-3">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                data-scroll-rise
                data-scroll-y="52"
                data-scroll-scale="0.86"
                data-scroll-start="top 95%"
                data-scroll-end="top 45%"
                className="flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="h-[92px] flex items-end justify-center md:justify-start mb-2">
                  <PixelBloom data={stat.bloom} className={stat.bloomClass} />
                </div>
                <div
                  className={`font-crimson-text font-semibold text-4xl sm:text-[44px] leading-none tracking-[-1.2px] mb-2 ${stat.valueColor}`}
                >
                  {stat.value}
                </div>
                <p className="font-crimson-text font-normal text-sm sm:text-base leading-snug text-black max-w-[270px]">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ScheduleBlock />
    </section>
  );
}
