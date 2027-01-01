"use node";

import { render } from "react-email";
import { v } from "convex/values";
import Welcome from "../emails/welcome";
import { internal } from "./_generated/api";
import { internalAction } from "./_generated/server";
import { resend } from "./resend";

export const sendWelcome = internalAction({
  args: { leadId: v.id("leads") },
  handler: async (ctx, { leadId }) => {
    const lead = await ctx.runQuery(internal.leads.get, { leadId });
    if (!lead || lead.unsubscribedAt) return;

    // Emails are read outside the app, so a blank base would produce dead
    // links. SITE_URL is the live address; the fallback only applies locally.
    const baseUrl = process.env.SITE_URL ?? "http://localhost:3000";
    const url = `${baseUrl}/unsubscribe?token=${lead.token}`;

    // A missing key or sender would fail the whole action silently, so say so
    // in the logs instead of dropping the confirmation on the floor.
    const from = process.env.EMAIL_FROM;
    if (!from) {
      throw new Error("EMAIL_FROM is not set on this deployment");
    }

    const emailId = await resend.sendEmail(ctx, {
      from,
      to: lead.email,
      subject: "Your Daylo spot is saved",
      html: await render(<Welcome siteUrl={baseUrl} unsubscribeUrl={url} />),
    });

    // Queued, not delivered. If nothing arrives, this id is what to look up
    // with `convex run` or the dashboard.
    console.log(`queued welcome to ${lead.email} as ${emailId}`);
  },
});
