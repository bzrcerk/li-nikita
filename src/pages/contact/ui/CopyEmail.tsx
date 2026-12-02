"use client";

import { useState } from "react";
import { Icon } from "@/shared/ui";

/** Copies the address; the result is announced through the live region. */
export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  async function onClick() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      // Clipboard blocked (http, permissions): the mailto link next to it still works.
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
    >
      <Icon name={done ? "check" : "copy"} size={16} className={done ? "text-accent" : undefined} />
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
