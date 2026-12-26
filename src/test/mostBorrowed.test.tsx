import { useEffect, useState, type ReactNode } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MostBorrowedPage from "../pages/MostBorrowedPage";
import { AuthProvider } from "../auth/AuthContext";
import RequireAuth from "../auth/RequireAuth";
import type { MostBorrowedItem } from "../api/types";

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.restoreAllMocks());

function items(counts: number[]): MostBorrowedItem[] {
  return counts.map((c, i) => ({
    rank: i + 1,
    book_id: i + 1,
    title: `Title ${i + 1}`,
    author: `Author ${i + 1}`,
    borrow_count: c,
  }));
}

function ok(body: MostBorrowedItem[]) {
  return new Response(JSON.stringify(body), { status: 200 });
}

function renderPage() {
  return render(
    <MemoryRouter>
      <MostBorrowedPage />
    </MemoryRouter>,
  );
}

describe("Most borrowed page", () => {
  it("US7-AC1: requests limit=10 by default", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(ok(items([9, 5])));
    renderPage();
    await screen.findByText("Title 1");
    expect(String(spy.mock.calls[0][0])).toContain("/api/reports/most-borrowed?limit=10");
    expect(screen.getByRole("button", { name: "10" })).toHaveAttribute("aria-pressed", "true");
  });

  it("US7-AC2: shows rank, title, author and borrow count", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(ok(items([12, 6])));
    renderPage();
    expect(await screen.findByText("Title 1")).toBeInTheDocument();
    expect(screen.getByText("Author 1")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("Title 2")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("US7-AC3: bar widths are proportional to the highest count", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(ok(items([20, 10, 5])));
    renderPage();
    await screen.findByText("Title 1");
    const widths = screen.getAllByTestId("count-bar").map((b) => (b as HTMLElement).style.width);
    expect(widths).toEqual(["100%", "50%", "25%"]);
  });

  it("US7-AC4: choosing 5 or 20 requests that limit", async () => {
    // A Response body can only be read once, so build a fresh one per call.
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(() => Promise.resolve(ok(items([3, 2]))));
    const lastUrl = () => String(spy.mock.calls[spy.mock.calls.length - 1]?.[0]);
    renderPage();
    await screen.findByText("Title 1");
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    await waitFor(() => expect(lastUrl()).toContain("most-borrowed?limit=5"));
    await screen.findByText("Title 1");
    fireEvent.click(screen.getByRole("button", { name: "20" }));
    await waitFor(() => expect(lastUrl()).toContain("most-borrowed?limit=20"));
    await screen.findByText("Title 1");
    expect(screen.getByRole("button", { name: "20" })).toHaveAttribute("aria-pressed", "true");
  });

  it("US7-AC5: shows skeleton rows while loading", () => {
    vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise(() => undefined));
    renderPage();
    expect(screen.getAllByTestId("skeleton-row").length).toBeGreaterThan(0);
  });

  it("US7-AC6: shows the empty state when there is no borrowing data", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(ok([]));
    renderPage();
    expect(await screen.findByText("No borrowing data yet")).toBeInTheDocument();
  });

  it("US7-AC7: shows an error with Try again that reloads", async () => {
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("{}", { status: 500 }))
      .mockResolvedValueOnce(ok(items([4])));
    renderPage();
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await screen.findByText("Title 1");
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("US7-AC8: a 401 signs the user out and shows the session-expired view", async () => {
    sessionStorage.setItem(
      "lr.session",
      JSON.stringify({
        token: "t",
        user: { id: 1, username: "lib", full_name: "Lena", role: "librarian" },
      }),
    );
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 401 }));

    // Mount the page after the provider has configured the API hooks.
    function AfterMount({ children }: { children: ReactNode }) {
      const [ready, setReady] = useState(false);
      useEffect(() => setReady(true), []);
      return ready ? <>{children}</> : null;
    }

    render(
      <MemoryRouter>
        <AuthProvider>
          <RequireAuth>
            <AfterMount>
              <MostBorrowedPage />
            </AfterMount>
          </RequireAuth>
        </AuthProvider>
      </MemoryRouter>,
    );
    expect(await screen.findByText("Your session has expired")).toBeInTheDocument();
    expect(sessionStorage.getItem("lr.session")).toBeNull();
  });
});
