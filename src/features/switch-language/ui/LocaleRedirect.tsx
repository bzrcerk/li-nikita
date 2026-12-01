"use client";

import { useEffect } from "react";
import { matchLocale } from "@/shared/i18n";
import { LANG_STORAGE_KEY } from "../config";

/** `/` → saved choice → browser language → default (FR-10). Renders nothing; the page shows links as fallback. */
export function LocaleRedirect() {
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LANG_STORAGE_KEY);
    } catch {}
    window.location.replace(`/${matchLocale([saved, ...navigator.languages])}/`);
  }, []);
  return null;
}
