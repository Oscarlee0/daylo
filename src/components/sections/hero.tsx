import * as React from "react";
import {
  CalendarDays,
  Flag,
  FolderOpen,
  Inbox,
  ListChecks,
  Sunrise,
  Users,
} from "lucide-react";
import { hero, preview } from "@/content/site";
import { AnimatedPerspectiveHero } from "@/components/ui/animated-3d-perspective-hero-with-floating-glass-layers";

/** One glyph per sidebar entry, keyed by the label in site.ts so the two
 * cannot drift out of order if a label changes. */
const sidebarGlyphs: Record<string, React.ElementType> = {
  Today: ListChecks,
  "This week": CalendarDays,
  Projects: FolderOpen,
  Team: Users,
  Inbox,
};

/** The main stage card: Daylo's daily plan, as it looks in the product. */
function DailyPlan() {
  return (
    <div className="flex">
      {/* Decorative: this navigation is an illustration, not a control. */}
      <div
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-border bg-muted/40 py-4 sm:flex"
      >
        <span className="mb-2 size-7 rounded-lg bg-primary" />
        {preview.sidebar.map((item) => {
          const Glyph = sidebarGlyphs[item];
          const active = item === preview.activeSidebar;
          return (
            <span
              key={item}
              className={
                "grid size-8 place-items-center rounded-lg " +
                (active ? "bg-mint text-primary" : "text-subtle")
              }
            >
              <Glyph className="size-4" aria-hidden="true" />
            </span>
          );
        })}
      </div>

      <div className="min-w-0 flex-1 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          {/* A paragraph, not a heading: this is an illustration and must not
              join the page's heading outline. */}
          <p className="text-h3 text-ink">{preview.title}</p>
          <p className="text-[13px] text-subtle">{preview.progressLabel}</p>
        </div>

        <div
          role="progressbar"
          aria-valuenow={preview.progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={preview.progressLabel}
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-mint"
        >
          <div
            data-progress-bar
            className="h-full rounded-full bg-primary"
            style={{ width: `${preview.progressPercent}%` }}
          />
        </div>

        <ul className="mt-5 flex flex-col gap-2.5">
          {preview.tasks.map((task) => (
            <li
              key={task.label}
              className={[
                "flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 text-sm",
                task.state === "done"
                  ? "border-border bg-muted text-muted-foreground line-through"
                  : task.state === "active"
                    ? "border-primary bg-mint font-medium text-ink"
                    : "border-border bg-background text-foreground",
              ].join(" ")}
            >
              <span className="truncate">{task.label}</span>
              {"meta" in task && task.meta ? (
                <span
                  className={[
                    "shrink-0 text-[13px]",
                    task.state === "active" ? "text-due font-semibold" : "text-subtle",
                  ].join(" ")}
                >
                  {task.meta}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FloaterCard({
  icon: Icon,
  tone,
  label,
  title,
  body,
}: {
  icon: React.ElementType;
  tone: "flag" | "check";
  label: string;
  title: string;
  body: string;
}) {
  return (
    <div className="w-60 rounded-2xl border border-border bg-white/90 p-4 shadow-2xl shadow-ink/15 backdrop-blur-xl">
      <div className="flex items-center gap-2 text-xs text-subtle">
        <span
          className={
            "grid size-6 place-items-center rounded-lg " +
            (tone === "flag" ? "bg-due/10 text-due" : "bg-primary/10 text-primary")
          }
        >
          <Icon className="size-3.5" aria-hidden="true" />
        </span>
        {label}
      </div>
      <p className="mt-2 text-base font-semibold text-ink">{title}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-subtle">{body}</p>
    </div>
  );
}

export function Hero() {
  return (
    <AnimatedPerspectiveHero
      badge={hero.badge}
      // [[..]] marks the accented phrase; the rest is one string so the copy
      // stays editable in site.ts.
      title={`${hero.heading} [[${hero.headingAccent}]]`}
      subtitle={hero.body}
      primaryAction={{
        label: hero.primaryCta,
        signupSource: "hero",
      }}
      secondaryAction={{ label: hero.secondaryCta, href: hero.secondaryHref }}
      mainStageContent={<DailyPlan />}
      leftFloatingWidget={
        <FloaterCard
          icon={Flag}
          tone="flag"
          label={preview.floaters.blocked.label}
          title={preview.floaters.blocked.title}
          body={preview.floaters.blocked.body}
        />
      }
      rightFloatingWidget={
        <FloaterCard
          icon={Sunrise}
          tone="check"
          label={preview.floaters.summary.label}
          title={preview.floaters.summary.title}
          body={preview.floaters.summary.body}
        />
      }
    />
  );
}