import { teachingResults } from "@/entities/experience";
import type { Dictionary } from "@/shared/i18n";
import { fill } from "@/shared/lib";

/** Stat tiles + one dot per student; hovering a legend item highlights its group. */
export function TeachingResults({ t }: { t: Dictionary["experience"]["teaching"] }) {
  const { students, grants, minScore, maxScore } = teachingResults;
  const stats = [
    { value: `≈${students}`, label: t.students },
    { value: `≈${grants}`, label: t.grants, accent: true },
    { value: `${minScore}+`, label: fill(t.rest, { max: maxScore }) },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
        {stats.map(({ value, label, accent }) => (
          <li
            key={value}
            className={`reveal flex flex-col justify-center rounded-2xl border p-5 ${accent ? "border-cta bg-cta text-cta-ink" : "border-line bg-paper-2"}`}
          >
            <span className="block font-mono text-4xl font-semibold">{value}</span>
            <span className={`mt-1 block text-sm leading-snug ${accent ? "" : "text-muted"}`}>{label}</span>
          </li>
        ))}
      </ul>

      <figure className="reveal group/dots flex flex-col justify-between gap-5 rounded-2xl border border-line p-5 select-none sm:p-6">
        <div aria-hidden="true" className="grid grid-cols-10 gap-2 sm:gap-3">
          {Array.from({ length: students }, (_, i) =>
            i < grants ? (
              <span
                key={i}
                className="aspect-square rounded-full bg-accent transition-all duration-300 group-has-[[data-legend=rest]:hover]/dots:opacity-20 group-has-[[data-legend=grant]:hover]/dots:scale-110"
              />
            ) : (
              <span
                key={i}
                className="aspect-square rounded-full border-2 border-accent/60 transition-all duration-300 group-has-[[data-legend=grant]:hover]/dots:opacity-20 group-has-[[data-legend=rest]:hover]/dots:scale-110 group-has-[[data-legend=rest]:hover]/dots:border-accent"
              />
            ),
          )}
        </div>
        <figcaption className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <span data-legend="grant" className="flex cursor-default items-center gap-2 hover:text-ink">
            <span aria-hidden="true" className="size-3 rounded-full bg-accent" />
            {t.legendGrant}
          </span>
          <span data-legend="rest" className="flex cursor-default items-center gap-2 hover:text-ink">
            <span aria-hidden="true" className="size-3 rounded-full border-2 border-accent/60" />
            {t.legendRest}
          </span>
          <span className="w-full font-mono text-xs">{t.dotNote}</span>
        </figcaption>
      </figure>
    </div>
  );
}
