import { howItWorks } from "@/content/site";

export function HowItWorks() {
  return (
    <section id="how" className="section-y bg-muted">
      <div className="container-page max-w-[1112px]">
        <h2 className="text-h2 text-ink">{howItWorks.heading}</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title} className="rounded-[20px] border border-border bg-background p-7">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="text-h3 mt-5 text-ink">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-subtle">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <a
            href="#signup"
            data-signup-trigger="how"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-ink px-6 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {howItWorks.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
