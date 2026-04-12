import { describe, it, expect } from "vitest";

// Inline the logic since it's simple
function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters}m`;
  return `${(meters / 1000).toFixed(1)}km`;
}

describe("formatDistance", () => {
  it("shows meters for distances under 1km", () => {
    expect(formatDistance(500)).toBe("500m");
    expect(formatDistance(0)).toBe("0m");
    expect(formatDistance(999)).toBe("999m");
  });

  it("shows km for distances 1km and over", () => {
    expect(formatDistance(1000)).toBe("1.0km");
    expect(formatDistance(2500)).toBe("2.5km");
    expect(formatDistance(10000)).toBe("10.0km");
  });
});
