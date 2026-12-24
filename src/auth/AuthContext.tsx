import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { buildUrl } from "../api/client";
import { configureHttp } from "../api/http";
import { isAllowedRole, type LoginResponse, type User } from "../api/types";

const STORAGE_KEY = "lr.session";

interface Session {
  token: string;
  user: User;
}

export type SignInResult = { ok: true } | { ok: false; reason: "invalid" | "denied" | "error" };

interface AuthValue {
  user: User | null;
  token: string | null;
  sessionExpired: boolean;
  signIn: (username: string, password: string) => Promise<SignInResult>;
  signOut: () => void;
  clearExpired: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

// sessionStorage only: the session ends when the tab is closed, and nothing goes to localStorage.
function loadSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Session;
    if (parsed?.token && parsed.user && isAllowedRole(parsed.user.role)) return parsed;
  } catch {
    // fall through to signed out
  }
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(loadSession);
  const [sessionExpired, setSessionExpired] = useState(false);

  const token = session?.token ?? null;

  const endSession = useCallback((expired: boolean) => {
    sessionStorage.removeItem(STORAGE_KEY);
    setSession(null);
    setSessionExpired(expired);
  }, []);

  useEffect(() => {
    configureHttp({
      getToken: () => token,
      onUnauthorized: () => endSession(true),
    });
  }, [token, endSession]);

  const signIn = useCallback(async (username: string, password: string): Promise<SignInResult> => {
    let response: Response;
    try {
      response = await fetch(buildUrl("/api/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
    } catch {
      return { ok: false, reason: "error" };
    }
    if (response.status === 401) return { ok: false, reason: "invalid" };
    if (!response.ok) return { ok: false, reason: "error" };
    const data = (await response.json()) as LoginResponse;
    if (!isAllowedRole(data.user.role) || data.user.role === "member") {
      return { ok: false, reason: "denied" };
    }
    const next: Session = { token: data.access_token, user: data.user };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSession(next);
    setSessionExpired(false);
    return { ok: true };
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      user: session?.user ?? null,
      token,
      sessionExpired,
      signIn,
      signOut: () => endSession(false),
      clearExpired: () => setSessionExpired(false),
    }),
    [session, token, sessionExpired, signIn, endSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
