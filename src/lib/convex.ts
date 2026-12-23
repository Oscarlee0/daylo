"use client";

import { ConvexReactClient } from "convex/react";

const url = process.env.NEXT_PUBLIC_CONVEX_URL;

/** Null until NEXT_PUBLIC_CONVEX_URL is set (i.e. before `pnpm dlx convex dev`). */
export const convex: ConvexReactClient | null = url ? new ConvexReactClient(url) : null;
