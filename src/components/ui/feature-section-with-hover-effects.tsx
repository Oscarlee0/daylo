import { cn } from "cn";
import {
  IconAlertTriangle,
  IconClockHour4,
  IconListCheck,
  IconMessage,
  IconRouteAltLeft,
  IconSettings,
  IconSparkles,
  IconUsers,
} from "@tabler/icons-react";
import { features } from "@/content/site";

/** Maps the icon key in site.ts to a tabler glyph. */
const icons = {
  "list-check": IconListCheck,
  alert: IconAlertTriangle,
  message: IconMessage,
  route: IconRouteAltLeft,
  users: IconUsers,
  clock: IconClockHour4,
  sparkles: IconSparkles,
  settings: IconSettings,
} as const;

export function FeaturesSectionWithHoverEffects() {
  return (
    <section id="features" className="section-y">
      <div className="container-page max-w-[1160px]">
        <h2 className="text-h2 max-w-[620px] text-ink">{features.heading}</h2>

        <div className="relative z-10 mx-auto mt-12 grid max-w-7xl grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {features.cards.map((feature, index) => (
            <Feature
              key={feature.title}
              title={feature.title}
              description={feature.body}
              icon={icons[feature.icon]}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const Feature = ({
  title,
  description,
  icon: Icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "group/feature relative flex flex-col border-border py-10 lg:border-r",
        (index === 0 || index === 4) && "lg:border-l",
        index < 4 && "lg:border-b",
      )}
    >
      {index < 4 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-mint to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100" />
      )}
      {index >= 4 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-b from-mint to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100" />
      )}

      <div className="relative z-10 mb-4 px-10 text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </div>

      <div className="relative z-10 mb-2 px-10 text-lg font-bold">
        <div className="absolute inset-y-0 left-0 h-6 w-1 rounded-tr-full rounded-br-full bg-mint-soft transition-all duration-200 origin-center group-hover/feature:h-8 group-hover/feature:bg-primary" />
        <span className="inline-block text-ink transition duration-200 group-hover/feature:translate-x-2">
          {title}
        </span>
      </div>

      <p className="relative z-10 max-w-xs px-10 text-sm text-subtle">{description}</p>
    </div>
  );
};