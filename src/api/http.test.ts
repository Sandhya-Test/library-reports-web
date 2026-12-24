import { afterEach, describe, expect, it, vi } from "vitest";
import { apiFetch, configureHttp, UnauthorizedError } from "./http";

afterEach(() => {
  vi.unstubAllGlobals();
  configureHttp({ getToken: () => null, onUnauthorized: () => undefined });
});

describe("apiFetch", () => {
  it("sends the bearer token", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ status: 200, ok: true });
    vi.stubGlobal("fetch", fetchMock);
    configureHttp({ getToken: () => "abc", onUnauthorized: () => undefined });
    await apiFetch("/api/reports/overdue-loans");
    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect(new Headers(init.headers).get("Authorization")).toBe("Bearer abc");
  });

  it("US5-AC6: a 401 calls onUnauthorized and rejects", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ status: 401, ok: false }));
    const onUnauthorized = vi.fn();
    configureHttp({ getToken: () => "abc", onUnauthorized });
    await expect(apiFetch("/api/reports/x")).rejects.toBeInstanceOf(UnauthorizedError);
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});
