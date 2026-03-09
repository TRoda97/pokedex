import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ConfirmDialog from "@/components/ConfirmDialog";

const renderDialog = (onConfirm = vi.fn(), onCancel = vi.fn()) =>
  render(
    <ConfirmDialog
      open={true}
      title="Catch Pokémon"
      description="Are you sure?"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
  );

describe("ConfirmDialog", () => {
  it("renders title and description", () => {
    renderDialog();
    expect(screen.getByText("Catch Pokémon")).toBeInTheDocument();
    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
  });

  it("calls onConfirm when confirm button is clicked", () => {
    const onConfirm = vi.fn();

    renderDialog(onConfirm);
    fireEvent.click(screen.getByText("Confirm"));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("calls onCancel when cancel button is clicked", () => {
    const onCancel = vi.fn();

    renderDialog(vi.fn(), onCancel);
    fireEvent.click(screen.getByText("Cancel"));
    expect(onCancel).toHaveBeenCalledOnce();
  });
});
