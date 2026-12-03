import type { GraphMode } from "@/features/graph-mode-toggle";
import type { Locale } from "@/shared/i18n";
import { Icon, Tag } from "@/shared/ui";
import { fill } from "@/shared/lib";
import type { Layout, MapNode } from "../model/layout";
import type { MapLabels } from "./labels";

/** Side panel over the graph on desktop, bottom sheet on mobile. */
export function DetailsPanel({
  node,
  layout,
  direct,
  mode,
  highlighted,
  lang,
  labels: t,
  headingLevel,
  onSelectCode,
  onClose,
}: {
  node: MapNode;
  layout: Layout;
  direct: { prerequisites: string[]; unlocks: string[] };
  mode: GraphMode;
  highlighted: number;
  lang: Locale;
  labels: MapLabels;
  headingLevel: 2 | 3;
  onSelectCode: (code: string) => void;
  onClose: () => void;
}) {
  const { subject, semester } = node;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingId = `course-${node.id}`;
  const groups = [
    { mode: "prerequisites" as const, codes: direct.prerequisites },
    { mode: "unlocks" as const, codes: direct.unlocks },
  ];

  return (
    <section
      aria-labelledby={headingId}
      className="fixed inset-x-0 bottom-0 z-40 max-h-[50dvh] animate-rise overflow-y-auto rounded-t-2xl border-t border-line bg-paper-2 p-5 shadow-2xl md:absolute md:inset-x-auto md:top-3 md:right-3 md:bottom-3 md:max-h-none md:w-72 md:rounded-2xl md:border md:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-sm text-accent">{subject.code ?? "—"}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          title={t.close}
          className="-mt-1.5 -mr-1.5 grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-paper hover:text-ink"
        >
          <Icon name="close" size={20} />
        </button>
      </div>
      <Heading id={headingId} className="mt-1 text-lg leading-snug font-semibold text-balance">
        {subject.name[lang]}
      </Heading>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Tag>{t.status[semester.status]}</Tag>
        <span className="font-mono text-xs text-muted">
          {fill(t.semester, { n: semester.number })} · {subject.credits} ECTS
        </span>
      </div>
      <p className="mt-4 text-sm text-pretty">{subject.description[lang]}</p>
      {subject.placementTest && <p className="mt-3 border-l-2 border-accent pl-3 text-sm text-muted">{t.placementTest}</p>}

      {groups.map((group) => (
        <section key={group.mode} className="mt-5" aria-label={t.modes[group.mode]}>
          <p className="mb-2 flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
            {t.modes[group.mode]}
            {group.mode === mode && highlighted > 0 && (
              <span className="rounded-full bg-accent px-2 py-px tracking-normal text-paper normal-case">
                {fill(t.highlighted, { n: highlighted })}
              </span>
            )}
          </p>
          {group.codes.length ? (
            <ul className="flex flex-wrap gap-2">
              {group.codes.map((code) => (
                <li key={code}>
                  <button
                    type="button"
                    onClick={() => onSelectCode(code)}
                    className="rounded-full border border-line bg-paper px-3 py-1 text-left text-xs hover:border-accent"
                  >
                    <span className="font-mono text-muted">{code}</span>{" "}
                    {layout.byCode.get(code)?.subject.name[lang]}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">{t.none}</p>
          )}
        </section>
      ))}
    </section>
  );
}
