import { months, type Experience } from "@/entities/experience";
import type { Locale } from "@/shared/i18n";

/** Gantt-style overview: one bar per entry on a month axis from the first start to now; bars jump to their timeline entry. */
export function ExperienceChart({ items, lang, label }: { items: Experience[]; lang: Locale; label: string }) {
  const rows = [...items].reverse();
  const origin = rows[0]?.start ?? "";
  const total = months({ start: origin, end: null });
  const at = (ym: string) => ((months({ start: origin, end: ym }) - 1) / total) * 100;
  const firstYear = Number(origin.slice(0, 4));
  const years = Array.from({ length: new Date().getUTCFullYear() - firstYear }, (_, i) => firstYear + i + 1);

  return (
    <figure aria-label={label} className="reveal mb-10 rounded-2xl border border-line bg-paper-2 p-4 select-none sm:p-6">
      <div className="relative">
        {/* Year gridlines (blueprint dimension ticks). */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {years.map((y) => (
            <span key={y} className="absolute inset-y-0 border-l border-dashed border-line" style={{ left: `${at(`${y}-01`)}%` }}>
              <span className="absolute -bottom-6 -translate-x-1/2 font-mono text-xs text-muted">{y}</span>
            </span>
          ))}
        </div>
        <ul className="relative space-y-3 pb-6">
          {rows.map((item) => {
            const left = at(item.start);
            return (
              <li key={item.id} className="relative h-10">
                <a
                  href={`#${item.id}`}
                  className={`group absolute flex h-10 min-w-10 items-center overflow-hidden rounded-lg border px-3 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-12px] hover:shadow-accent focus-visible:-translate-y-0.5 ${
                    item.end ? "border-line bg-paper hover:border-accent" : "border-accent bg-accent text-cta-ink"
                  }`}
                  style={{ left: `${left}%`, width: `${(months(item) / total) * 100}%` }}
                >
                  {!item.end && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1/3 animate-pipeline bg-linear-to-r from-transparent via-paper/40 to-transparent motion-reduce:hidden"
                    />
                  )}
                  <span className="relative truncate font-mono text-xs sm:text-sm">
                    {item.organization}
                    <span className="sr-only"> · {item.role[lang]}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </figure>
  );
}
