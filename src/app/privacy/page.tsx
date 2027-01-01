import type { Metadata } from "next";
import { contactEmail } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy — Daylo",
  description: "What Daylo stores when you join the early-access list.",
};

export default function PrivacyPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-[760px] flex-1 px-5 py-24 prose-neutral">
      <h1 className="font-heading text-3xl font-extrabold tracking-tight">Privacy</h1>
      <div className="mt-8 flex flex-col gap-6 text-[15px] leading-relaxed text-subtle">
        <p>
          <strong className="text-foreground">What we store.</strong> When you join the
          early-access list we store your email address, which page you signed up from, the
          time you gave consent, and whether you have unsubscribed.
        </p>
        <p>
          <strong className="text-foreground">Why we store it.</strong> To email you once, to
          confirm your spot, and again when Daylo opens. We do not build profiles, sell data,
          or share your address with advertisers.
        </p>
        <p>
          <strong className="text-foreground">Who processes it.</strong> Our database host
          (Convex) and our email sender (Resend) process your address on our behalf.
        </p>
        <p>
          <strong className="text-foreground">Deleting your data.</strong> Every email we send
          has an unsubscribe link, and the unsubscribe page removes you on one click.{" "}
          {contactEmail ? (
            <>
              To have the record deleted entirely, email{" "}
              <a className="text-foreground underline" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
              .
            </>
          ) : (
            "To have the record deleted entirely, reply to any email we send you."
          )}
        </p>
        <p className="rounded-xl border border-border bg-muted p-4 text-[13px]">
          This is a working draft. Have it reviewed for the countries you serve before launch.
        </p>
      </div>
    </main>
  );
}
