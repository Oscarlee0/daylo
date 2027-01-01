"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { header, site } from "@/content/site";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { IslandNavLinks } from "./island-nav-links";

export function Header() {
  // The bar floats over the hero. At the top the logo, links and CTA share one
  // pill; once the page is scrolled the desktop bar slides away and the mobile
  // logo + menu fade out. The hero is pulled up underneath, so the band at the
  // top is the hero rather than the empty white body.
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  // One shared pill holds logo, links and CTA. Each sits in its own glass
  // container with gaps between them, so they read as "same container, not
  // touching".
  const shell =
    "flex items-center gap-3 rounded-full border border-border bg-background/80 p-1.5 shadow-[0_8px_30px_rgba(20,32,28,0.06)] backdrop-blur-2xl md:gap-4";
  const piece =
    "flex items-center rounded-full border border-border bg-background/80 backdrop-blur-2xl";

  return (
    <header className="sticky top-0 z-40">
      <div className="container-page flex h-16 max-w-[1160px] items-center justify-between gap-4">
        {/* Desktop: logo + island + CTA in one shared pill, centred. Slides away
            on scroll (the slide lives here so it does not drag the mobile bar). */}
        <motion.div
          animate={scrolled ? { y: -104 } : { y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="hidden w-full items-center justify-center md:flex"
        >
          <div className={shell}>
            <a
              href="#top"
              className={`${piece} px-3.5`}
              aria-label={`${site.name} home`}
            >
              <Logo />
              <span className="ml-2.5 font-heading text-lg font-extrabold tracking-tight">
                {site.name}
              </span>
            </a>

            <IslandNavLinks />

            <a
              href="#signup"
              data-signup-trigger="header"
              className={`${piece} px-1`}
            >
              <span className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
                {header.cta}
              </span>
            </a>
          </div>
        </motion.div>

        {/* Mobile: logo + menu button. Both fade out on scroll. */}
        <motion.div
          animate={scrolled ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex w-full items-center justify-between md:hidden"
        >
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2.5"
            aria-label={`${site.name} home`}
          >
            <Logo />
            <span className="font-heading text-lg font-extrabold tracking-tight">{site.name}</span>
          </a>
          <MobileNav />
        </motion.div>
      </div>
    </header>
  );
}