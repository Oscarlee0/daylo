"use client";

import type { FunctionReference } from "convex/server";

/**
 * Reference to the Convex `leads.join` mutation.
 *
 * Once `pnpm dlx convex dev` has generated convex/_generated/api, replace the
 * body with the real reference:
 *
 *   import { api } from "../../convex/_generated/api";
 *   export const join = api.leads.join;
 *
 * Until then the value is null and callers short-circuit on `convex` being null.
 */
export type JoinArgs = {
  email: string;
  source: string;
  consent: boolean;
  website: string;
};

export const join = null as unknown as FunctionReference<"mutation">;
