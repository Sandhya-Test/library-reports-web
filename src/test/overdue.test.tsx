import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import OverdueLoansPage from "../pages/OverdueLoansPage";
import type { OverdueLoan } from "../api/types";

afterEach(() => vi.restoreAllMocks());

function loans(count: number, start = 0): OverdueLoan[] {
  return Array.from({ length: count }, (_, i) => ({
    loan_id: start + i + 1,
    member_full_name: `Member ${start + i + 1}`,
    member_username: `member${start + i + 1}`,
    book_title: `Book ${start + i + 1}`,
    due_at: "2024-03-05T00:00:00Z",
    days_overdue: 45 - start - i,
  }));
}

function page(items: OverdueLoan[], total: number, offset: number, status = 200) {
  return new Response(JSON.stringify({ items, total, limit: 20, offset }), { status });
}

function renderPage() {
  return render(
    <MemoryRouter>
      <OverdueLoansPage />
    </MemoryRouter>,
  );
}

describe("Overdue loans page", () => {
  it("US6-AC1: requests the first page with limit=20 and offset=0", async () => {
    const spy = vi.spyOn(globalThis, "fetch").mockResolvedValue(page(loans(20), 45, 0));
    renderPage();
    await screen.findByText("Member 1");
    expect(String(spy.mock.calls[0][0])).toContain(
      "/api/reports/overdue-loans?limit=20&offset=0",
    );
  });

  it("US6-AC2: shows member name with username, title, due date and days chip", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(page(loans(2), 2, 0));
    renderPage();
    expect(await screen.findByText("Member 1")).toBeInTheDocument();
    expect(screen.getByText("member1")).toBeInTheDocument();
    expect(screen.getByText("Book 1")).toBeInTheDocument();
    expect(screen.getAllByText("5 Mar 2024").length).toBe(2);
    expect(screen.getByText(/45 days/)).toBeInTheDocument();
  });

  it("US6-AC3: shows skeleton rows while loading", () => {
    vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise(() => undefined));
    renderPage();
    expect(screen.getAllByTestId("skeleton-row").length).toBeGreaterThan(0);
  });

  it("US6-AC4: Next requests offset=20 and shows Showing 21–40 of 45", async () => {
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(page(loans(20), 45, 0))
      .mockResolvedValueOnce(page(loans(20, 20), 45, 20));
    renderPage();
    await screen.findByText("Showing 1–20 of 45");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByText("Showing 21–40 of 45");
    expect(String(spy.mock.calls[1][0])).toContain("offset=20");
  });

  it("US6-AC5: Previous goes back to offset=0", async () => {
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(page(loans(20), 45, 0))
      .mockResolvedValueOnce(page(loans(20, 20), 45, 20))
      .mockResolvedValueOnce(page(loans(20), 45, 0));
    renderPage();
    await screen.findByText("Showing 1–20 of 45");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByText("Showing 21–40 of 45");
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    await screen.findByText("Showing 1–20 of 45");
    expect(String(spy.mock.calls[2][0])).toContain("offset=0");
  });

  it("US6-AC6: Previous is disabled on the first page and Next on the last", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(page(loans(5), 5, 0));
    renderPage();
    await screen.findByText("Showing 1–5 of 5");
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("US6-AC7: shows the empty state when there are no overdue loans", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(page([], 0, 0));
    renderPage();
    expect(await screen.findByText("No overdue loans")).toBeInTheDocument();
  });

  it("US6-AC8: shows an error state with Retry that reloads", async () => {
    const spy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("{}", { status: 500 }))
      .mockResolvedValueOnce(page(loans(1), 1, 0));
    renderPage();
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await screen.findByText("Member 1");
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("US6-AC9: a network failure shows an error, not a blank page", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
    renderPage();
    await waitFor(() => expect(screen.getByRole("alert")).toBeInTheDocument());
    expect(screen.getByText(/couldn't reach the server/i)).toBeInTheDocument();
  });
});
