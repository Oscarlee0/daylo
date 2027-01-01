"use client";

import { ConvexReactClient } from "convex/react";

/**
 * Where the Convex backend lives.
 *
 * Resolved at runtime, not build time. A plain NEXT_PUBLIC_ variable is frozen
 * into the bundle during the build, so a wrong one can only be corrected by
 * redeploying. Serving it from an endpoint means the address can be changed
 * without touching the site.
 */
const URL_PATH = "/api/convex-url";

let clientPromise: Promise<ConvexReactClient | null> | null = null;

function load(): Promise<ConvexReactClient | null> {
  if (!clientPromise) {
    clientPromise = fetch(URL_PATH, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { url?: string } | null) =>
        data?.url ? new ConvexReactClient(data.url) : null,
      )
      .catch(() => null);
  }
  return clientPromise;
}

/** The backend client, or null when none is configured. */
export function getConvex(): Promise<ConvexReactClient | null> {
  return load();
}
