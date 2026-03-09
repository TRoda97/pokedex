import { capitalize, getTypeBackground } from "@/lib/utils";
import { describe, it, expect } from "vitest";

describe("capitalize", () => {
  it("capitalizes the first letter", () => {
    expect(capitalize("pikachu")).toBe("Pikachu");
  });

  it("handles already capitalized strings", () => {
    expect(capitalize("Pikachu")).toBe("Pikachu");
  });

  it("handles empty string", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("getTypeBackground", () => {
  it("returns a solid color for a single type", () => {
    const result = getTypeBackground([{ name: "fire" }]);

    expect(result).toBe("rgba(230, 40, 41, 1)");
  });

  it("returns a gradient for two types", () => {
    const result = getTypeBackground([{ name: "fire" }, { name: "water" }]);

    expect(result).toContain("linear-gradient(135deg");
    expect(result).toContain("rgba(230, 40, 41, 1)");
    expect(result).toContain("rgba(41, 128, 239, 1)");
  });

  it("applies opacity correctly", () => {
    const result = getTypeBackground([{ name: "fire" }], 0.5);

    expect(result).toBe("rgba(230, 40, 41, 0.5)");
  });

  it("uses fallback color for unknown type", () => {
    const result = getTypeBackground([{ name: "unknown" }]);

    expect(result).toBe("rgba(159, 161, 159, 1)");
  });
});
