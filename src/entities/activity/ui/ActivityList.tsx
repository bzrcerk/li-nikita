import type { Locale } from "@/shared/i18n";
import { Icon } from "@/shared/ui";
import type { Activity } from "../model/data";

/** Blueprint cards: numbered like drawing sheets, corner marks light up on hover. */
export function ActivityList({ items, lang }: { items: Activity[]; lang: Locale }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title.en}
          className="reveal group relative flex gap-4 rounded-2xl border border-line bg-paper-2 p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-accent opacity-0 transition-opacity duration-300 group-hover:opacity-40"
          />
          {item.icon && (
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper text-accent transition-transform duration-300 group-hover:rotate-6">
              <Icon name={item.icon} size={24} />
            </span>
          )}
          <div className="min-w-0">
            <span aria-hidden="true" className="font-mono text-xs text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-semibold">{item.title[lang]}</h3>
            {item.description && <p className="mt-1 text-sm text-muted">{item.description[lang]}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
