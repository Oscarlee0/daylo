"use client";

import { getConvex } from "@/lib/convex";
import type { SignupSource } from "@/content/site";

export type SignupResult = "ok" | "not-configured";

/**
 * Sends a signup to Convex.
 *
 * The generated API module only exists once the backend has been built, so it
 * is pulled in through a wrapper the bundler can resolve or skip; callers
 * check the client being non-null first.
 */
export async function submitSignup(input: {
  email: string;
  source: SignupSource;
  consent: boolean;
  website: string;
}): Promise<SignupResult> {
  const convex = await getConvex();
  if (!convex) return "not-configured";

  const join = await import("@/convex/join").then((m) => m.join);
  await convex.mutation(join, input);
  return "ok";
}
