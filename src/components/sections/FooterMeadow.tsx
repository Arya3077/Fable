"use client";

import { useEffect, useRef } from "react";
import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import flower1 from "@/data/pixel-blooms/flower-1.json";
import flower2 from "@/data/pixel-blooms/flower-2.json";
import flower3 from "@/data/pixel-blooms/flower-3.json";

const TYPES = [flower1, flower2, flower3] as PixelBloomData[];

// [flower type, width in px (desktop), sway seconds, sway delay seconds, hide on mobile]
const MEADOW: [number, number, number, number, boolean][] = [
  [0, 70, 4.6, 0, false],
  [2, 52, 5.4, 0.8, true],
  [1, 58, 4.9, 1.6, false],
  [0, 46, 5.8, 0.4, true],
  [2, 76, 4.4, 2.1, false],
  [1, 50, 5.1, 1.1, true],
  [0, 64, 5.6, 2.6, false],
  [2, 44, 4.8, 0.2, true],
  [1, 72, 5.3, 1.9, false],
  [0, 54, 4.7, 3.0, true],
  [2, 68, 5.9, 0.6, false],
  [1, 48, 5.0, 2.3, true],
  [0, 74, 4.5, 1.3, false],
  [2, 56, 5.5, 2.8, true],
  [1, 62, 4.9, 0.9, false],
  [0, 50, 5.7, 1.7, true],
];

/** Row of pixel flowers that sway in the breeze and lean away from the cursor. */
export function FooterMeadow() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // The cursor lean is mouse-only; skip it on touch screens and for reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-lean]"));
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of items) {
          const rect = el.getBoundingClientRect();
          const dx = rect.left + rect.width / 2 - event.clientX;
          const dy = Math.abs(event.clientY - (rect.top + rect.height / 2));
          const strength = Math.max(0, 1 - Math.abs(dx) / 190) * Math.max(0, 1 - dy / 280);
          el.style.setProperty("--lean", String(Math.sign(dx) * strength * 18));
        }
      });
    };
    const reset = () => items.forEach((el) => el.style.setProperty("--lean", "0"));

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="relative">
      <div className="flex items-end justify-between gap-1 sm:gap-2 px-2">
        {MEADOW.map(([type, width, sway, delay, mobileHidden], i) => (
          <div
            key={i}
            data-lean
            className={`${mobileHidden ? "hidden sm:block" : ""} shrink-0 origin-bottom transition-[rotate] duration-500 ease-out [rotate:calc(var(--lean,0)*1deg)]`}
            style={{ width: `clamp(${Math.round(width * 0.55)}px, ${(width / 14.4).toFixed(2)}vw, ${width}px)` }}
          >
            <div
              className="origin-bottom motion-safe:animate-[meadow-sway_var(--d)_ease-in-out_var(--delay)_infinite]"
              style={{ "--d": `${sway}s`, "--delay": `${-delay}s` } as React.CSSProperties}
            >
              <PixelBloom data={TYPES[type]} twinkle={false} className="w-full h-auto block" />
            </div>
          </div>
        ))}
      </div>
      {/* Pixel-grass ground the flowers grow out of */}
      <div className="h-3 sm:h-4 bg-[#3f5a1f]" />
      <div className="h-1.5 sm:h-2 bg-[#2c4016]" />
    </div>
  );
}
