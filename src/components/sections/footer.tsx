import { footer, site } from "@/content/site";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page flex max-w-[1160px] flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <Logo className="h-6 w-6" />
          <span className="font-heading text-base font-extrabold tracking-tight">{site.name}</span>
        </div>
        {/* px-3 keeps the narrowest label ("Terms") at or above the 44px wide
        touch-target minimum on phones. */}
    <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          {footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm text-subtle transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
