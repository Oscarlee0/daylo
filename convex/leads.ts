import { RateLimiter, HOUR } from "@convex-dev/rate-limiter";
import { v } from "convex/values";
import { components, internal } from "./_generated/api";
import { internalQuery, mutation } from "./_generated/server";

// NOTE: this bucket is shared by all visitors. Add bot protection (e.g. Cloudflare
// Turnstile) before running paid traffic — see build spec §8.
const limiter = new RateLimiter(components.rateLimiter, {
  signup: { kind: "token bucket", rate: 100, period: HOUR },
});

export const join = mutation({
  args: {
    email: v.string(),
    source: v.string(),
    consent: v.boolean(),
    website: v.string(),
  },
  handler: async (ctx, args) => {
    // Honeypot filled: pretend nothing happened.
    if (args.website) return;

    const email = args.email.trim().toLowerCase();
    if (!args.consent || email.length > 254 || !/^\S+@\S+\.\S+$/.test(email)) {
      throw new Error("Invalid signup");
    }
    await limiter.limit(ctx, "signup", { throws: true });

    const existing = await ctx.db
      .query("leads")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique();
    if (existing) return;

    const leadId = await ctx.db.insert("leads", {
      email,
      source: args.source.slice(0, 20),
      consentAt: Date.now(),
      token: crypto.randomUUID(),
    });
    await ctx.scheduler.runAfter(0, internal.emails.sendWelcome, { leadId });
  },
});

export const get = internalQuery({
  args: { leadId: v.id("leads") },
  handler: (ctx, { leadId }) => ctx.db.get(leadId),
});

export const unsubscribe = mutation({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const lead = await ctx.db
      .query("leads")
      .withIndex("by_token", (q) => q.eq("token", token))
      .unique();
    if (lead) await ctx.db.patch(lead._id, { unsubscribedAt: Date.now() });
  },
});