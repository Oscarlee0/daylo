"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getConvex } from "@/lib/convex";

/**
 * Requires an explicit button click. A GET request must never unsubscribe,
 * or email link scanners will opt people out on their behalf.
 */
export function UnsubscribeClient({ token }: { token: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleUnsubscribe() {
    setState("sending");
    try {
      const convex = await getConvex();
      if (!convex) throw new Error("no backend");
      const { unsubscribe } = await import("@/convex/unsubscribe");
      await convex.mutation(unsubscribe, { token });
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="rounded-xl bg-mint p-5 text-sm font-medium">
        You have been removed from the list. We won&apos;t email you again.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[15px] leading-relaxed text-subtle">
        This removes your email address from the Daylo early-access list. Nothing else is
        deleted; you can rejoin later by signing up again.
      </p>
      <Button
        onClick={handleUnsubscribe}
        disabled={state === "sending"}
        className="h-12 w-fit rounded-xl px-6 text-sm font-semibold"
      >
        {state === "sending" ? "Removing…" : "Yes, remove my email"}
      </Button>
      {state === "error" ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          That link didn&apos;t work. Reply to any email we sent you and we&apos;ll remove you.
        </p>
      ) : null}
    </div>
  );
}
