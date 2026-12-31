import { hero } from "@/content/site";
import { ProductPreview } from "./product-preview";

export function Hero() {
  return (
    <section id="top" className="bg-mint">
      {/* No bottom padding here on purpose: ProductPreview is a card with
          rounded-t and border-b-0 that bleeds into the next band. */}
      <div className="container-page max-w-[1160px] pt-14 md:pt-24">
        <div className="mx-auto max-w-[820px] text-center" data-hero-stagger>
          <h1 className="text-h1 text-ink">
            {hero.heading} <span className="text-primary">{hero.headingAccent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-lg leading-relaxed text-subtle md:text-xl">
            {hero.body}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#signup"
              data-signup-trigger="hero"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {hero.primaryCta}
            </a>
            <a
              href={hero.secondaryHref}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-border bg-background px-6 text-sm font-semibold text-foreground sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
      <ProductPreview />
    </section>
  );
}