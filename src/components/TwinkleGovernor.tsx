"use client";

import { useEffect } from "react";

/**
 * Pixel twinkle repaints SVG pixels every frame. Pause it for flowers that are off-screen so
 * only visible ones cost anything (this is what keeps scrolling smooth on phones).
 */
export function TwinkleGovernor() {
  // On touch devices, freeze the repaint-heavy animations (twinkle, dashed border) while the page is
  // being scrolled and resume right after, so scrolling gets the whole frame budget.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const root = document.documentElement;
    let timer = 0;
    const onScroll = () => {
      root.setAttribute("data-scrolling", "");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => root.removeAttribute("data-scrolling"), 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      root.removeAttribute("data-scrolling");
    };
  }, []);

  useEffect(() => {
    const flowers = Array.from(document.querySelectorAll<SVGElement>("svg[data-twinkle]"));
    if (flowers.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.removeAttribute("data-paused");
          else entry.target.setAttribute("data-paused", "");
        }
      },
      { rootMargin: "120px" },
    );

    flowers.forEach((flower) => {
      flower.setAttribute("data-paused", "");
      observer.observe(flower);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
