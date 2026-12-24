export type ThemeName = "light" | "dark";

/** Names of the CSS variables defined in tokens.css that components may use. */
export const tokenNames = {
  brand: "--color-brand",
  surface: "--color-surface",
  text: "--color-text",
  ribbonColor: "--ribbon-color",
  ribbonWidth: "--ribbon-width",
  ribbonLength: "--ribbon-length",
} as const;

export function nextTheme(current: ThemeName): ThemeName {
  return current === "light" ? "dark" : "light";
}

/** Starting theme: the visitor's operating-system preference, light when unknown. */
export function getInitialTheme(): ThemeName {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "light";
}

/** Switches the whole app between the light and dark token sets. */
export function applyTheme(theme: ThemeName, root: HTMLElement = document.documentElement): void {
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }
}
