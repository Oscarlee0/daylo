import { finalCta } from "@/content/site";

export function FinalCta() {
  return (
    <section className="bg-primary">
      <div className="container-page flex max-w-[900px] flex-col items-center gap-8 py-14 text-center md:py-24">
        <h2 className="font-heading text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-primary-foreground">
          {finalCta.heading}
        </h2>
        <a
          href="#signup"
          data-signup-trigger="final"
          className="inline-flex h-14 items-center justify-center rounded-xl bg-white px-8 text-base font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {finalCta.cta}
        </a>
      </div>
    </section>
  );
}
