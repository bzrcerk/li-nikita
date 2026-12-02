"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative hero layer: a drafting crosshair with live coordinates and an accent grid lit around the pointer.
 * Writes CSS variables from one rAF per move (no React state). Off for touch and reduced motion.
 */
export function BlueprintCursor() {
  const root = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const host = el?.parentElement;
    if (!el || !host || !spot.current || !label.current) return;
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const spotEl = spot.current;
    const labelEl = label.current;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--x", `${x}px`);
        el.style.setProperty("--y", `${y}px`);
        // The lit grid scrolls with parallax, so measure it separately to stay under the pointer.
        const s = spotEl.getBoundingClientRect();
        spotEl.style.setProperty("--x", `${e.clientX - s.left}px`);
        spotEl.style.setProperty("--y", `${e.clientY - s.top}px`);
        labelEl.textContent = `x ${String(Math.round(x)).padStart(4, "0")}  y ${String(Math.round(y)).padStart(4, "0")}`;
        el.dataset.active = "true";
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.dataset.active = "false";
    };

    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      data-active="false"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 data-[active=true]:opacity-100"
    >
      <div ref={spot} className="grid-spotlight parallax absolute inset-0 [--parallax-shift:36px]" />
      <div className="absolute inset-x-0 top-0 h-px translate-y-(--y) bg-accent/25" />
      <div className="absolute inset-y-0 left-0 w-px translate-x-(--x) bg-accent/25" />
      <div className="absolute top-0 left-0 translate-x-(--x) translate-y-(--y)">
        <span className="absolute -top-1.5 -left-1.5 size-3 rounded-full border border-accent" />
        <span ref={label} className="absolute top-3 left-3 font-mono text-[11px] whitespace-pre text-accent" />
      </div>
    </div>
  );
}
