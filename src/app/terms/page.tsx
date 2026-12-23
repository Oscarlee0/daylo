import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — Daylo",
  description: "Terms for the Daylo early-access list.",
};

export default function TermsPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-[760px] flex-1 px-5 py-24">
      <h1 className="font-heading text-3xl font-extrabold tracking-tight">Terms</h1>
      <div className="mt-8 flex flex-col gap-6 text-[15px] leading-relaxed text-subtle">
        <p>
          <strong className="text-foreground">Early access.</strong> Joining the list reserves
          your place. It is not a paid plan and does not grant access to the product yet.
        </p>
        <p>
          <strong className="text-foreground">No commitment.</strong> You can leave the list at
          any time. We may also contact you to tell you when Daylo is available.
        </p>
        <p>
          <strong className="text-foreground">Pricing.</strong> Prices shown on the site are
          placeholders until the product launches. We will tell you before any price changes
          affect you.
        </p>
        <p className="rounded-xl border border-border bg-muted p-4 text-[13px]">
          This is a working draft. Have it reviewed for the countries you serve before launch.
        </p>
      </div>
    </main>
  );
}
