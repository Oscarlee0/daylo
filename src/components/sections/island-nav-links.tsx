import { nav } from "@/content/site";
import { MorphingIslandNavbar, type IslandNavItem } from "@/components/ui/morphing-island-navbar";

/** The site's nav copy is plain label/href pairs, so no mapping is needed. */
export function IslandNavLinks() {
  const items: IslandNavItem[] = nav.map((item) => ({
    id: item.href.replace("#", ""),
    label: item.label,
    href: item.href,
  }));

  return <MorphingIslandNavbar navItems={items} />;
}