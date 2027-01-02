"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useIntroPhase } from "@/components/HomeShell";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "home", href: "#home" },
  { id: "about", label: "about", href: "#about" },
  { id: "tracks", label: "tracks", href: "#tracks" },
  { id: "prizes", label: "prizes", href: "#prizes" },
  { id: "faqs", label: "faqs", href: "#faqs" },
] as const;

export function Navbar() {
  const introPhase = useIntroPhase();
  const showNav = introPhase === "scene" || introPhase === "content";
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu when moving to a desktop-sized viewport or on Escape.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    // Full-width, click-through container. Its width is the reference for `cqw`, so the bar inside
    // can slide between centered and left-aligned with a transform only (smooth, no layout work).
    <header
      aria-hidden={!showNav}
      className={cn(
        "fixed inset-x-0 top-4 sm:top-5 md:top-8 z-50 pointer-events-none [container-type:inline-size] ease-out",
        showNav
          ? "translate-y-0 opacity-100 transition-[translate,opacity] duration-700"
          : "-translate-y-6 opacity-0 transition-[translate,opacity] duration-500"
      )}
    >
      <div
        className={cn(
          "mx-auto w-(--nav-w) [--nav-w:min(calc(100cqw-1.5rem),897px)] sm:[--nav-w:min(calc(100cqw-2rem),897px)] [--nav-left:2rem] lg:[--nav-left:3rem] transition-[translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[translate]",
          showNav && "pointer-events-auto",
          active === "home" &&
            "md:[translate:calc(var(--nav-left)-(100cqw-var(--nav-w))/2)_0]"
        )}
      >
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-2 bg-[#ebebeb]/95 md:backdrop-blur-md rounded-full px-3 sm:px-8 py-2 sm:py-3 shadow-[0_8px_32px_rgba(37,81,242,0.18)] border border-white/60"
      >
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex flex-col items-start leading-none shrink-0 pl-1 sm:pl-3"
        >
          <span className="font-space font-semibold text-[#aa2266] text-2xl sm:text-[32px] leading-[0.85] tracking-[-1.5px]">
            Fable
          </span>
          <span className="font-space font-medium text-[#634343] text-[8px] sm:text-[9px] tracking-[2.4px] uppercase mt-1 pl-0.5">
            CHAPTER: 01
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1 sm:gap-3 md:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActive(item.id)}
                className={cn(
                  "font-space uppercase text-xs sm:text-sm tracking-[0.54px] text-[#2551f2] px-2.5 sm:px-3.5 py-1.5 rounded-full transition-colors",
                  isActive
                    ? "bg-[#d9d9d9] font-bold"
                    : "font-normal hover:bg-[#d9d9d9]/50"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="md:hidden flex items-center justify-center size-10 rounded-full text-[#2551f2] hover:bg-[#d9d9d9]/60 transition-colors"
          >
            {menuOpen ? (
              <X className="size-5 stroke-[2]" />
            ) : (
              <Menu className="size-5 stroke-[2]" />
            )}
          </button>

          <a
            href="https://makemypass.com/event/fable-chapter-1"
            data-umami-event="register-click-navbar"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            aria-label="Register for Fable Chapter 01"
            className="flex items-center justify-end pr-2.5 sm:pr-4 bg-[#2551f2] hover:bg-[#1b41cf] text-white rounded-full w-12 sm:w-20 h-9 sm:h-11 transition-colors shrink-0"
          >
            <ArrowRight className="size-[18px] sm:size-6 stroke-[2.75]" />
          </a>
        </div>
      </nav>

      {/* Mobile navigation panel */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={cn(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
          menuOpen
            ? "max-h-72 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile Navigation"
          className="mt-2 flex flex-col gap-1 rounded-[28px] border border-white/60 bg-[#ebebeb]/95 md:backdrop-blur-md p-2.5 shadow-[0_8px_32px_rgba(37,81,242,0.18)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActive(item.id);
                  setMenuOpen(false);
                }}
                className={cn(
                  "font-space uppercase text-sm tracking-[0.54px] text-[#2551f2] px-4 py-3 rounded-2xl transition-colors",
                  isActive
                    ? "bg-[#d9d9d9] font-bold"
                    : "font-normal hover:bg-[#d9d9d9]/50"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
      </div>
    </header>
  );
}
