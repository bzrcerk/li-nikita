"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/shared/ui";
import { THEME_STORAGE_KEY } from "../config";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle({ label }: { label: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      onClick={toggle}
      className="relative h-7 w-12 shrink-0 rounded-full border border-line bg-paper-2"
    >
      <span className="absolute top-0.5 left-0.5 grid size-[1.375rem] place-items-center rounded-full bg-ink text-paper transition-transform dark:translate-x-5 dark:bg-accent">
        <Icon name={dark ? "moon" : "sun"} size={16} className="size-3.5" />
      </span>
    </button>
  );
}
