"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TracksSection } from "@/components/sections/TracksSection";

type IntroPhase = "loading" | "grid" | "scene" | "content";

const IntroContext = createContext<IntroPhase>("content");

export function useIntroPhase() {
  return useContext(IntroContext);
}

const HERO_IMAGES = [
  "/assets/hero-grid-pattern.png",
  "/assets/hero-flower.svg",
  "/assets/hero-leaf.svg",
  "/assets/hero-eyebrow-flower.png",
  "/assets/hero-shoulder-vine.svg",
  "/assets/bottom-leaf-hero.svg",
  "/assets/hero-character-avatar.png",
  "/assets/hero-vine.svg",
  "/assets/headflower.svg",
  "/assets/ce-muttathara-emblem.png",
  "/assets/mulearn-cem.svg",
];

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // don't block intro on a failed asset
    img.src = src;
    if (img.complete) resolve();
  });
}

export function HomeShell() {
  const [phase, setPhase] = useState<IntroPhase>("loading");

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const run = async () => {
      const minLoader = wait(2200);
      await Promise.all([minLoader, ...HERO_IMAGES.map(preloadImage)]);
      if (cancelled) return;

      // Reveal the grid/background first.
      setPhase("grid");
      await wait(350);
      if (cancelled) return;

      // Pop in the flower, navbar, and avatar.
      setPhase("scene");
      await wait(800);
      if (cancelled) return;

      // Then reveal the headline and CTA.
      setPhase("content");
    };

    void run();

    return () => {
      cancelled = true;
      for (const t of timers) window.clearTimeout(t);
    };
  }, []);

  const showLoader = phase === "loading";
  const value = useMemo(() => phase, [phase]);

  return (
    <IntroContext.Provider value={value}>
      <div className="min-h-screen w-full overflow-x-clip">
        <div
          aria-hidden={!showLoader}
          className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#2551f2] transition-opacity duration-500 ${
            showLoader ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-5" aria-label="Loading" role="status">
            <img
              src="/assets/hero-eyebrow-flower.png"
              alt=""
              aria-hidden="true"
              className="size-16 sm:size-20 object-contain animate-[spin_12s_linear_infinite] motion-reduce:animate-none"
            />
            <p className="font-space text-[11px] uppercase tracking-[0.35em] text-[#f8f8f8]/80">
              Loading
            </p>
          </div>
        </div>

        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <TracksSection />
          <FaqSection />
        </main>
      </div>
    </IntroContext.Provider>
  );
}
