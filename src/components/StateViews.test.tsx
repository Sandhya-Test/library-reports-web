import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmptyState, ErrorState, LoadingState } from "./StateViews";

describe("state views", () => {
  it("shows a loading status", () => {
    render(<LoadingState />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading report");
  });

  it("shows an empty state with the ribbon", () => {
    render(<EmptyState title="Nothing here" message="Check back later." />);
    expect(screen.getByRole("heading", { name: "Nothing here" })).toBeInTheDocument();
    expect(screen.getByTestId("empty-ribbon")).toBeInTheDocument();
  });

  it("shows an error and retries", async () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Server unreachable." onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Server unreachable.");
    await userEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
