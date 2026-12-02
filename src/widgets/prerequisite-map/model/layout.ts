import type { Semester, Subject } from "@/entities/subject";

export const NODE = { width: 168, height: 62 };
const COLUMN = 212;
const ROW = 76;
const HEADER = 52;
/** Characters per name line at 12.5px in a 168px node; sized for the wider Cyrillic glyphs. */
const LINE_CHARS = 19;

export type MapNode = {
  id: string;
  subject: Subject;
  semester: Semester;
  col: number;
  row: number;
  x: number;
  y: number;
};
export type MapEdge = { id: string; from: MapNode; to: MapNode };

/** Columns = semesters, rows = study-plan order, so no auto-layout is needed. */
export function buildLayout(semesters: Semester[]) {
  const columns = semesters.map((semester, col) =>
    semester.subjects.map(
      (subject, row): MapNode => ({
        id: `s${semester.number}-${row}`,
        subject,
        semester,
        col,
        row,
        x: col * COLUMN,
        y: HEADER + row * ROW,
      }),
    ),
  );
  const nodes = columns.flat();
  // A course repeated across semesters (languages, PE) has no links; its first occurrence stands for the code.
  const byCode = new Map<string, MapNode>();
  for (const node of nodes) if (node.subject.code && !byCode.has(node.subject.code)) byCode.set(node.subject.code, node);

  const edges = nodes.flatMap((to) =>
    (to.subject.prerequisites ?? []).flatMap((code): MapEdge[] => {
      const from = byCode.get(code);
      return from ? [{ id: `${code}>${to.id}`, from, to }] : [];
    }),
  );
  const rows = Math.max(...columns.map((c) => c.length));
  return {
    columns,
    nodes,
    edges,
    byCode,
    byId: new Map(nodes.map((n) => [n.id, n])),
    width: (semesters.length - 1) * COLUMN + NODE.width,
    height: HEADER + (rows - 1) * ROW + NODE.height,
  };
}

export type Layout = ReturnType<typeof buildLayout>;

/** Horizontal cubic Bézier from the right side of `from` to the left side of `to`. */
export function edgePath({ from, to }: MapEdge): string {
  const x1 = from.x + NODE.width;
  const y1 = from.y + NODE.height / 2;
  const x2 = to.x;
  const y2 = to.y + NODE.height / 2;
  const dx = Math.max(32, (x2 - x1) / 2);
  return `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
}

/** Word-wrap a name into at most two lines, ellipsis on overflow (SVG text has no wrapping). */
export function wrapName(name: string): string[] {
  const lines: string[] = [];
  for (const word of name.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= LINE_CHARS) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  const shown = lines.length > 2 ? [lines[0]!, lines.slice(1).join(" ")] : lines;
  return shown.map((l, i) => (l.length > LINE_CHARS || (i === 1 && lines.length > 2) ? `${l.slice(0, LINE_CHARS - 1).trimEnd()}…` : l));
}
