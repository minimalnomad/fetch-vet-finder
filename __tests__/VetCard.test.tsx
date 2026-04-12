import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import VetCard from "@/components/vet-list/VetCard";
import { VetClinic } from "@/types/vet";

const mockVet: VetClinic = {
  id: "test-1",
  name: "Happy Paws Vet",
  address: "123 Pet Street, Sydney",
  location: { lat: -33.8688, lng: 151.2093 },
  rating: 4.5,
  totalRatings: 120,
  openNow: true,
  isEmergency: false,
  isFetchPartner: true,
};

describe("VetCard", () => {
  it("renders vet name and address", () => {
    render(<VetCard vet={mockVet} onClick={() => {}} />);
    expect(screen.getByText("Happy Paws Vet")).toBeInTheDocument();
    expect(screen.getByText("123 Pet Street, Sydney")).toBeInTheDocument();
  });

  it("shows Open badge when open", () => {
    render(<VetCard vet={mockVet} onClick={() => {}} />);
    expect(screen.getByText("Open")).toBeInTheDocument();
  });

  it("shows Fetch Partner badge", () => {
    render(<VetCard vet={mockVet} onClick={() => {}} />);
    expect(screen.getByText("Fetch Partner")).toBeInTheDocument();
  });

  it("displays rating", () => {
    render(<VetCard vet={mockVet} onClick={() => {}} />);
    expect(screen.getByText("4.5")).toBeInTheDocument();
    expect(screen.getByText("(120)")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<VetCard vet={mockVet} onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("applies selected styles when isSelected", () => {
    render(<VetCard vet={mockVet} isSelected={true} onClick={() => {}} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });
});
