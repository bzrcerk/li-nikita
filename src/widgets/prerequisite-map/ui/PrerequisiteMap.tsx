"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getAncestors, getDescendants, getDirect, semesters, type Semester } from "@/entities/subject";
import { CourseSearch, type CourseOption } from "@/features/course-search";
import { GraphModeToggle, type GraphMode } from "@/features/graph-mode-toggle";
import { usePanZoom, ZoomControls } from "@/features/graph-zoom";
import type { Locale } from "@/shared/i18n";
import { fill } from "@/shared/lib";
import { buildLayout, edgePath, NODE, wrapName, type MapEdge, type MapNode } from "../model/layout";
import { DetailsPanel } from "./DetailsPanel";
import type { MapLabels } from "./labels";
import { ListView } from "./ListView";

const layout = buildLayout(semesters);
const content = { width: layout.width, height: layout.height };
/** Width the desktop details panel covers on the right of the graph (w-72 + gap). */
const PANEL_INSET = 300;
/** Mobile bottom sheet height (max-h-[50dvh]) and the page's scroll-padding-top (globals.css). */
const SHEET_SHARE = 0.5;
const SCROLL_PADDING = 80;
const NO_LINKS = { prerequisites: [], unlocks: [] };

type NodeState = "idle" | "selected" | "direct" | "indirect" | "dim";
type EdgeState = Exclude<NodeState, "selected">;

const statusStyle: Record<Semester["status"], { fill: string; stroke: string; dash?: string }> = {
  completed: { fill: "fill-paper-2", stroke: "stroke-muted" },
  inProgress: { fill: "fill-paper-2", stroke: "stroke-accent" },
  planned: { fill: "fill-paper", stroke: "stroke-muted", dash: "5 4" },
};
// Highlight never relies on colour alone: width, dash and opacity change too.
const edgeStyle: Record<EdgeState, { g: string; width: number; dash?: string }> = {
  idle: { g: "text-muted opacity-50", width: 1.5 },
  dim: { g: "text-muted opacity-15", width: 1.25 },
  indirect: { g: "text-accent opacity-80", width: 1.75, dash: "6 4" },
  direct: { g: "text-accent", width: 2.75 },
};

