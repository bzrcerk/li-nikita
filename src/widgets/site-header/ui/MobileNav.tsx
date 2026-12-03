"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/shared/ui";
import { NavLinks, type NavLink } from "./NavLinks";

export function MobileNav({
  links,
  labels,
}: {
  links: NavLink[];
  labels: { nav: string; open: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function onKeyDown(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === "Escape") {
      setOpen(false);
      toggle.current?.focus();
      return;
    }
    if (e.key !== "Tab") return;
    // Focus trap: Tab cycles between the toggle button and the menu links.
    const items = root.current?.querySelectorAll<HTMLElement>("button, a[href]");
    const first = items?.[0];
    const last = items?.[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  }

  return (
    <div ref={root} className="lg:hidden" onKeyDown={onKeyDown}>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen(!open)}
        className="grid size-10 place-items-center rounded border border-line"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-16 border-b border-line bg-paper px-4 py-3">
        <NavLinks links={links} label={labels.nav} className="flex flex-col" onNavigate={() => setOpen(false)} />
      </div>
    </div>
  );
}
