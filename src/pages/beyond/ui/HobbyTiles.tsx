import type { Activity } from "@/entities/activity";
import type { Locale } from "@/shared/i18n";
import { Icon, type IconName } from "@/shared/ui";

// Each hobby moves its own way on hover: the ball bounces, the cue ball rolls, the dumbbell is lifted.
const moves: Partial<Record<IconName, string>> = {
  basketball: "group-hover:animate-bounce",
  billiards: "group-hover:animate-roll",
  gym: "group-hover:animate-lift",
};

export function HobbyTiles({ items, lang }: { items: Activity[]; lang: Locale }) {
  return (
    <ul className="grid gap-4 select-none sm:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title.en}
          className="reveal group relative isolate flex min-h-40 flex-col gap-6 justify-between overflow-hidden rounded-2xl border border-line bg-paper-2 p-5 transition-colors duration-300 hover:border-accent"
        >
          <span
            aria-hidden="true"
            className="bg-grid-fine absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2 -bottom-6 -z-10 font-mono text-8xl font-semibold text-line transition-colors duration-300 group-hover:text-accent/20"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          {item.icon && (
            <span className="grid size-14 place-items-center rounded-2xl border border-line bg-paper text-accent">
              <Icon name={item.icon} className={`size-8 ${moves[item.icon] ?? ""}`} />
            </span>
          )}
          <h3 className="text-xl font-semibold">{item.title[lang]}</h3>
        </li>
      ))}
    </ul>
  );
}
