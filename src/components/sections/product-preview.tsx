import { preview } from "@/content/site";

/** Items the spec hides below 640px; the rest collapse away on phones. */
const phoneHidden = ["This week", "Team", "Inbox"];
const tabletHidden = ["Projects", "Team", "Inbox"];

export function ProductPreview() {
  return (
    <div className="container-page mt-14 max-w-[1040px] md:mt-20" data-preview>
      <section
        aria-labelledby="preview-title"
        className="rounded-t-[20px] border border-b-0 border-border bg-white p-4 shadow-[0_-8px_40px_-12px_rgba(15,107,79,0.18)] md:p-6"
      >
        <p className="mb-3 text-[12px] font-medium tracking-wide text-subtle uppercase">
          Product preview
        </p>

        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          {/* Sidebar. Decorative: the same navigation is not interactive here. */}
          <div
            aria-hidden="true"
            className="flex shrink-0 flex-row gap-1 md:w-[168px] md:flex-col"
          >
            {preview.sidebar.map((item) => {
              if (phoneHidden.includes(item)) {
                return <span key={item} className="hidden md:flex" />;
              }
              if (tabletHidden.includes(item)) {
                return <span key={item} className="hidden lg:flex" />;
              }
              return (
                <span
                  key={item}
                  className={[
                    "flex min-h-9 items-center rounded-lg px-3 text-[13px] font-medium",
                    item === preview.activeSidebar ? "bg-mint text-primary" : "text-subtle",
                  ].join(" ")}
                >
                  {item}
                </span>
              );
            })}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              {/* Plain paragraph, not a heading: the preview is an illustration and
                  must not join the page's heading outline. */}
              <p id="preview-title" className="text-h3 text-ink">
                {preview.title}
              </p>
              <p className="text-[13px] text-subtle">{preview.progressLabel}</p>
            </div>

            <div
              role="progressbar"
              aria-valuenow={preview.progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${preview.progressLabel}`}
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
      </section>
    </div>
  );
}