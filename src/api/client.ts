const DEFAULT_API_BASE_URL = "http://localhost:8000";

/** Base URL of the Library API, from VITE_API_BASE_URL (read on each call). */
export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  const base = configured && configured.trim() !== "" ? configured.trim() : DEFAULT_API_BASE_URL;
  return base.replace(/\/+$/, "");
}

/** Builds a full API URL from a path such as "/auth/login". */
export function buildUrl(path: string): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalised}`;
}
