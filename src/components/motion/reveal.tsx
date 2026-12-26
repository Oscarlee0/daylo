"use client";

import React, { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  /** ScrollTrigger start position, e.g. "top 80%". */
  start?: string;
  /** Vertical rise in pixels. */
  y?: number;
  stagger?: number;
  as?: "div" | "ol" | "ul";
};

/**
 * Reveals direct children as they scroll into view.
 * Uses gsap.from() so content stays visible when JavaScript is off, and does
 * nothing at all under prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  start = "top 80%",
  y = 32,
  stagger = 0.1,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      // The wrapper is often display:contents, which generates no box, so its
      // bounding rect is 0,0,0,0 and ScrollTrigger would fire every trigger at
      // page load. Measure the real section instead.
      const triggerEl = root.firstElementChild ?? root;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(Array.from(root.children), {
          y,
          autoAlpha: 0,
          duration: 0.6,
          stagger,
          ease: "power2.out",
          scrollTrigger: { trigger: triggerEl, start, once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [start, y, stagger] },
  );

  return React.createElement(Tag, { ref, className }, children);
}

