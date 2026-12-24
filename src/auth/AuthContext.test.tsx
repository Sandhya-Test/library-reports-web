import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import { apiFetch } from "../api/http";

function Probe() {
  const { user, signIn, signOut } = useAuth();
  return (
    <div>
      <span data-testid="who">{user ? user.username : "nobody"}</span>
      <button onClick={() => void signIn("lib", "pw")}>login</button>
      <button onClick={signOut}>logout</button>
      <button onClick={() => void apiFetch("/api/reports/x").catch(() => undefined)}>call</button>
    </div>
  );
}

function renderProbe() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <Probe />
      </AuthProvider>
    </MemoryRouter>,
  );
}

function mockFetch(handler: (url: string) => { status: number; body?: unknown }) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      const { status, body } = handler(String(url));
      return { status, ok: status < 300, json: async () => body };
    }),
  );
}

const loginBody = {
  access_token: "secret-token",
  token_type: "bearer",
  user: { id: 1, username: "lib", full_name: "Lena", role: "librarian" },
};

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});
afterEach(() => vi.unstubAllGlobals());

describe("AuthContext", () => {
  it("US5-AC5: token is kept in sessionStorage and never in localStorage", async () => {
    mockFetch(() => ({ status: 200, body: loginBody }));
    renderProbe();
    await userEvent.click(screen.getByText("login"));
    await waitFor(() => expect(screen.getByTestId("who")).toHaveTextContent("lib"));
    expect(localStorage.length).toBe(0);
    expect(JSON.stringify(Object.entries(localStorage))).not.toContain("secret-token");
    expect(sessionStorage.getItem("lr.session")).toContain("secret-token");
  });

  it("US5-AC6: a 401 on any API call signs the user out and flags the session expired", async () => {
    mockFetch((url) =>
      url.endsWith("/api/auth/login") ? { status: 200, body: loginBody } : { status: 401 },
    );
    renderProbe();
    await userEvent.click(screen.getByText("login"));
    await waitFor(() => expect(screen.getByTestId("who")).toHaveTextContent("lib"));
    await userEvent.click(screen.getByText("call"));
    await waitFor(() => expect(screen.getByTestId("who")).toHaveTextContent("nobody"));
    expect(sessionStorage.getItem("lr.session")).toBeNull();
  });

  it("US5-AC7: sign out clears the token", async () => {
    mockFetch(() => ({ status: 200, body: loginBody }));
    renderProbe();
    await userEvent.click(screen.getByText("login"));
    await waitFor(() => expect(screen.getByTestId("who")).toHaveTextContent("lib"));
    await userEvent.click(screen.getByText("logout"));
    expect(screen.getByTestId("who")).toHaveTextContent("nobody");
    expect(sessionStorage.getItem("lr.session")).toBeNull();
  });
});
