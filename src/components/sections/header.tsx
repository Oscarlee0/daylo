import { header, nav, site } from "@/content/site";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="container-page flex h-16 max-w-[1160px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 rounded-xl" aria-label={`${site.name} home`}>
          <Logo />
          <span className="font-heading text-lg font-extrabold tracking-tight">{site.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg text-sm font-medium text-subtle transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#signup"
            data-signup-trigger="header"
            className="hidden h-11 items-center rounded-xl bg-ink px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:inline-flex"
          >
            {header.cta}
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}