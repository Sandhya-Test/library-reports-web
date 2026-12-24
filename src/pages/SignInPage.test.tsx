import { createElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider } from "../auth/AuthContext";
import SignInPage from "./SignInPage";

function Path() {
  const location = useLocation();
  return createElement("span", { "data-testid": "path" }, location.pathname);
}

function renderPage() {
  const routes = createElement(
    Routes,
    null,
    createElement(Route, { path: "/signin", element: createElement(SignInPage) }),
    createElement(Route, {
      path: "/overdue",
      element: createElement("h1", null, "Overdue loans"),
    }),
  );
  const tree = createElement(
    MemoryRouter,
    { initialEntries: ["/signin"] },
    createElement(AuthProvider, null, routes, createElement(Path)),
  );
  return render(tree);
}

function login(role: string, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue({
    status,
    ok: status >= 200 && status < 300,
    json: async () => ({
      access_token: "tok-123",
      token_type: "bearer",
      user: { id: 1, username: "u", full_name: "Test User", role },
    }),
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function submit(username = "u", password = "pw") {
  if (username) await userEvent.type(screen.getByLabelText("Username"), username);
  if (password) await userEvent.type(screen.getByLabelText("Password"), password);
  await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe("sign-in page", () => {
  it("US5-AC1: librarian login calls POST /api/auth/login and opens Overdue loans", async () => {
    const fetchMock = login("librarian");
    renderPage();
    await submit();
    await waitFor(() => expect(screen.getByTestId("path")).toHaveTextContent("/overdue"));
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toMatch(/\/api\/auth\/login$/);
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({ username: "u", password: "pw" });
  });

  it("US5-AC2: admin login is granted", async () => {
    login("admin");
    renderPage();
    await submit();
    await waitFor(() => expect(screen.getByTestId("path")).toHaveTextContent("/overdue"));
  });

  it("US5-AC3: member login shows access denied and requests no report", async () => {
    const fetchMock = login("member");
    renderPage();
    await submit();
    expect(await screen.findByText("Access denied")).toBeInTheDocument();
    expect(screen.getByTestId("path")).toHaveTextContent("/signin");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(sessionStorage.length).toBe(0);
  });

  it("US5-AC4: a 401 from login shows the inline credentials error", async () => {
    login("librarian", 401);
    renderPage();
    await submit();
    expect(await screen.findByText("Incorrect username or password")).toBeInTheDocument();
  });

  it("US5-AC9: empty fields show validation messages and send no request", async () => {
    const fetchMock = login("librarian");
    renderPage();
    await submit("", "");
    expect(screen.getByText("Enter your username.")).toBeInTheDocument();
    expect(screen.getByText("Enter your password.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
