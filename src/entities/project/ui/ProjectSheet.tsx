import type { CSSProperties } from "react";
import type { Locale } from "@/shared/i18n";
import { ExternalLink, Tag } from "@/shared/ui";
import type { Project } from "../model/data";

type Labels = {
  source: string;
  stack: string;
  newTab: string;
  dwg: string;
  type: string;
  layers: string;
  sheet: string;
  hint: string;
};

/** A project as an engineering drawing sheet: exploded architecture view, layer legend and a title block. */
export function ProjectSheet({
  project,
  lang,
  labels,
  no,
  total,
}: {
  project: Project;
  lang: Locale;
  labels: Labels;
  /** Sheet number, 1-based. */
  no: number;
  total: number;
}) {
  const n = project.layers.length;
  const cells = [
    [labels.dwg, `P-${String(no).padStart(2, "0")}`],
    [labels.type, project.type[lang]],
    [labels.layers, String(n)],
    [labels.sheet, `${no} / ${total}`],
  ] as const;

  return (
    <article
      id={`p-0${no}`}
      className="sheet relative rounded-lg border border-line bg-paper-2 outline outline-line -outline-offset-8"
    >
      <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.1fr_1fr]">
        {/* Decorative: the legend next to it carries the same information as text. */}
        <figure aria-hidden="true" className="flex flex-col gap-3">
          <div
            className="axo bg-grid-fine relative aspect-[4/3] overflow-hidden rounded-md border border-dashed border-line"
            style={{ "--n": n } as CSSProperties}
          >
            <div className="absolute inset-y-0 left-0 w-3/4">
              <span className="axo-axis absolute top-1/2 left-1/2 w-px border-l border-dashed border-accent" />
              {project.layers.map((layer, i) => (
                <div
                  key={layer.name.en}
                  className="axo-layer absolute inset-0 grid place-items-center"
                  style={{ "--i": i, zIndex: n - i } as CSSProperties}
                >
                  <span data-plate={i} className="axo-plate rounded-sm" />
                  <span className="axo-label absolute top-1/2 flex -translate-y-1/2 items-center gap-2 font-mono text-[10px] whitespace-nowrap text-muted uppercase">
                    <span className="w-6 border-t border-dashed border-current" />L{i + 1}<span className="max-sm:hidden">{layer.name[lang]}</span>
                  </span>
                </div>
              ))}
              <span className="axo-packet absolute top-1/2 left-1/2 z-10 -mt-1 -ml-1 size-2 rounded-full bg-accent motion-reduce:hidden" />
            </div>
          </div>
          <figcaption className="hidden font-mono text-xs text-muted [@media(hover:hover)]:block">{labels.hint}</figcaption>
        </figure>

        <div className="flex flex-col gap-5">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h2>
          <p className="text-pretty text-muted">{project.description[lang]}</p>
          <ol aria-label={labels.stack} className="flex flex-col divide-y divide-line border-y border-line">
            {project.layers.map((layer, i) => (
              <li key={layer.name.en} data-layer={i} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                <span className="font-mono text-xs text-accent">L{i + 1}</span>
                <span className="min-w-24 font-medium">{layer.name[lang]}</span>
                <ul className="flex flex-wrap gap-2">
                  {layer.stack.map((tech) => (
                    <li key={tech}>
                      <Tag>{tech}</Tag>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          {project.repo && (
            <ExternalLink
              href={project.repo}
              newTabLabel={labels.newTab}
              className="mt-auto self-start font-medium text-accent underline-offset-4 hover:underline"
            >
              {labels.source}
            </ExternalLink>
          )}
        </div>
      </div>

      {/* Title block, as in the corner of a technical drawing. */}
      <dl className="mx-2 mb-2 grid grid-cols-2 border-t border-line font-mono text-xs sm:grid-cols-4">
        {cells.map(([term, value]) => (
          <div key={term} className="border-line px-6 py-3 sm:px-4 sm:not-last:border-r max-sm:odd:border-r">
            <dt className="text-[10px] text-muted uppercase">{term}</dt>
            <dd className="mt-1 text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
