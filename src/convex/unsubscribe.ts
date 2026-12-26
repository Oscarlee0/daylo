"use client";

import type { FunctionReference } from "convex/server";
import { api } from "../../convex/_generated/api";

/**
 * Reference to the Convex `leads.unsubscribe` mutation.
 */
export const unsubscribe =
  api.leads.unsubscribe as unknown as FunctionReference<"mutation">;
