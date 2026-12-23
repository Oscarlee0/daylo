import { preview } from "@/content/site";

const sidebarHidden = ["Projects", "Team", "Inbox"];

export function ProductPreview() {
  return (
    <div className="container-page mt-14 max-w-[1040px] md:mt-20" data-preview>
      <div
        aria-label="Product preview"
        role="img"
        className="rounded-t-[20px] border border-b-0 border-border bg-white p-4 shadow-[0_-8px_40px_-12px_rgba(15,107,79,0.18)] md:p-6"
      >
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          {/* Sidebar */}
          <nav
            aria-hidden="true"
            className="flex shrink-0 flex-row gap-1 md:w-[168px] md:flex-col"
          >
            {preview.sidebar.map((item) =>
              sidebarHidden.includes(item) ? (
                <span key={item} className="hidden sm:flex" />
              ) : (
                <span
                  key={item}
                  className={[
                    "flex min-h-9 items-center rounded-lg px-3 text-[13px] font-medium",
                    item === preview.activeSidebar
                      ? "bg-mint text-primary"
                      : "text-subtle",
                  ].join(" ")}
                >
                  {item}
                </span>
              ),
            )}
          </nav>

          {/* Tasks */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-h3 text-ink">{preview.title}</h3>
              <span className="text-[13px] text-subtle">{preview.progressLabel}</span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-mint">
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
                      ? "border-border bg-muted text-subtle line-through"
                      : task.state === "active"
                        ? "border-primary bg-mint font-medium text-ink"
                        : "border-border bg-background text-foreground",
                  ].join(" ")}
                >
                  <span className="truncate">{task.label}</span>
                  {"meta" in task && task.meta ? (
                    <span
                      className={[
                        "shrink-0 text-[12px]",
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
      </div>
    </div>
  );
}