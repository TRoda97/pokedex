import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import ScrollToTop from "@/components/ScrollToTop";

beforeEach(() => {
  Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
  window.scrollTo = vi.fn();
});

describe("ScrollToTop", () => {
  it("does not render button when scrollY is 0", () => {
    render(<ScrollToTop />);
    
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders button when scrollY is greater than 300", () => {
    render(<ScrollToTop />);
    
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 400, writable: true, configurable: true });
      fireEvent.scroll(window);
    });
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("calls scrollTo when button is clicked", () => {
    render(<ScrollToTop />);
    
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 400, writable: true, configurable: true });
      fireEvent.scroll(window);
    });
    fireEvent.click(screen.getByRole("button"));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});