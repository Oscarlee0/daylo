"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signup, type SignupSource } from "@/content/site";
import { submitSignup } from "@/lib/signup";

type Props = { source: SignupSource | null; onClose: () => void };
type Status = "idle" | "sending" | "success" | "error";

export function SignupDialog({ source, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  function reset() {
    setStatus("idle");
    setMessage(null);
    setEmail("");
    setConsent(false);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setMessage(signup.invalidEmail);
      return;
    }
    if (!consent) {
      setMessage(signup.consentRequired);
      return;
    }

    setStatus("sending");
    setMessage(null);
    try {
      const result = await submitSignup({
        email: email.trim(),
        source: source ?? "final",
        consent,
        website: honeypotRef.current?.value ?? "",
      });
      if (result === "not-configured") {
        setStatus("error");
        setMessage(signup.error);
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage(signup.error);
    }
  }

  return (
    <Dialog
      open={source !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
          reset();
        }
      }}
    >
      <DialogContent className="max-w-[420px] rounded-[20px]">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl font-extrabold tracking-tight">
            {signup.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-subtle">
            {signup.description}
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <p role="status" className="rounded-xl bg-mint p-4 text-sm font-medium text-ink">
            {signup.success}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-2">
              <Label htmlFor="signup-email">{signup.emailLabel}</Label>
              <Input
                id="signup-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-describedby={message ? "signup-error" : undefined}
                aria-invalid={message ? true : undefined}
                className="h-11"
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="signup-consent"
                checked={consent}
                onCheckedChange={(value) => setConsent(value === true)}
              />
              <Label htmlFor="signup-consent" className="text-sm leading-snug font-normal text-subtle">
                {signup.consentLabel}
              </Label>
            </div>

            {/* Honeypot: humans never see or fill this. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="signup-website">Website</label>
              <input ref={honeypotRef} id="signup-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div id="signup-error" role="alert" aria-live="polite" className="empty:hidden">
              {message ? <p className="text-sm font-medium text-destructive">{message}</p> : null}
            </div>

            <Button
              type="submit"
              disabled={status === "sending"}
              className="h-12 w-full rounded-xl text-sm font-semibold"
            >
              {status === "sending" ? signup.sending : signup.submit}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}