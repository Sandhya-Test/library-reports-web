import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";

function Path() {
  return <span data-testid="path">{useLocation().pathname}</span>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
        <Path />
      </AuthProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  sessionStorage.setItem(
    "lr.session",
    JSON.stringify({
      token: "tok",
      user: { id: 1, username: "lib", full_name: "Lena Librarian", role: "librarian" },
    }),
  );
  // Each report answers with its own empty shape, so pages settle on their empty state.
  vi.spyOn(globalThis, "fetch").mockImplementation((input) => {
    const url = String(input instanceof Request ? input.url : input);
    const body = url.includes("/overdue-loans")
      ? { items: [], total: 0, limit: 20, offset: 0 }
      : [];
    return Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.removeAttribute("data-theme");
});

describe("routing", () => {
  it("redirects / to /overdue", () => {
    renderAt("/");
    expect(screen.getByTestId("path")).toHaveTextContent("/overdue");
    expect(screen.getByRole("heading", { name: "Overdue loans", level: 1 })).toBeInTheDocument();
  });

  it("shows the most borrowed page", () => {
    renderAt("/most-borrowed");
    expect(screen.getByRole("heading", { name: "Most borrowed", level: 1 })).toBeInTheDocument();
  });

  it("navigates with the shell links", async () => {
    renderAt("/overdue");
    await userEvent.click(screen.getByRole("link", { name: /most borrowed/i }));
    expect(screen.getByTestId("path")).toHaveTextContent("/most-borrowed");
  });
});

describe("shell", () => {
  it("shows the signed-in user and role", () => {
    renderAt("/overdue");
    expect(screen.getByTestId("shell-user")).toHaveTextContent("Lena Librarian · librarian");
  });

  it("renders the bookmark ribbon on the page header and empty state", async () => {
    renderAt("/most-borrowed");
    expect(screen.getByTestId("bookmark-ribbon")).toBeInTheDocument();
    expect(await screen.findByTestId("empty-ribbon")).toBeInTheDocument();
  });

  it("toggles the theme", async () => {
    renderAt("/overdue");
    await userEvent.click(screen.getByRole("button", { name: /switch to dark/i }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    await userEvent.click(screen.getByRole("button", { name: /switch to light/i }));
    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
  });
});
