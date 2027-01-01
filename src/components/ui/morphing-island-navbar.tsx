"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "cn";

export type IslandNavItem = {
  id: string;
  label: string;
  href: string;
};

type Props = {
  navItems: IslandNavItem[];
  className?: string;
};

/**
 * Floating pill nav. A single sliding pill tracks the hovered or focused item.
 * The page's sections all live on one screen and every link has one clear
 * destination, so there is no dropdown here — each item is a plain anchor.
 *
 * The nav itself carries no surface: in the header it sits inside the shared
 * logo/links/CTA pill, which provides the glass. The sliding mint pill still
 * tracks the active item.
 */
export function MorphingIslandNavbar({ navItems, className }: Props) {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      onMouseLeave={() => setActiveId(null)}
    >
      <nav aria-label="Main" className="relative flex items-center gap-1 p-1.5">
        {navItems.map((item) => {
          const isActive = activeId === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              className={cn(
                "relative z-10 inline-flex min-h-11 items-center rounded-full px-4 text-[13px] font-medium tracking-tight transition-colors duration-200",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isActive ? "text-foreground" : "text-subtle hover:text-foreground",
              )}
            >
              {/* Sliding background pill */}
              {isActive && (
                <motion.span
                  layoutId="island-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-mint"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}