"use client";

import { useEffect } from "react";

/**
 * Pixel twinkle repaints SVG pixels every frame. Pause it for flowers that are off-screen so
 * only visible ones cost anything (this is what keeps scrolling smooth on phones).
 */
export function TwinkleGovernor() {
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
