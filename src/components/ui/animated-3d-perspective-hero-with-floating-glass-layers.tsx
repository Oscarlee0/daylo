"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

/* ------------------------------------------------------------------ */
/* Types */
/* ------------------------------------------------------------------ */

export interface HeroAction {
  label: string;
  /** Renders a link when set, a button otherwise. */
  href?: string;
  onClick?: () => void;
  /** Opens the site's signup dialog, which listens for this attribute. */
  signupSource?: string;
}

export interface ComponentProps {
  badge?: string;
  /** Wrap a phrase in [[double brackets]] to give it the accent colour. */
  title: string;
  subtitle: string;
  primaryAction: HeroAction;
  secondaryAction?: HeroAction;
  /** The big card in the middle of the 3D stage. */
  mainStageContent: React.ReactNode;
  /** Floats at the lower left, in front of the main card. */
  leftFloatingWidget?: React.ReactNode;
  /** Floats at the upper right, even closer to the viewer. */
  rightFloatingWidget?: React.ReactNode;
  className?: string;
}

// How far the stage leans back when the mouse is in the middle.
const REST_TILT = 14;

/* ------------------------------------------------------------------ */
/* Helpers */
/* ------------------------------------------------------------------ */

function renderTitle(title: string) {
  return title
    .split(/(\[\[.+?\]\])/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith("[[") && part.endsWith("]]") ? (
        <span key={i} className="text-primary">
          {part.slice(2, -2)}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    );
}

function ActionButton({ action, variant }: { action: HeroAction; variant: "primary" | "secondary" }) {
  const className = cn(
    "group inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    variant === "primary"
      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
      : "border border-border bg-background text-foreground hover:bg-mint",
  );

  const content = (
    <>
      {action.label}
      {variant === "primary" && (
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const dataAttrs = action.signupSource
    ? { "data-signup-trigger": action.signupSource, href: "#signup" }
    : { href: action.href };

  return action.href || action.signupSource ? (
    <a {...dataAttrs} onClick={action.onClick} className={className}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={action.onClick} className={className}>
      {content}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Component */
/* ------------------------------------------------------------------ */

export function AnimatedPerspectiveHero({
  badge,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  mainStageContent,
  leftFloatingWidget,
  rightFloatingWidget,
  className,
}: ComponentProps) {
  const reduced = !!useReducedMotion();

  /* ----- Mouse position over the whole hero: -0.5 to 0.5 ----- */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 110, damping: 18, mass: 0.7 });
  const y = useSpring(mouseY, { stiffness: 110, damping: 18, mass: 0.7 });

  // The stage tilts toward the cursor.
  const rotateX = useTransform(y, [-0.5, 0.5], [REST_TILT + 8, REST_TILT - 8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

  // Closer layers slide further the other way, which is what sells the depth.
  const leftX = useTransform(x, [-0.5, 0.5], [28, -28]);
  const leftY = useTransform(y, [-0.5, 0.5], [16, -16]);
  const rightX = useTransform(x, [-0.5, 0.5], [46, -46]);
  const rightY = useTransform(y, [-0.5, 0.5], [26, -26]);
  const cardX = useTransform(x, [-0.5, 0.5], [8, -8]);
  const cardY = useTransform(y, [-0.5, 0.5], [5, -5]);

  // A soft highlight on the main card follows the cursor too.
  const glareX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(y, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.35), transparent 60%)`;

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - r.left) / r.width - 0.5);
    mouseY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  // Each floating widget bobs gently on its own rhythm.
  const bob = (distance: number, duration: number) =>
    reduced
      ? {}
      : { animate: { y: [0, -distance, 0] }, transition: { duration, repeat: Infinity, ease: "easeInOut" as const } };

  const stageStyle = reduced ? { rotateX: 10 } : { rotateX, rotateY };

  return (
    <section
      id="top"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        // Pulled up under the transparent sticky header so the band at the top
        // is the hero, not the empty white body. The extra top padding keeps the
        // content clear of the floating bar.
        "-mt-16 pt-16 relative isolate w-full overflow-hidden bg-mint text-foreground",
        className,
      )}
    >
      {/* Soft glow behind the stage. The grid the template ships with is left
          out: the mint band is already busy and a grid would fight the type. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-[56rem] max-w-full -translate-x-1/2 rounded-full bg-white/50 blur-3xl" />
      </div>

      <div className="container-page flex w-full max-w-[1160px] flex-col items-center px-5 pb-16 pt-14 text-center sm:px-8 md:pb-24 md:pt-24">
        {badge && (
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-mint-soft bg-white px-3.5 py-1.5 text-xs font-medium text-ink shadow-sm"
          >
            {badge}
          </motion.span>
        )}

        <motion.h1
          {...rise(0.08)}
          className="text-h1 mt-6 max-w-4xl text-ink"
          data-hero-stagger
        >
          {renderTitle(title)}
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-subtle md:text-xl"
        >
          {subtitle}
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ActionButton action={primaryAction} variant="primary" />
          {secondaryAction && <ActionButton action={secondaryAction} variant="secondary" />}
        </motion.div>

        {/* ---------------- 3D stage ---------------- */}
        <motion.div {...rise(0.4)} className="relative mt-16 w-full max-w-[1040px] md:mt-20" style={{ perspective: 1200 }}>
          <motion.div
            style={{ ...stageStyle, transformStyle: "preserve-3d" }}
            className="relative"
            data-preview
          >
            {/* Soft shadow on the "floor" below the stage */}
            <div
              aria-hidden="true"
              className="absolute inset-x-10 -bottom-8 h-16 rounded-full bg-ink/25 blur-3xl"
              style={{ transform: "translateZ(-60px)" }}
            />

            {/* Main glass card */}
            <motion.div
              style={reduced ? undefined : { x: cardX, y: cardY, z: 0 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-white/75 text-left shadow-[inset_0_1px_0_0_rgb(255_255_255/0.6),0_50px_100px_-30px_rgba(15,107,79,0.35)] backdrop-blur-xl"
            >
              {mainStageContent}
              {!reduced && (
                <motion.div
                  aria-hidden="true"
                  style={{ backgroundImage: glare }}
                  className="pointer-events-none absolute inset-0"
                />
              )}
            </motion.div>

            {/* Left widget: mid depth. Offsets are wider than the card's
                padding so it never covers the plan text, and it is hidden
                below sm, where the stage spans the full width and any offset
                would push it out of view. */}
            {leftFloatingWidget && (
              <motion.div
                style={reduced ? undefined : { x: leftX, y: leftY, z: 90 }}
                className="absolute -bottom-6 -left-4 z-10 hidden origin-bottom-left text-left sm:-left-24 sm:block lg:-left-28"
              >
                <motion.div {...bob(9, 5.2)}>{leftFloatingWidget}</motion.div>
              </motion.div>
            )}

            {/* Right widget: closest to the viewer */}
            {rightFloatingWidget && (
              <motion.div
                style={reduced ? undefined : { x: rightX, y: rightY, z: 140 }}
                className="absolute -top-10 -right-24 z-10 hidden origin-top-right text-left sm:block lg:-right-28"
              >
                <motion.div {...bob(12, 6.4)}>{rightFloatingWidget}</motion.div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}