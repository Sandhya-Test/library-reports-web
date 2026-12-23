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

/** Switches the whole app between the light and dark token sets. */
export function applyTheme(theme: ThemeName, root: HTMLElement = document.documentElement): void {
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }
}
