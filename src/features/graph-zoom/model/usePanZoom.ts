import { useCallback, useEffect, useRef, useState } from "react";

export const MIN_ZOOM = 0.5;
export const MAX_ZOOM = 2.5;
/** Below this scale text is unreadable, so a narrow screen fits the height and pans sideways instead. */
const READABLE_ZOOM = 0.75;
const PADDING = 16;
/** Pixels of content that must stay on screen while panning. */
const KEEP_VISIBLE = 80;
const DRAG_THRESHOLD = 4;

type Size = { width: number; height: number };
type Rect = Size & { x: number; y: number };
type Point = { x: number; y: number };
/** `smooth` asks the view to animate (buttons, reveal); gestures apply immediately. */
export type View = { k: number; x: number; y: number; smooth: boolean };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Pan and zoom as one transform for a content box of `content` size inside the element at `viewportRef`.
 * Pointer drag pans, two pointers pinch, Ctrl/⌘ + wheel (and trackpad pinch) zooms; plain wheel keeps scrolling the page.
 */
export function usePanZoom(content: Size) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View | null>(null);
  const touched = useRef(false); // user moved the view: stop auto-fitting on resize
  const pointers = useRef(new Map<number, Point>());
  const drag = useRef<{ start: Point; moved: boolean } | null>(null);

  const bounded = useCallback(
    (k: number, x: number, y: number, smooth: boolean): View => {
      const el = viewportRef.current;
      const vw = el?.clientWidth ?? 0;
      const vh = el?.clientHeight ?? 0;
      return {
        k,
        x: clamp(x, KEEP_VISIBLE - content.width * k, vw - KEEP_VISIBLE),
        y: clamp(y, KEEP_VISIBLE - content.height * k, vh - KEEP_VISIBLE),
        smooth,
      };
    },
    [content.width, content.height],
  );

  const fit = useCallback(
    (smooth = true) => {
      const el = viewportRef.current;
      if (!el) return;
      const kw = (el.clientWidth - 2 * PADDING) / content.width;
      const kh = (el.clientHeight - 2 * PADDING) / content.height;
      const k = clamp(Math.min(1, kh, Math.max(kw, READABLE_ZOOM)), MIN_ZOOM, MAX_ZOOM);
      touched.current = false;
      setView({
        k,
        x: Math.max(PADDING, (el.clientWidth - content.width * k) / 2),
        y: Math.max(PADDING, (el.clientHeight - content.height * k) / 2),
        smooth,
      });
    },
    [content.width, content.height],
  );

  /** Zoom by `factor` keeping the viewport point (px, py) still. */
  const zoomAt = useCallback(
    (factor: number, px: number, py: number, smooth: boolean) => {
      touched.current = true;
      setView((v) => {
        if (!v) return v;
        const k = clamp(v.k * factor, MIN_ZOOM, MAX_ZOOM);
        const r = k / v.k;
        return bounded(k, px - (px - v.x) * r, py - (py - v.y) * r, smooth);
      });
    },
    [bounded],
  );

  const zoomBy = useCallback(
    (factor: number) => {
      const el = viewportRef.current;
      if (el) zoomAt(factor, el.clientWidth / 2, el.clientHeight / 2, true);
    },
    [zoomAt],
  );

  const panBy = useCallback(
    (dx: number, dy: number) => {
      touched.current = true;
      setView((v) => v && bounded(v.k, v.x + dx, v.y + dy, false));
    },
    [bounded],
  );

  /** Bring a content-space rect into view (centering it) unless it is already visible; `inset` is covered by overlays. */
  const reveal = useCallback(
    (rect: Rect, inset: { right?: number; bottom?: number } = {}) => {
      const el = viewportRef.current;
      if (!el) return;
      const right = el.clientWidth - (inset.right ?? 0);
      const bottom = el.clientHeight - (inset.bottom ?? 0);
      setView((v) => {
        if (!v) return v;
        const left = v.x + rect.x * v.k;
        const top = v.y + rect.y * v.k;
        const visible =
          left >= PADDING &&
          top >= PADDING &&
          left + rect.width * v.k <= right - PADDING &&
          top + rect.height * v.k <= bottom - PADDING;
        if (visible) return v;
        touched.current = true;
        const cx = (rect.x + rect.width / 2) * v.k;
        const cy = (rect.y + rect.height / 2) * v.k;
        return bounded(v.k, right / 2 - cx, bottom / 2 - cy, true);
      });
    },
    [bounded],
  );

  // Fit on first measure and on resize, until the user has moved the view.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      if (!touched.current) fit(false);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [fit]);

  // React's onWheel is passive, so preventDefault (stopping browser zoom) needs a native listener.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const delta = clamp(e.deltaMode === 1 ? e.deltaY * 20 : e.deltaY, -25, 25);
      const box = el.getBoundingClientRect();
      zoomAt(Math.exp(-delta * 0.01), e.clientX - box.left, e.clientY - box.top, false);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const handlers = {
    onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const point = { x: e.clientX, y: e.clientY };
      pointers.current.set(e.pointerId, point);
      if (pointers.current.size === 1) drag.current = { start: point, moved: false };
    },
    onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
      const prev = pointers.current.get(e.pointerId);
      const d = drag.current;
      if (!prev || !d) return;
      const point = { x: e.clientX, y: e.clientY };
      if (!d.moved) {
        if (Math.hypot(point.x - d.start.x, point.y - d.start.y) < DRAG_THRESHOLD) return;
        d.moved = true;
      }
      // Capture only once it is a drag, so a plain click still reaches the node under the pointer.
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);

      const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
      if (other) {
        const box = e.currentTarget.getBoundingClientRect();
        const before = { x: (prev.x + other.x) / 2, y: (prev.y + other.y) / 2 };
        const after = { x: (point.x + other.x) / 2, y: (point.y + other.y) / 2 };
        const ratio = Math.hypot(point.x - other.x, point.y - other.y) / (Math.hypot(prev.x - other.x, prev.y - other.y) || 1);
        zoomAt(ratio, after.x - box.left, after.y - box.top, false);
        panBy(after.x - before.x, after.y - before.y);
      } else {
        panBy(point.x - prev.x, point.y - prev.y);
      }
      pointers.current.set(e.pointerId, point);
    },
    onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
      pointers.current.delete(e.pointerId);
      if (pointers.current.size === 0) drag.current = null;
    },
  };

  return {
    viewportRef,
    view,
    fit,
    zoomBy,
    reveal,
    handlers: { ...handlers, onPointerCancel: handlers.onPointerUp },
  };
}
