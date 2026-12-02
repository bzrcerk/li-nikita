"use client";

import { useId, useState } from "react";
import { Icon, type IconName } from "@/shared/ui";

type Area = { key: string; icon: IconName; title: string; text: string };

/** Tabs for the work areas, drawn as pipeline stages (WAI-ARIA tabs pattern, arrow keys move between tabs). */
export function HftAreas({ areas, label }: { areas: Area[]; label: string }) {
  const [active, setActive] = useState(0);
  const id = useId();

  function onKeyDown(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + areas.length) % areas.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="mt-5 max-w-2xl rounded-2xl border border-line bg-paper-2 p-4 sm:p-5">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="relative grid grid-cols-4 gap-2">
        <span aria-hidden="true" className="absolute top-5 right-[12.5%] left-[12.5%] h-px bg-line">
          <span
            className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${(active / (areas.length - 1)) * 100}%` }}
          />
        </span>
        {areas.map((area, i) => (
          <button
            key={area.key}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="group relative flex flex-col items-center gap-2 rounded-lg text-center"
          >
            <span
              className={`grid size-10 place-items-center rounded-full border transition-all ${
                i <= active ? "border-accent bg-paper text-accent" : "border-line bg-paper text-muted group-hover:text-accent"
              } ${i === active ? "scale-110 ring-4 ring-accent/20" : ""}`}
            >
              <Icon name={area.icon} />
            </span>
            <span className={`text-xs leading-tight sm:text-sm ${i === active ? "font-semibold" : "text-muted max-sm:sr-only"}`}>{area.title}</span>
          </button>
        ))}
      </div>
      {areas.map((area, i) => (
        <p
          key={area.key}
          id={i === active ? `${id}-panel` : undefined}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="mt-4 animate-rise border-t border-line pt-4 text-sm"
        >
          {area.text}
        </p>
      ))}
    </div>
  );
}
