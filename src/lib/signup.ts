"use client";

import { convex } from "@/lib/convex";
import type { SignupSource } from "@/content/site";

export type SignupResult = "ok" | "not-configured";

/**
 * Sends a signup to Convex.
 *
 * The generated API module only exists after `pnpm dlx convex dev` has run, so it
 * is pulled in through a wrapper that the bundler can resolve or skip; callers
 * check `convex` being non-null first.
 */
export async function submitSignup(input: {
  email: string;
  source: SignupSource;
  consent: boolean;
  website: string;
}): Promise<SignupResult> {
  if (!convex) return "not-configured";

  const join = await import("@/convex/join").then((m) => m.join);
  await convex.mutation(join, input);
  return "ok";
}
