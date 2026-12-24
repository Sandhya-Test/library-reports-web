import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import DaysOverdueChip, { severityFor } from "./DaysOverdueChip";

describe("DaysOverdueChip", () => {
  it("maps days to severity", () => {
    expect(severityFor(1)).toBe("low");
    expect(severityFor(8)).toBe("medium");
    expect(severityFor(30)).toBe("high");
  });

  it("shows singular and plural labels", () => {
    const { rerender } = render(<DaysOverdueChip days={1} />);
    expect(screen.getByText(/1 day$/)).toBeInTheDocument();
    rerender(<DaysOverdueChip days={12} />);
    expect(screen.getByText(/12 days/)).toHaveAttribute("data-severity", "medium");
  });
});
