"use client";

import { motion, useReducedMotion } from "framer-motion";
import { features } from "@/content/site";

const tones = {
  ink: "bg-ink text-white [&_p]:text-white/70",
  mint: "bg-mint text-ink [&_p]:text-subtle",
  cream: "bg-cream text-cream-text [&_p]:text-cream-text/80",
  bordered: "border border-border bg-background text-ink [&_p]:text-subtle",
} as const;

export function Features() {
  const reduced = !!useReducedMotion();

  return (
    <section id="features" className="section-y">
      <div className="container-page max-w-[1160px]">
        {/* The heading rises in ahead of the grid so the section reads as one
            entrance rather than two unrelated ones. */}
        <motion.h2
          className="text-h2 max-w-[620px] text-ink"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {features.heading}
        </motion.h2>
        {/* Three columns at desktop keeps the cards in a 3+1 arrangement that
        reads as a block. auto-fit leaves the last row with one narrow card
        stranded under the first column. */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.cards.map((card, i) => (
            <FeatureCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** One card. Rises into view on scroll, then lifts under the cursor. */
function FeatureCard({ card, index }: { card: (typeof features.cards)[number]; index: number }) {
  const reduced = !!useReducedMotion();

  return (
    <motion.article
      className={`flex flex-col gap-3 rounded-[20px] p-8 ${tones[card.tone]}`}
      // Scroll-in: each card is a beat behind the last, so the reveal runs down
      // the page instead of arriving all at once.
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      // Hover: lifted and shadowed. `whileHover` composes with the scroll
      // animation above — it animates only the properties it names.
      whileHover={reduced ? undefined : { y: -6, scale: 1.02 }}
    >
      <h3 className="text-h3">{card.title}</h3>
      <p className="text-[15px] leading-relaxed">{card.body}</p>
      {"note" in card && card.note ? (
        <p className="mt-auto pt-3 text-[12px] text-current opacity-100">{card.note}</p>
      ) : null}
    </motion.article>
  );
}
