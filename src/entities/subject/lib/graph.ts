import { semesters } from "../model/data";
import type { Semester } from "../model/types";

type Adjacency = Map<string, Set<string>>;
type Graph = { requires: Adjacency; unlocks: Adjacency };

const cache = new WeakMap<Semester[], Graph>();

function buildGraph(list: Semester[]): Graph {
  const cached = cache.get(list);
  if (cached) return cached;
  const graph: Graph = { requires: new Map(), unlocks: new Map() };
  const link = (map: Adjacency, from: string, to: string) => map.set(from, (map.get(from) ?? new Set()).add(to));
  for (const { subjects } of list) {
    for (const { code, prerequisites = [] } of subjects) {
      if (!code) continue;
      for (const required of prerequisites) {
        link(graph.requires, code, required);
        link(graph.unlocks, required, code);
      }
    }
  }
  cache.set(list, graph);
  return graph;
}

/** Breadth-first walk; the start course itself is not included. */
function walk(start: string, next: Adjacency): Set<string> {
  const seen = new Set<string>();
  const queue = [start];
  for (let code = queue.shift(); code !== undefined; code = queue.shift()) {
    for (const n of next.get(code) ?? []) {
      if (n !== start && !seen.has(n)) {
        seen.add(n);
        queue.push(n);
      }
    }
  }
  return seen;
}

/** Courses directly required by `code` and courses that directly require it. */
export function getDirect(code: string, list: Semester[] = semesters) {
  const { requires, unlocks } = buildGraph(list);
  return { prerequisites: [...(requires.get(code) ?? [])], unlocks: [...(unlocks.get(code) ?? [])] };
}

/** Every course that leads to `code` (transitive prerequisites). */
export function getAncestors(code: string, list: Semester[] = semesters): Set<string> {
  return walk(code, buildGraph(list).requires);
}

/** Every course that `code` opens up (transitive unlocks). */
export function getDescendants(code: string, list: Semester[] = semesters): Set<string> {
  return walk(code, buildGraph(list).unlocks);
}
