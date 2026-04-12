import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Badge from "@/components/ui/Badge";

describe("Badge", () => {
  it("renders children text", () => {
    render(<Badge>Open</Badge>);
    expect(screen.getByText("Open")).toBeInTheDocument();
  });

  it("applies success variant styles", () => {
    render(<Badge variant="success">Open</Badge>);
    const badge = screen.getByText("Open");
    expect(badge.className).toContain("bg-emerald-50");
  });

  it("applies danger variant styles", () => {
    render(<Badge variant="danger">Emergency</Badge>);
    const badge = screen.getByText("Emergency");
    expect(badge.className).toContain("bg-red-50");
  });

  it("defaults to neutral variant", () => {
    render(<Badge>Default</Badge>);
    const badge = screen.getByText("Default");
    expect(badge.className).toContain("bg-gray-50");
  });
});
