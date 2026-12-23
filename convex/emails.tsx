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

    const baseUrl = process.env.SITE_URL ?? "";
    const url = `${baseUrl}/unsubscribe?token=${lead.token}`;

    await resend.sendEmail(ctx, {
      from: process.env.EMAIL_FROM!,
      to: lead.email,
      subject: "Your Daylo spot is saved",
      html: await render(<Welcome unsubscribeUrl={url} />),
    });
  },
});
