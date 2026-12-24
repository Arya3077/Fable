"use client";

import { ArrowRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useLayoutEffect;

const STATS = [
  {
    bloom: "/assets/stat-bloom-24hours.svg",
    bloomClass: "w-[96px] h-[92px]",
    value: "24 hours",
    valueColor: "text-[#394b2d]",
    description:
      "Fable: Chapter 01 will be conducted over a time-period of 24 hours",
  },
  {
    bloom: "/assets/stat-bloom-60k.svg",
    bloomClass: "w-[98px] h-[102px] rotate-[17deg]",
    value: "₹60k",
    valueColor: "text-[#704852]",
    description:
      "A massive prize pool of 60k INR for the winners of Fable: Chapter 01",
  },
  {
    bloom: "/assets/stat-bloom-20teams.svg",
    bloomClass: "w-[88px] h-[92px]",
    value: "20 teams",
    valueColor: "text-[#385381]",
    description:
      "We’ll have 20 teams competing against each other for a better future.",
  },
] as const;

export function AboutSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!headingRef.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = headingRef.current.querySelectorAll<HTMLElement>(
      "[data-about='headline-line']",
    );

    if (reduceMotion) {
      gsap.set(lines, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(lines, { autoAlpha: 0, x: -60 });
    }, headingRef);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;

        ctx.add(() => {
          gsap.to(lines, {
            autoAlpha: 1,
            x: 0,
            duration: 0.9,
            ease: "power2.out",
            stagger: 0.12,
            clearProps: "transform,opacity,visibility",
            overwrite: "auto",
          });
        });

        observer.disconnect();
      },
      { threshold: 0.25 },
    );

    observer.observe(headingRef.current);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-svh w-full bg-[#ebebeb] overflow-hidden px-5 sm:px-12 lg:px-20 pt-28 sm:pt-36 pb-16 sm:pb-20 flex flex-col justify-between"
    >
      {/* Top-left & Bottom-left/right corner frame accents */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-center gap-6 absolute top-7 left-6 pointer-events-none select-none"
      >
        <img alt="" src="/assets/corner-flower-blue.png" className="size-[22px]" />
        <div className="h-[2px] w-[220px] lg:w-[280px] bg-[#b8668f]/60" />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-20 left-[34px] w-[2px] h-[240px] bg-[#b8668f]/60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute bottom-10 left-8 pointer-events-none select-none"
      >
        <img
          alt=""
          src="/assets/corner-flower-blue.png"
          className="size-[22px] rotate-180"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:flex items-center gap-6 absolute bottom-10 right-8 pointer-events-none select-none"
      >
        <div className="h-[2px] w-[220px] lg:w-[280px] bg-[#b8668f]/60" />
        <img
          alt=""
          src="/assets/corner-flower-blue.png"
          className="size-[22px] rotate-180"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:block absolute bottom-20 right-[42px] w-[2px] h-[240px] bg-[#b8668f]/60 pointer-events-none"
      />

      {/* Top-right blue pixel flower */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute -top-24 -right-20 w-[400px] h-[400px] pointer-events-none select-none -rotate-[28.7deg]"
      >
        <img
          alt=""
          src="/assets/about-blue-bloom.svg"
          className="size-full object-contain"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1520px] w-full mx-auto flex flex-col gap-4 lg:gap-14 my-auto">
        <div className="flex flex-col gap-2 lg:gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Staggered Display Headline */}
            <h2
              ref={headingRef}
              className="font-space font-normal text-[#393939] text-[2rem] min-[400px]:text-4xl sm:text-6xl xl:text-[84px] leading-[1.04] tracking-[-0.05em]"
            >
              <span data-about="headline-line" className="block sm:pl-12 lg:pl-28">
                Grown for
              </span>
              <span data-about="headline-line" className="block">
                spaces, people
              </span>
              <span data-about="headline-line" className="block sm:pl-12 lg:pl-28">
                and moments
              </span>
            </h2>

            {/* Register Pill CTA */}
            <div className="shrink-0 self-start lg:self-center sm:mask-l-from-2">
              <a
                href="#faqs"
                className="group inline-flex items-center justify-between gap-2 sm:gap-8 bg-[#d9d9d9] border-[3px] border-dashed border-[#2551f2] rounded-full pl-6 sm:pl-9 pr-2.5 sm:pr-3 py-2 sm:py-2.5 hover:bg-[#d0d0d0] transition-colors"
              >
                <span className="font-space font-normal text-[#2551f2] text-2xl sm:text-4xl xl:text-[44px] leading-none tracking-[-0.05em]">
                  register
                </span>
                <span className="flex items-center justify-center bg-[#2551f2] group-hover:bg-[#1b41cf] text-white rounded-full w-20 sm:w-28 h-11 sm:h-14 transition-colors">
                  <ArrowRight className="size-6 sm:size-8 stroke-[1.75]" />
                </span>
              </a>
            </div>
          </div>

          {/* Right-aligned description */}
          <div className="flex justify-end">
            <p className="font-crimson-pro font-normal text-[#7f7f7f] text-base sm:text-lg leading-relaxed max-w-[600px] text-left lg:text-right">
              Fable: Chapter 01 is a national-level 24-hour hackathon by μLearn
              CEM, bringing builders together to create, collaborate, and explore
              what&apos;s possible.
            </p>
          </div>
        </div>

        {/* 3 Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 pt-4">
          {STATS.map((stat) => (
            <div key={stat.value} className="flex flex-col items-start">
              <div className="h-[92px] flex items-end mb-2">
                <img
                  alt=""
                  src={stat.bloom}
                  className={`${stat.bloomClass} object-contain`}
                />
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
    </section>
  );
}
