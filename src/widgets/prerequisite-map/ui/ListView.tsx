import { getDirect } from "@/entities/subject";
import type { Locale } from "@/shared/i18n";
import { fill } from "@/shared/lib";
import type { Layout } from "../model/layout";
import type { MapLabels } from "./labels";

/** Text alternative to the SVG: the same relations as nested lists. */
export function ListView({ layout, lang, labels: t }: { layout: Layout; lang: Locale; labels: MapLabels }) {
  const name = (code: string) => `${code} ${layout.byCode.get(code)?.subject.name[lang] ?? ""}`;
  const semesters = layout.columns
    .map((column) => ({
      semester: column[0]!.semester,
      courses: column.flatMap((node) => {
        const { code, placementTest } = node.subject;
        if (!code || layout.byCode.get(code) !== node) return [];
        const direct = getDirect(code);
        return direct.prerequisites.length || direct.unlocks.length || placementTest ? [{ node, ...direct }] : [];
      }),
    }))
    .filter((s) => s.courses.length);

  return (
    <details className="group mt-8 rounded-2xl border border-line">
      <summary className="cursor-pointer rounded-2xl px-5 py-3 font-medium hover:bg-paper-2">{t.listView}</summary>
      <div className="space-y-6 border-t border-line px-5 py-5">
        {semesters.map(({ semester, courses }) => (
          <div key={semester.number}>
            <p className="mb-2 font-mono text-xs tracking-widest text-muted uppercase">
              {fill(t.semester, { n: semester.number })} · {t.status[semester.status]}
            </p>
            <ul className="space-y-3">
              {courses.map(({ node, prerequisites, unlocks }) => (
                <li key={node.id}>
                  <span className="font-mono text-sm text-accent">{node.subject.code}</span> {node.subject.name[lang]}
                  <ul className="mt-1 ml-4 list-disc space-y-0.5 pl-4 text-sm text-muted">
                    <li>
                      {t.modes.prerequisites}: {prerequisites.length ? prerequisites.map(name).join(", ") : t.none}
                      {node.subject.placementTest && ` — ${t.placementTest}`}
                    </li>
                    <li>
                      {t.modes.unlocks}: {unlocks.length ? unlocks.map(name).join(", ") : t.none}
                    </li>
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-sm text-muted">{t.listNote}</p>
      </div>
    </details>
  );
}
