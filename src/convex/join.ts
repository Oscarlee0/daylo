"use client";

import type { FunctionReference } from "convex/server";
import { api } from "../../convex/_generated/api";

/**
 * Reference to the Convex `leads.join` mutation.
 */
export type JoinArgs = {
  email: string;
  source: string;
  consent: boolean;
  website: string;
};

export const join = api.leads.join as unknown as FunctionReference<"mutation">;
