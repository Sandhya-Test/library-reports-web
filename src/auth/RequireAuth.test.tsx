import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import { AuthProvider } from "./AuthContext";

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe("RequireAuth", () => {
  it("US5-AC8: a signed-out visitor opening a report URL lands on sign-in", () => {
    render(
      <MemoryRouter initialEntries={["/overdue"]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Sign in", level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Overdue loans" })).not.toBeInTheDocument();
  });

  it("US5-AC7: clicking Sign out in the shell shows the sign-in page", async () => {
    sessionStorage.setItem(
      "lr.session",
      JSON.stringify({
        token: "t",
        user: { id: 1, username: "lib", full_name: "Lena", role: "librarian" },
      }),
    );
    render(
      <MemoryRouter initialEntries={["/overdue"]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(screen.getByRole("heading", { name: "Sign in", level: 1 })).toBeInTheDocument();
    expect(sessionStorage.getItem("lr.session")).toBeNull();
  });
});
