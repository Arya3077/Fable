"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useLayoutEffect;

/**
 * Continuous, bidirectional scroll-driven animations for the whole page.
 *
 * Every tween uses `scrub`, so scrolling down plays it forward and scrolling up
 * reverses it. Content is never faded to invisible (persistent visibility):
 * only position, scale, and rotation are animated.
 *
 * Supported data attributes:
 * - data-scroll-rise       : rises/scales into place on entry (data-scroll-y, data-scroll-scale,
 *                            data-scroll-start, data-scroll-end, data-scroll-origin)
 * - data-scroll-line       : horizontal line draws (value "vertical" draws top-to-bottom,
 *                            data-scroll-origin, data-scroll-start, data-scroll-end)
 * - data-scroll-parallax   : drifts vertically across its section (value = shift in %)
 * - data-scroll-swirl      : rotates across its section (value = degrees from center)
 */
export function useScrollAnimations(rootRef: RefObject<HTMLElement | null>) {
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-scroll-rise]", root).forEach((el) => {
        const ds = el.dataset;
        const y = Number(ds.scrollRiseY ?? 44);
        const scale = Number(ds.scrollRiseScale ?? 0.9);

        gsap.fromTo(
          el,
          {
            y,
            scale,
            transformOrigin: ds.scrollOrigin || "center bottom",
          },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: ds.scrollStart || "top 95%",
              end: ds.scrollEnd || "top 45%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-line]", root).forEach((el) => {
        const ds = el.dataset;
        const vertical = ds.scrollLine === "vertical";
        const from = vertical
          ? { scaleY: 0.12, transformOrigin: ds.scrollOrigin || "center top" }
          : { scaleX: 0.12, transformOrigin: ds.scrollOrigin || "left center" };
        const to = vertical ? { scaleY: 1 } : { scaleX: 1 };

        gsap.fromTo(el, from, {
          ...to,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: ds.scrollStart || "top 95%",
            end: ds.scrollEnd || "top 50%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-parallax]", root).forEach((el) => {
        const shift = Number(el.dataset.scrollParallax || 12);
        gsap.fromTo(
          el,
          { yPercent: shift },
          {
            yPercent: -shift,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-swirl]", root).forEach((el) => {
        const deg = Number(el.dataset.scrollSwirl || 8);
        gsap.fromTo(
          el,
          { rotation: -deg },
          {
            rotation: deg,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [rootRef]);
}
