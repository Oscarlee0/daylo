"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { SignupSource } from "@/content/site";
import { SignupDialog } from "./signup-dialog";

type Ctx = { open: (source: SignupSource) => void };

const SignupContext = createContext<Ctx | null>(null);

export function useSignup() {
  const ctx = useContext(SignupContext);
  if (!ctx) throw new Error("useSignup must be used inside SignupProvider");
  return ctx;
}

export function SignupProvider({ children }: { children: ReactNode }) {
  const [source, setSource] = useState<SignupSource | null>(null);

  const open = useCallback((next: SignupSource) => setSource(next), []);
  const close = useCallback(() => setSource(null), []);

  // Any element with data-signup-trigger opens the dialog.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-signup-trigger]",
      );
      if (!target) return;
      event.preventDefault();
      open((target.dataset.signupTrigger as SignupSource) ?? "final");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  return (
    <SignupContext.Provider value={{ open }}>
      {children}
      <SignupDialog source={source} onClose={close} />
    </SignupContext.Provider>
  );
}