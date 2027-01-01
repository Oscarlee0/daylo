import { header, site } from "@/content/site";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { IslandNavLinks } from "./island-nav-links";

export function Header() {
  // No fill and no rule of its own: the bar sits over the hero and lets it show
  // through. The island and CTA keep their own surfaces.
  return (
    <header className="sticky top-0 z-40">
      <div className="container-page flex h-16 max-w-[1160px] items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-xl"
          aria-label={`${site.name} home`}
        >
          <Logo />
          <span className="font-heading text-lg font-extrabold tracking-tight">{site.name}</span>
        </a>

        {/* The island replaces the flat link row from md up; phones keep the
            sheet menu. */}
        <div className="hidden md:block">
          <IslandNavLinks />
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#signup"
            data-signup-trigger="header"
            className="hidden h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:inline-flex"
          >
            {header.cta}
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}