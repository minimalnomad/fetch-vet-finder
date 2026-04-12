import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import EmptyState from "@/components/ui/EmptyState";

describe("EmptyState", () => {
  it("renders title", () => {
    render(<EmptyState title="No vets found" />);
    expect(screen.getByText("No vets found")).toBeInTheDocument();
  });

  it("renders description when provided", () => {
    render(
      <EmptyState
        title="No vets found"
        description="Try a different location"
      />,
    );
    expect(screen.getByText("Try a different location")).toBeInTheDocument();
  });

  it("renders action when provided", () => {
    render(<EmptyState title="Error" action={<button>Retry</button>} />);
    expect(screen.getByText("Retry")).toBeInTheDocument();
  });

  it("shows paw emoji", () => {
    render(<EmptyState title="Test" />);
    expect(screen.getByText("🐾")).toBeInTheDocument();
  });
});
