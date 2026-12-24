import { buildUrl } from "./client";

interface HttpHooks {
  getToken: () => string | null;
  onUnauthorized: () => void;
}

let hooks: HttpHooks = { getToken: () => null, onUnauthorized: () => undefined };

/** Called by the auth provider so apiFetch can add the token and react to 401. */
export function configureHttp(next: HttpHooks): void {
  hooks = next;
}

export class UnauthorizedError extends Error {
  constructor() {
    super("Unauthorized");
    this.name = "UnauthorizedError";
  }
}

/** fetch against the Library API with the bearer token; any 401 signs the user out. */
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  const token = hooks.getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(buildUrl(path), { ...init, headers });
  if (response.status === 401) {
    hooks.onUnauthorized();
    throw new UnauthorizedError();
  }
  return response;
}
