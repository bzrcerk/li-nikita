"use client";

import { useState } from "react";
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

  return (
    <div className="lg:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button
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
