import { useCallback, useEffect, useState } from "react";
import { apiFetch, UnauthorizedError } from "./http";

export interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

/**
 * Loads JSON from the Library API through apiFetch.
 * A 401 is handled by apiFetch (it signs the user out), so it is not shown as an error here.
 */
export function useApi<T>(path: string): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    (async () => {
      try {
        const response = await apiFetch(path);
        if (!response.ok) {
          throw new Error(
            response.status === 403
              ? "You don't have permission to view this report."
              : `The server responded with status ${response.status}.`,
          );
        }
        const json = (await response.json()) as T;
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      } catch (err) {
        if (cancelled || err instanceof UnauthorizedError) return;
        setError(
          err instanceof Error && err.message && err.name !== "TypeError"
            ? err.message
            : "We couldn't reach the server. Check your connection and try again.",
        );
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [path, nonce]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);

  return { data, loading, error, reload };
}
