import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AppShell from "../components/AppShell";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { buildUrl } from "../api/client";

const root = resolve(__dirname, "../..");
const read = (p: string) => readFileSync(resolve(root, p), "utf8");

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("US-4 acceptance criteria", () => {
  it("US4-AC1: dev server uses port 5174 with strictPort true", () => {
    const config = read("vite.config.ts");
    expect(config).toMatch(/port:\s*5174/);
    expect(config).toMatch(/strictPort:\s*true/);
  });

  it("US4-AC2: a Testing Library render test runs under npm test", () => {
    expect(JSON.parse(read("package.json")).scripts.test).toContain("vitest");
    render(<LoadingState />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("US4-AC3: buildUrl starts with the configured VITE_API_BASE_URL", () => {
    vi.stubEnv("VITE_API_BASE_URL", "http://api.test");
    expect(buildUrl("/api/reports/overdue-loans").startsWith("http://api.test")).toBe(true);
    expect(buildUrl("api/x")).toBe("http://api.test/api/x");
  });

  it("US4-AC3: buildUrl falls back to the documented default", () => {
    vi.stubEnv("VITE_API_BASE_URL", "");
    expect(buildUrl("/x")).toBe("http://localhost:8000/x");
  });

  it("US4-AC4: shell shows Overdue loans and Most borrowed links", () => {
    render(
      <MemoryRouter initialEntries={["/overdue"]}>
        <AppShell>
          <p>content</p>
        </AppShell>
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: /overdue loans/i })).toHaveAttribute("href", "/overdue");
    expect(screen.getByRole("link", { name: /most borrowed/i })).toHaveAttribute(
      "href",
      "/most-borrowed",
    );
  });

  it("US4-AC5: loading state shows placeholders instead of blank content", () => {
    render(<LoadingState />);
    const status = screen.getByRole("status");
    expect(status.children.length).toBeGreaterThan(1);
    expect(status).toHaveTextContent(/loading/i);
  });

  it("US4-AC6: empty state shows icon, title and explanation", () => {
    render(<EmptyState title="No overdue loans" message="Everything is back on the shelf." />);
    expect(screen.getByTestId("empty-ribbon")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "No overdue loans" })).toBeInTheDocument();
    expect(screen.getByText("Everything is back on the shelf.")).toBeInTheDocument();
  });

  it("US4-AC7: error state calls the retry callback once on click", async () => {
    const onRetry = vi.fn();
    render(<ErrorState message="Server unreachable." onRetry={onRetry} />);
    await userEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("US4-AC8: brand colour is not a framework default", () => {
    const tokens = read("src/theme/tokens.css");
    const brand = /--color-brand:\s*(#[0-9a-fA-F]{6})/.exec(tokens);
    expect(brand).not.toBeNull();
    const banned = ["#4f46e5", "#6366f1", "#0d6efd", "#1976d2"];
    expect(banned).not.toContain(brand![1].toLowerCase());
  });

  it("US4-AC9: README has setup, run and test commands", () => {
    const readme = read("README.md");
    expect(readme).toMatch(/## Setup/);
    expect(readme).toMatch(/npm install/);
    expect(readme).toMatch(/## Run/);
    expect(readme).toMatch(/npm run dev/);
    expect(readme).toMatch(/## Test/);
    expect(readme).toMatch(/npm test/);
  });
});
