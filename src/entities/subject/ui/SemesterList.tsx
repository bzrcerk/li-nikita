import type { Locale } from "@/shared/i18n";
import { Icon, Tag } from "@/shared/ui";
import type { Semester } from "../model/types";
import { fill } from "@/shared/lib";

/** One collapsible block per semester; only the current one starts open to keep the page short. */
export function SemesterList({
  semesters,
  lang,
  labels,
}: {
  semesters: Semester[];
  lang: Locale;
  labels: { semester: string; courses: string; status: Record<Semester["status"], string> };
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {semesters.map(({ number, status, subjects }) => (
        <details key={number} open={status === "inProgress"} className="group reveal">
          <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 py-4 hover:text-accent [&::-webkit-details-marker]:hidden">
            <h3 className="text-xl font-semibold">{fill(labels.semester, { n: number })}</h3>
            <Tag>{labels.status[status]}</Tag>
            <span className="font-mono text-xs text-muted">
              {fill(labels.courses, { n: subjects.length })} ·{" "}
              {subjects.reduce((sum, s) => sum + s.credits, 0)} ECTS
            </span>
            <Icon name="chevronDown" size={20} className="ml-auto text-muted transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mb-4 divide-y divide-line border-t border-line">
            {subjects.map((s) => (
              <li key={s.code ?? s.name.en} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr_auto] sm:gap-4">
                <span className="font-mono text-xs text-muted sm:pt-1">{s.code ?? "—"}</span>
                <div>
                  <p className="font-medium">{s.name[lang]}</p>
                  <p className="text-sm text-muted">{s.description[lang]}</p>
                </div>
                <span className="font-mono text-xs text-muted sm:pt-1">{s.credits} ECTS</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
