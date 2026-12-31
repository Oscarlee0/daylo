import { pricing } from "@/content/site";

const sources = { Solo: "solo", Team: "team" } as const;

export function Pricing() {
  return (
    <section id="pricing" className="section-y">
      <div className="container-page max-w-[900px]">
        <h2 className="text-h2 text-ink">{pricing.heading}</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
          {pricing.plans.map((plan) => {
            const ink = plan.tone === "ink";
            return (
              <div
                key={plan.name}
                className={`flex flex-col rounded-[20px] p-8 ${
                  ink ? "bg-ink text-white" : "border border-border bg-background text-ink"
                }`}
              >
                <h3 className="text-h3">{plan.name}</h3>
                <p className="mt-4">
                  <span className="font-heading text-4xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  {"priceSuffix" in plan && plan.priceSuffix ? (
                    <span className={`ml-2 text-sm ${ink ? "text-white/70" : "text-subtle"}`}>
                      {plan.priceSuffix}
                    </span>
                  ) : null}
                </p>
                {/* mt-auto pushes the button to the card floor, so the two CTAs
                    line up even when one body wraps to an extra line. */}
                <p className={`mb-8 mt-4 text-[15px] leading-relaxed ${ink ? "text-white/70" : "text-subtle"}`}>
                  {plan.body}
                </p>
                <a
                  href="#signup"
                  data-signup-trigger={sources[plan.name as keyof typeof sources] ?? "final"}
                  className={`mt-auto inline-flex h-12 items-center justify-center rounded-xl px-6 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    ink
                      ? "bg-white text-ink focus-visible:outline-white"
                      : "bg-primary text-primary-foreground focus-visible:outline-ring"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
