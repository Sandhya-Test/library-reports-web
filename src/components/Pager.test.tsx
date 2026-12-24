import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Pager from "./Pager";

describe("Pager", () => {
  it("shows range and disables Previous on the first page", () => {
    render(<Pager offset={0} limit={20} total={45} onPrevious={vi.fn()} onNext={vi.fn()} />);
    expect(screen.getByText("Showing 1–20 of 45")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeEnabled();
  });

  it("disables Next on the last page and clamps the range", () => {
    const onPrevious = vi.fn();
    render(<Pager offset={40} limit={20} total={45} onPrevious={onPrevious} onNext={vi.fn()} />);
    expect(screen.getByText("Showing 41–45 of 45")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(onPrevious).toHaveBeenCalled();
  });
});
