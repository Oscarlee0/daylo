import { features } from "@/content/site";

const tones = {
  ink: "bg-ink text-white [&_p]:text-white/70",
  mint: "bg-mint text-ink [&_p]:text-subtle",
  cream: "bg-cream text-cream-text [&_p]:text-cream-text/80",
  bordered: "border border-border bg-background text-ink [&_p]:text-subtle",
} as const;

export function Features() {
  return (
    <section id="features" className="section-y">
      <div className="container-page max-w-[1160px]">
        <h2 className="text-h2 max-w-[620px] text-ink">{features.heading}</h2>
        {/* Two columns at desktop keeps the five cards in a 3+2 arrangement that
        reads as a block. auto-fit leaves the last row with one narrow card
        stranded under the first column. */}
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.cards.map((card) => (
            <article
              key={card.title}
              className={`flex flex-col gap-3 rounded-[20px] p-8 ${tones[card.tone]}`}
            >
              <h3 className="text-h3">{card.title}</h3>
              <p className="text-[15px] leading-relaxed">{card.body}</p>
              {"note" in card && card.note ? (
                <p className="mt-auto pt-3 text-[12px] text-current opacity-100">{card.note}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
