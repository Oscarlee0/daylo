import { Resend } from "@convex-dev/resend";
import { components } from "./_generated/api";

// testMode true only allows Resend's own test addresses, so real signups get
// nothing. It is off by default; set RESEND_TEST_MODE=1 locally if you want
// to send yourself a copy without touching a real inbox.
const testMode = process.env.RESEND_TEST_MODE === "1";

export const resend = new Resend(components.resend, { testMode });
