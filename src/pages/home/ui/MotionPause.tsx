"use client";

import { useState } from "react";
import { Icon } from "@/shared/ui";

/** WCAG 2.2.2: a visible control that pauses the auto-scrolling marquee for keyboard and touch users, not only on hover. */
export function MotionPause({ label, children }: { label: string; children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div data-paused={paused || undefined} className="group/marquee">
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
        className="mb-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted hover:border-accent hover:text-ink motion-reduce:hidden"
      >
        <Icon name={paused ? "play" : "pause"} size={16} />
        {label}
      </button>
      {children}
    </div>
  );
}
