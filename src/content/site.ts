/**
 * All page copy. Sections never hardcode text — they import from here.
 * Bracketed strings are placeholders from the build spec and must be replaced
 * before launch (see the checklist in daylo-build-spec.md §12).
 */

/**
 * The address this deployment is live at. Vercel sets these on every build, so
 * the real URL is picked up automatically; the fallback only applies locally.
 */
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const site = { name: "Daylo" } as const;

/**
 * Where people can reach you. Replace once you have a real mailbox;
 * until then, point them at the signup form.
 */
export const contactEmail = "";


export const nav = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Questions", href: "#faq" },
] as const;

export const header = {
  cta: "Try Daylo",
} as const;

export const hero = {
  heading: "Know exactly what your team should do",
  headingAccent: "today",
  body: "Daylo turns every project, deadline and request into one clear daily plan, so nothing slips and nobody has to chase updates.",
  /** Small pill above the heading. Empty string hides it. */
  badge: "Early access — free for solo",
  primaryCta: "Plan my first day free",
  secondaryCta: "See how it works",
  secondaryHref: "#how",
} as const;

export const preview = {
  sidebar: ["Today", "This week", "Projects", "Team", "Inbox"] as const,
  activeSidebar: "Today",
  title: "Today's plan",
  progressLabel: "1 of 4 done",
  progressPercent: 25,
  tasks: [
    { label: "Send the homepage draft", state: "done" as const },
    { label: "Review checkout page copy", state: "active" as const, meta: "Due 2 pm" },
    { label: "Reply to supplier about stock", state: "pending" as const, meta: "4 pm" },
    { label: "Prepare Friday's team update", state: "pending" as const, meta: "Tomorrow" },
  ],
  /** Small cards that float in front of the stage in the hero. Both are drawn
   * from copy already on the page: the blocked-task feature and the evening
   * summary. */
  floaters: {
    blocked: {
      label: "Blocked",
      title: "Checkout copy",
      body: "Waiting on Dana to unblock.",
    },
    summary: {
      label: "Tonight's summary",
      title: "3 done, 1 due",
      body: "Sent to the team, no meeting needed.",
    },
  },
};

export const features = {
  heading: "Less managing the list. More finishing it.",
  /** The hover-effect grid. Each card pairs Daylo copy with an icon. */
  cards: [
    {
      title: "A plan that builds itself",
      body: "Daylo orders tasks by deadline and priority. You adjust it in a drag.",
      icon: "list-check" as const,
    },
    {
      title: "See who is stuck",
      body: "Blocked work is flagged early, with the person who can unblock it.",
      icon: "alert" as const,
    },
    {
      title: "Updates without meetings",
      body: "A short summary of done, due and delayed arrives each evening.",
      icon: "message" as const,
    },
    {
      title: "Works with your tools",
      body: "Bring in tasks from email, chat and calendar.",
      icon: "route" as const,
    },
    {
      title: "One owner per task",
      body: "Every task has a single clear owner, so nothing is everyone's job.",
      icon: "users" as const,
    },
    {
      title: "Due dates that stick",
      body: "Deadlines surface early, with a nudge before they slip.",
      icon: "clock" as const,
    },
    {
      title: "Free for solo",
      body: "Start on your own at no cost. Upgrade only when your team grows.",
      icon: "sparkles" as const,
    },
    {
      title: "Set up in minutes",
      body: "Type a list, paste it in or import it. Your first plan is ready today.",
      icon: "settings" as const,
    },
  ],
};

export const howItWorks = {
  heading: "Set up in three steps",
  steps: [
    { title: "Add your work", body: "Type it, paste a list or import it." },
    { title: "Invite your team", body: "Give every task one clear owner." },
    { title: "Open Today", body: "Everyone sees what to do next." },
  ],
  cta: "Set up my workspace",
} as const;

export const pricing = {
  heading: "Start small, grow when you need to",
  plans: [
    {
      name: "Solo",
      price: "Free",
      body: "One person, daily plan, up to 3 projects",
      cta: "Start on my own",
      tone: "plain" as const,
    },
    {
      name: "Team",
      price: "$8",
      priceSuffix: "per person, per month",
      body: "Shared plans and summaries, blocked-task alerts",
      cta: "Bring my team on",
      tone: "ink" as const,
    },
  ],
};

export const faq = {
  heading: "Before you start",
  items: [
    {
      q: "Is Daylo only for tech teams?",
      a: "No. It suits shops, agencies and any small team with deadlines.",
    },
    {
      q: "Can I import my existing tasks?",
      a: "Yes, you can paste a list or upload a spreadsheet.",
    },
    {
      q: "Do I need a card to start?",
      a: "No. The Solo plan is free.",
    },
  ],
};

export const finalCta = {
  heading: "Tomorrow morning could start with a clear list.",
  cta: "Build tomorrow's plan",
} as const;

export const footer = {
  links: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    ...(contactEmail ? [{ label: "Contact", href: `mailto:${contactEmail}` }] : []),
  ],
};

export const signup = {
  title: "Get early access",
  description: "Early access. We'll email you when your first daily plan is ready to build.",
  emailLabel: "Email",
  consentLabel: "Email me when Daylo opens. No other marketing.",
  submit: "Save my spot",
  sending: "Saving…",
  success: "You're on the list. Check your inbox.",
  error: "Something went wrong. Try that again?",
  invalidEmail: "Enter a valid email address.",
  consentRequired: "Please tick the box to continue.",
};

export type SignupSource =
  | "header"
  | "hero"
  | "how"
  | "solo"
  | "team"
  | "final";
