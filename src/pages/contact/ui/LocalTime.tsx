"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Almaty", hour: "2-digit", minute: "2-digit" });

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}

/** Live clock in Almaty; the static export renders "--:--" until hydration. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "--:--");
  return (
    <time suppressHydrationWarning className="tabular-nums">
      {time}
      <span className="animate-pulse text-accent motion-reduce:animate-none" aria-hidden="true">
        {" "}
        ●
      </span>{" "}
      <span className="text-muted">UTC+5</span>
    </time>
  );
}
