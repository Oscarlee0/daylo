import { Resend } from "@convex-dev/resend";
import { components } from "./_generated/api";

// testMode true only allows Resend's test addresses.
export const resend = new Resend(components.resend, { testMode: true });
