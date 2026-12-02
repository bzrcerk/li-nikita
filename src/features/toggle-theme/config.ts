export const THEME_STORAGE_KEY = "theme";

/** Runs in <head> before first paint: saved choice → OS preference (FR-11, AC-13). */
export const themeScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}`;
