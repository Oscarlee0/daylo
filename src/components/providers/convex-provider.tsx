"use client";

import { ConvexProvider } from "convex/react";
import { useEffect, useState, type ReactNode } from "react";
import { getConvex } from "@/lib/convex";
import type { ConvexReactClient } from "convex/react";

export function AppConvexProvider({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<ConvexReactClient | null>(null);

  // The address is fetched at runtime, so the first render has no client yet.
  useEffect(() => {
    let live = true;
    getConvex().then((c) => {
      if (live) setClient(c);
    });
    return () => {
      live = false;
    };
  }, []);

  if (!client) return <>{children}</>;
  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
