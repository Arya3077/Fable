"use client";

import { useState } from "react";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import bloom from "@/data/pixel-blooms/stat-bloom-24hours.json";

/** A pixel flower that spins as it carries you back to the top of the page. */
export function BackToTopFlower() {
  const [spinning, setSpinning] = useState(false);

  const handleClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 900);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="group flex flex-col items-center gap-1.5 text-[#ebebeb]/80 hover:text-[#eaffab] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eaffab] rounded-md p-1"
    >
      <PixelBloom
        data={bloom as PixelBloomData}
        className={`size-12 sm:size-14 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
          spinning ? "animate-[bloom-spin_0.9s_cubic-bezier(0.22,1,0.36,1)]" : ""
        }`}
      />
      <span className="font-space text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">back to top</span>
    </button>
  );
}