export function PrerequisiteMap({
  lang,
  labels: t,
  headingLevel = 3,
  fullHeight = false,
}: {
  lang: Locale;
  labels: MapLabels;
  /** Level of the course heading in the details panel, so the page outline has no gaps. */
  headingLevel?: 2 | 3;
  fullHeight?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<GraphMode>("prerequisites");
  const [query, setQuery] = useState("");
  const [focusId, setFocusId] = useState(layout.nodes[0]!.id);
  const svgRef = useRef<SVGSVGElement>(null);
  const { viewportRef, view, fit, zoomBy, reveal, handlers } = usePanZoom(content);

  const selected = selectedId ? layout.byId.get(selectedId) : undefined;
  const code = selected?.subject.code ?? null;
  const related = useMemo(
    () => (code ? (mode === "prerequisites" ? getAncestors(code) : getDescendants(code)) : new Set<string>()),
    [code, mode],
  );
  const direct = useMemo(() => (code ? getDirect(code) : NO_LINKS), [code]);
  const directSet = new Set(mode === "prerequisites" ? direct.prerequisites : direct.unlocks);

  const options = useMemo<CourseOption[]>(
    () =>
      layout.nodes
        .filter((n) => !n.subject.code || layout.byCode.get(n.subject.code) === n)
        .map((n) => ({
          id: n.id,
          code: n.subject.code,
          name: n.subject.name[lang],
          hint: [n.subject.code, fill(t.semester, { n: n.semester.number })].filter(Boolean).join(" · "),
        })),
    [lang, t.semester],
  );

  // ?course=CSCI2105&mode=unlocks makes a view shareable; a static export can only read it on the client.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const node = layout.byCode.get(params.get("course") ?? "");
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL after hydration */
    if (params.get("mode") === "unlocks") setMode("unlocks");
    if (node) {
      setSelectedId(node.id);
      setFocusId(node.id);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (code) url.searchParams.set("course", code);
    else url.searchParams.delete("course");
    if (mode === "unlocks") url.searchParams.set("mode", mode);
    else url.searchParams.delete("mode");
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  }, [code, mode]);

  const frameRef = useRef<HTMLDivElement>(null);

  /** Area of the graph covered by the details panel; on mobile also scrolls the map above the bottom sheet. */
  function panelInset(scroll: boolean) {
    if (window.matchMedia("(min-width: 768px)").matches) return { right: PANEL_INSET };
    const frame = frameRef.current;
    if (!frame) return {};
    if (scroll) {
      const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
      frame.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
    }
    return { bottom: Math.max(0, SCROLL_PADDING + frame.clientHeight - window.innerHeight * SHEET_SHARE) };
  }
  const rectOf = (n: MapNode) => ({ x: n.x, y: n.y, ...NODE });

  function select(id: string) {
    const node = layout.byId.get(id);
    if (!node) return;
    setSelectedId(id);
    setFocusId(id);
    reveal(rectOf(node), panelInset(true));
  }

  function focusNode(id: string) {
    const node = layout.byId.get(id);
    if (!node) return;
    setFocusId(id);
    svgRef.current?.querySelector<SVGGElement>(`[data-id="${id}"]`)?.focus({ preventScroll: true });
    reveal(rectOf(node), selectedId ? panelInset(false) : {});
  }

  function close() {
    if (selectedId) focusNode(selectedId);
    setSelectedId(null);
  }

  function reset() {
    setSelectedId(null);
    setQuery("");
    fit();
  }

  function onNodeKeyDown(e: React.KeyboardEvent, node: MapNode) {
    const column = layout.columns[node.col]!;
    let target: MapNode | undefined;
    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (node.id === selectedId) setSelectedId(null);
        else select(node.id);
        return;
      case "ArrowUp":
        target = column[node.row - 1];
        break;
      case "ArrowDown":
        target = column[node.row + 1];
        break;
      case "Home":
        target = column[0];
        break;
      case "End":
        target = column.at(-1);
        break;
      case "ArrowLeft":
      case "ArrowRight": {
        const next = layout.columns[node.col + (e.key === "ArrowLeft" ? -1 : 1)];
        target = next?.[Math.min(node.row, next.length - 1)];
        break;
      }
      default:
        return;
    }
    e.preventDefault();
    if (target) focusNode(target.id);
  }

  function nodeState(node: MapNode): NodeState {
    if (!selected) return "idle";
    if (node.id === selected.id) return "selected";
    const c = node.subject.code;
    if (c && related.has(c)) return directSet.has(c) ? "direct" : "indirect";
    return "dim";
  }

  function edgeState({ from, to }: MapEdge): EdgeState {
    if (!code) return "idle";
    const [a, b] = [from.subject.code!, to.subject.code!];
    const prerequisites = mode === "prerequisites";
    const onPath = prerequisites ? related.has(a) && (b === code || related.has(b)) : related.has(b) && (a === code || related.has(a));
    if (!onPath) return "dim";
    return (prerequisites ? b === code : a === code) ? "direct" : "indirect";
  }

  // Highlighted edges last, so they are drawn on top.
  const edges = layout.edges
    .map((edge) => ({ edge, state: edgeState(edge) }))
    .sort((x, y) => Number(x.state === "direct" || x.state === "indirect") - Number(y.state === "direct" || y.state === "indirect"));

  const announcement = selected
    ? fill(t.announce[mode], { course: code ?? selected.subject.name[lang], n: related.size })
    : "";

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape" && selectedId) close();
      }}
    >
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <CourseSearch
          options={options}
          query={query}
          onQueryChange={setQuery}
          onSelect={select}
          labels={{ label: t.searchLabel, placeholder: t.searchPlaceholder, noMatch: t.noMatch }}
        />
        <GraphModeToggle value={mode} onChange={setMode} labels={{ legend: t.modeLabel, modes: t.modes }} />
      </div>

      <div
        ref={frameRef}
        // Focus can scroll an overflow-hidden box; the view is moved only by the transform.
        onScroll={(e) => e.currentTarget.scrollTo(0, 0)}
        className={`relative overflow-hidden rounded-2xl border border-line bg-paper ${
          fullHeight ? "h-[calc(100dvh-21rem)] min-h-[28rem]" : "h-[28rem] md:h-[34rem]"
        }`}
      >
        <div aria-hidden="true" className="bg-grid-fine absolute inset-0" style={{ maskImage: "none" }} />
        <div ref={viewportRef} {...handlers} className="absolute inset-0 cursor-grab touch-none select-none active:cursor-grabbing">
          <svg ref={svgRef} role="group" aria-label={t.graphLabel} className="size-full">
            <g
              style={{
                transform: view ? `translate(${view.x}px, ${view.y}px) scale(${view.k})` : undefined,
                transformOrigin: "0 0",
                visibility: view ? undefined : "hidden",
              }}
              className={view?.smooth ? "transition-transform duration-300 ease-out" : undefined}
            >
              {layout.columns.map((column) => {
                const { semester, x } = column[0]!;
                return (
                  <g key={semester.number} aria-hidden="true" transform={`translate(${x} 0)`}>
                    <text y={14} className="fill-ink font-mono text-[11px] font-semibold tracking-widest uppercase">
                      {fill(t.semester, { n: semester.number })}
                    </text>
                    <text y={30} className="fill-muted text-[11px]">
                      {t.status[semester.status]}
                    </text>
                    <line x1={0} x2={NODE.width} y1={40} y2={40} className="stroke-line" />
                  </g>
                );
              })}

              <g aria-hidden="true" fill="none">
                {edges.map(({ edge, state }) => {
                  const style = edgeStyle[state];
                  return (
                    <g key={edge.id} className={`transition-opacity ${style.g}`}>
                      <path d={edgePath(edge)} className="stroke-current" strokeWidth={style.width} strokeDasharray={style.dash} />
                      <circle cx={edge.to.x} cy={edge.to.y + NODE.height / 2} r={3.5} className="fill-current" />
                    </g>
                  );
                })}
              </g>

              {layout.nodes.map((node) => {
                const state = nodeState(node);
                const { subject, semester } = node;
                const status = statusStyle[semester.status];
                const isSelected = state === "selected";
                const highlighted = state === "direct" || state === "indirect";
                const name = subject.name[lang];
                return (
                  <g
                    key={node.id}
                    data-id={node.id}
                    role="button"
                    tabIndex={node.id === focusId ? 0 : -1}
                    aria-pressed={isSelected}
                    aria-label={`${subject.code ?? ""} ${name}, ${fill(t.semester, { n: semester.number })}, ${t.status[semester.status]}`}
                    transform={`translate(${node.x} ${node.y})`}
                    onClick={() => (isSelected ? setSelectedId(null) : select(node.id))}
                    onKeyDown={(e) => onNodeKeyDown(e, node)}
                    onFocus={() => setFocusId(node.id)}
                    className={`group cursor-pointer outline-none transition-opacity ${state === "dim" ? "opacity-30" : ""}`}
                  >
                    <title>{name}</title>
                    <rect
                      x={-5}
                      y={-5}
                      width={NODE.width + 10}
                      height={NODE.height + 10}
                      rx={14}
                      fill="none"
                      strokeWidth={2}
                      className="stroke-accent opacity-0 group-focus-visible:opacity-100"
                    />
                    <rect
                      width={NODE.width}
                      height={NODE.height}
                      rx={10}
                      strokeWidth={isSelected ? 2 : state === "direct" ? 3 : state === "indirect" ? 2.25 : semester.status === "inProgress" ? 2 : 1.25}
                      strokeDasharray={isSelected ? undefined : status.dash}
                      className={`transition-colors ${
                        isSelected ? "fill-cta stroke-cta" : `${status.fill} ${highlighted ? "stroke-accent" : status.stroke}`
                      } group-hover:stroke-accent`}
                    />
                    {highlighted && (
                      <circle
                        cx={NODE.width - 12}
                        cy={13}
                        r={4}
                        strokeWidth={1.5}
                        className={state === "direct" ? "fill-accent stroke-accent" : "fill-none stroke-accent"}
                      />
                    )}
                    <text x={12} y={19} className={`font-mono text-[10.5px] ${isSelected ? "fill-cta-ink" : "fill-muted"}`}>
                      {subject.code ?? "—"}
                    </text>
                    {wrapName(name).map((line, i) => (
                      <text
                        key={i}
                        x={12}
                        y={37 + i * 15}
                        className={`text-[12.5px] font-medium ${isSelected ? "fill-cta-ink" : "fill-ink"}`}
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <div className="absolute bottom-3 left-3">
          <ZoomControls zoom={view?.k ?? 1} onZoom={zoomBy} onReset={reset} labels={t} />
        </div>

        {selected && (
          <DetailsPanel
            node={selected}
            layout={layout}
            direct={direct}
            mode={mode}
            highlighted={related.size}
            lang={lang}
            labels={t}
            headingLevel={headingLevel}
            onSelectCode={(c) => {
              const node = layout.byCode.get(c);
              if (node) select(node.id);
            }}
            onClose={close}
          />
        )}
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-muted">
        <Legend labels={t} />
        <p>{selected ? t.hint : `${t.empty} ${t.hint}`}</p>
      </div>

      <ListView layout={layout} lang={lang} labels={t} />
    </div>
  );
}

function Legend({ labels: t }: { labels: MapLabels }) {
  const nodes = (Object.keys(statusStyle) as Semester["status"][]).map((status) => ({
    key: status,
    label: t.status[status],
    swatch: (
      <rect
        x={1}
        y={1}
        width={26}
        height={14}
        rx={4}
        strokeWidth={status === "inProgress" ? 2 : 1.25}
        strokeDasharray={statusStyle[status].dash ? "3 2" : undefined}
        className={`${statusStyle[status].fill} ${statusStyle[status].stroke}`}
      />
    ),
  }));
  const links = (["direct", "indirect"] as const).map((state) => ({
    key: state,
    label: t.legend[state],
    swatch: (
      <line
        x1={1}
        x2={27}
        y1={8}
        y2={8}
        strokeWidth={edgeStyle[state].width}
        strokeDasharray={edgeStyle[state].dash ? "4 3" : undefined}
        className="stroke-accent"
      />
    ),
  }));
  return (
    <ul aria-label={t.legend.title} className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {[...nodes, ...links].map(({ key, label, swatch }) => (
        <li key={key} className="flex items-center gap-1.5">
          <svg width={28} height={16} aria-hidden="true">
            {swatch}
          </svg>
          {label}
        </li>
      ))}
    </ul>
  );
}
