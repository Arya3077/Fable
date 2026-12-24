"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useIntroPhase } from "@/components/HomeShell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useLayoutEffect;

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const introPhase = useIntroPhase();
  const showGrid = introPhase !== "loading";
  const showScene = introPhase === "scene" || introPhase === "content";
  const showContent = introPhase === "content";

  useIsomorphicLayoutEffect(() => {
    if (!root.current) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = root.current.querySelectorAll<HTMLElement>(
      "[data-hero='fable-bar'], [data-hero='headline'], [data-hero='cta']",
    );

    if (!showContent) {
      // Keep hero text/CTA hidden until the intro reveals them.
      gsap.set(targets, { autoAlpha: 0 });
      return;
    }

    if (reduceMotion) {
      gsap.set(targets, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.fromTo(
        "[data-hero='fable-bar']",
        { y: 80, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.6, clearProps: "transform,opacity,visibility" },
      );

      tl.fromTo(
        "[data-hero='headline']",
        { x: -50, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.12,
          clearProps: "transform,opacity,visibility",
        },
        "-=0.7",
      );

      tl.fromTo(
        "[data-hero='cta']",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.15,
          clearProps: "transform,opacity,visibility",
        },
        "-=0.45",
      );
    }, root);

    return () => ctx.revert();
  }, [showContent]);

  return (
    <section
      ref={root}
      id="home"
      className="relative min-h-svh w-full bg-[#2551f2] overflow-hidden flex flex-col justify-center items-center px-0 sm:px-6 pt-28 pb-24"
    >
      {/* Tiled pixel grid pattern */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none bg-repeat transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          showGrid ? "opacity-20" : "opacity-0"
        }`}
        style={{
          backgroundImage: 'url("/assets/hero-grid-pattern.png")',
          backgroundSize: "50px 50px",
        }}
      />

      {/* Top-right corner magenta pixel-art flower */}
      <div
        aria-hidden="true"
        className={`absolute -top-2 -right-3 w-[clamp(158px,48vw,230px)] sm:-top-16 sm:-right-12 sm:w-[260px] sm:h-[296px] md:-top-20 md:-right-14 md:w-[330px] md:h-[376px] lg:-top-24 lg:-right-16 lg:w-[410px] lg:h-[468px] pointer-events-none select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          showScene
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-6 scale-90"
        }`}
      >
        <div
          data-scroll-parallax="10"
          data-scroll-swirl="6"
          className="relative size-full"
        >
          <img
            alt=""
            src="/assets/hero-flower.svg"
            className="h-auto w-full object-contain sm:size-full origin-bottom motion-safe:animate-[hero-flower-bob_4.5s_ease-in-out_infinite]"
          />

          {/* Leaves falling directly from the flower */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-[42%]"
          >
            <div className="absolute right-[2%] top-0 w-[clamp(58px,17vw,86px)] sm:w-[110px] md:w-[140px] lg:w-[185px]">
              <img
                alt=""
                src="/assets/hero-leaf.svg"
                className="size-full object-contain animate-[hero-leaf-fall_4.5s_linear_infinite] motion-reduce:animate-none"
              />
            </div>
            <div className="absolute right-[24%] top-[6%] w-[clamp(40px,12vw,62px)] sm:w-[72px] md:w-[90px] lg:w-[118px]">
              <img
                alt=""
                src="/assets/hero-leaf.svg"
                className="size-full object-contain animate-[hero-leaf-fall-alt_5.8s_linear_1.2s_infinite] motion-reduce:animate-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-left Character Avatar + Vines, Foliage & Head Flowers (aligned to 500x608 ref box) */}
      <div
        aria-hidden="true"
        className={`absolute bottom-0 left-0 w-[135px] h-[164px] min-[360px]:w-[150px] min-[360px]:h-[183px] sm:w-[230px] sm:h-[280px] md:w-[285px] md:h-[346px] lg:w-[335px] lg:h-[407px] pointer-events-none select-none transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
          showScene
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        <div
          data-scroll-parallax="8"
          className="pointer-events-none relative size-full"
        >
          {/* Profile vine behind neck and shoulder */}
          <img
            alt=""
            src="/assets/hero-shoulder-vine.svg"
            className="absolute left-[8%] bottom-0 w-[56%] h-[19.1%] object-contain"
          />
          {/* Bottom-left shoulder grass tufts */}
          <img
            alt=""
            src="/assets/bottom-leaf-hero.svg"
            className="absolute left-[57%] bottom-0 w-[30.8%] h-[19.1%] object-contain origin-bottom animate-[hero-grass-breeze_6s_ease-in-out_infinite] motion-reduce:animate-none"
          />
          {/* Red avatar */}
          <div className="pointer-events-auto absolute left-[-75.4%] top-0 h-[111.3%] w-[174.2%] origin-bottom motion-safe:animate-[hero-avatar-float_10s_ease-in-out_infinite]">
            <img
              alt=""
              src="/assets/hero-character-avatar.png"
              className="size-full max-w-none object-contain origin-bottom motion-safe:hover:animate-[hero-avatar-bounce_1s_ease-in-out_infinite]"
            />
          </div>
          {/* Profile vine from flower crown */}
          <img
            alt=""
            src="/assets/hero-vine.svg"
            className="absolute left-0 top-[37.2%] w-[25.2%] h-[51.8%] object-contain origin-bottom animate-[hero-breeze_5s_ease-in-out_infinite] motion-reduce:animate-none"
          />
          {/* Head flowers (pink, red & blue pixel art) */}
          <img
            alt=""
            src="/assets/headflower.svg"
            className="absolute left-[-30%] top-[7.2%] w-[89.6%] max-w-none h-[58.7%] object-contain origin-bottom-right animate-[hero-breeze_5s_ease-in-out_infinite] motion-reduce:animate-none"
          />
        </div>
      </div>

      {/* Main Hero Lockup */}
      <div className="relative z-10 w-fit max-w-full mx-auto flex flex-col items-start -translate-y-3 sm:translate-y-0">
        {/* Eyebrow */}
        <div className="flex items-center justify-start gap-2.5 mb-2">
          <img
            alt=""
            src="/assets/hero-eyebrow-flower.png"
            className={cn(
              "size-7 sm:size-8 object-contain animate-[spin_10s_linear_infinite] motion-reduce:animate-none transition-opacity duration-500",
              showContent ? "opacity-100" : "opacity-0",
            )}
          />
          <p
            data-hero="headline"
            className="font-crimson-pro font-medium text-base sm:text-xl lg:text-2xl text-white leading-none"
          >
            the space between
          </p>
        </div>

        {/* Title + Vertical Badge */}
        <div className="relative flex w-fit items-stretch gap-2.5 min-[360px]:gap-3 sm:gap-4">
          {/* Vertical dark pill bar */}
          <div
            data-hero="fable-bar"
            className={cn(
              "group -mb-6 flex w-9 shrink-0 items-center justify-center bg-[#333333] py-5 min-[360px]:w-11 sm:mb-0 sm:w-11 transition-all duration-300 ease-out hover:bg-[#1f1f1f] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.28)]",
              !showContent && "invisible",
            )}
          >
            <span className="font-crimson-text text-[#f8f8f8] text-[15px] min-[360px]:text-lg sm:text-lg lg:text-xl tracking-wide whitespace-nowrap -rotate-90 transition-all duration-300 group-hover:tracking-[0.18em] group-hover:text-white">
              FABLE: CHAPTER 01
            </span>
          </div>

          {/* IDEA & REALITY + Buttons */}
          <div className="flex flex-col items-start text-left">
            <h1
              data-hero="headline"
              className={cn(
                "font-space font-bold text-[#f8f8f8] text-4xl min-[360px]:text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] tracking-tight",
                !showContent && "invisible",
              )}
            >
              IDEA
            </h1>

            <div className="mt-2.5 mb-3 flex flex-wrap items-center justify-start gap-2.5 min-[360px]:gap-3 sm:mt-1 sm:mb-3 sm:flex-nowrap sm:justify-start sm:gap-4">
              <span
                data-hero="headline"
                className={cn(
                  "shrink-0 font-space font-bold text-[#f8f8f8] text-4xl min-[360px]:text-5xl leading-[0.84] sm:mr-3 sm:text-7xl lg:text-[104px]",
                  !showContent && "invisible",
                )}
              >
                &amp;
              </span>

              <div className="relative z-10 flex flex-wrap items-center justify-start gap-2 min-[360px]:gap-3 sm:gap-4">
                <a
                  data-hero="cta"
                  href="#about"
                  className={cn(
                    buttonVariants(),
                    "group h-auto bg-[#333333] hover:bg-[#1f1f1f] border border-dashed border-[#cfcfcf] rounded-none text-[#ebeaea] font-space font-normal text-sm max-[359px]:px-4 max-[359px]:py-2.5 min-[360px]:text-base min-[360px]:px-5 min-[360px]:py-3 sm:text-xl sm:px-8 sm:py-4 lg:text-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.28)] hover:border-white active:translate-y-0 active:shadow-none",
                    !showContent && "invisible",
                  )}
                >
                  <span className="inline-block transition-transform duration-300 group-hover:tracking-[0.08em]">
                    REGISTER
                  </span>
                </a>

                <a
                  data-hero="cta"
                  href="#tracks"
                  className={cn(
                    buttonVariants(),
                    "group h-auto bg-[#e5e5e5] hover:bg-white border border-[#2e2e2e] rounded-[16px] text-[#2552f2] font-space font-normal text-sm max-[359px]:px-4 max-[359px]:py-2.5 min-[360px]:text-base min-[360px]:px-6 min-[360px]:py-3 sm:text-xl sm:px-9 sm:py-4 lg:text-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:border-[#2551f2] active:translate-y-0 active:shadow-none",
                    !showContent && "invisible",
                  )}
                >
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    Explore
                  </span>
                </a>
              </div>
            </div>

            <div
              data-hero="headline"
              className={cn(
                "font-space font-bold text-[#f8f8f8] text-4xl min-[360px]:text-5xl sm:text-7xl lg:text-[104px] leading-[0.84] tracking-tight",
                !showContent && "invisible",
              )}
            >
              REALITY
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right Partner Logos */}
      <div
        data-scroll-parallax="8"
        className="absolute bottom-3 right-3 z-10 flex items-end gap-2 min-[360px]:gap-4 sm:bottom-8 sm:right-10 sm:gap-8"
      >
        <div className="flex flex-col items-center">
          <img
            alt="CE Muttathara Emblem"
            src="/assets/ce-muttathara-emblem.png"
            className="h-6 min-[360px]:h-8 sm:h-14 w-auto object-contain"
          />
          <span className="font-jakarta text-white text-[7px] min-[360px]:text-[8px] sm:text-xs tracking-wide mt-1">
            CE MUTTATHARA
          </span>
        </div>

        <div className="flex flex-col items-end pb-1">
          <img
            alt="I�Learn CEM"
            src="/assets/mulearn-cem.svg"
            className="h-5 min-[360px]:h-7 sm:h-10 w-auto"
          />
        </div>
      </div>
    </section>
  );
}
