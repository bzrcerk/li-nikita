import type { Locale } from "@/shared/i18n";
import { months, type Experience } from "../model/data";

function formatMonth(lang: Locale, yearMonth: string) {
  return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${yearMonth}-01T00:00:00Z`),
  );
}

/** "1 yr, 10 mo" in the page language. */
function formatDuration(lang: Locale, total: number) {
  const unit = (unit: "year" | "month", n: number) =>
    new Intl.NumberFormat(lang, { style: "unit", unit, unitDisplay: "short" }).format(n);
  const [y, m] = [Math.floor(total / 12), total % 12];
  return [y && unit("year", y), m && unit("month", m)].filter(Boolean).join(" ");
}

export function Timeline({
  items,
  lang,
  presentLabel,
  extra,
}: {
  items: Experience[];
  lang: Locale;
  presentLabel: string;
  /** Optional block rendered under an entry (e.g. its highlights). */
  extra?: (item: Experience) => React.ReactNode;
}) {
  return (
    <ol className="space-y-6 border-l border-line pl-6">
      {items.map((item) => (
        <li
          key={item.id}
          id={item.id}
          className="reveal group relative scroll-mt-24 rounded-2xl border border-transparent p-4 transition-colors target:border-accent target:bg-paper-2 sm:p-6"
        >
          <span
            aria-hidden="true"
            className={`absolute top-6 -left-[1.95rem] size-3 rounded-full border-2 border-accent sm:top-8 ${item.end ? "bg-paper" : "bg-accent"}`}
          >
            {!item.end && <span className="absolute inset-0 animate-ping-3 rounded-full bg-accent opacity-60 motion-reduce:hidden" />}
          </span>
          <p className="flex flex-wrap gap-x-3 font-mono text-xs text-muted">
            <span>
              <time dateTime={item.start}>{formatMonth(lang, item.start)}</time> –{" "}
              {item.end ? <time dateTime={item.end}>{formatMonth(lang, item.end)}</time> : presentLabel}
            </span>
            <span className="text-accent">{formatDuration(lang, months(item))}</span>
          </p>
          <h3 className="mt-1 text-lg font-semibold">
            {item.role[lang]} · {item.organization}
          </h3>
          {item.location && <p className="text-sm text-muted">{item.location[lang]}</p>}
          <p className="mt-2 max-w-2xl">{item.description[lang]}</p>
          {extra?.(item)}
        </li>
      ))}
    </ol>
  );
}
