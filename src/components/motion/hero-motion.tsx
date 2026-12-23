"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Hero entrance: heading/text/buttons stagger in, then the preview rises, then
 * the progress bar fills. Transform and opacity only; nothing animates under
 * prefers-reduced-motion, and content is visible with JavaScript disabled
 * because this uses gsap.from() exclusively.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const staggerGroup = root.querySelector("[data-hero-stagger]");
        const preview = root.querySelector("[data-preview]");
        const bar = root.querySelector("[data-progress-bar]");

        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        if (staggerGroup) {
          tl.from(Array.from(staggerGroup.children), {
            y: 24,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.08,
          });
        }

        if (preview) {
          tl.from(preview, { y: 48, autoAlpha: 0, duration: 0.8 }, "<0.2");
        }

        if (bar) {
          tl.from(bar, { scaleX: 0, transformOrigin: "left center", duration: 0.6 }, "<0.3");
        }
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}