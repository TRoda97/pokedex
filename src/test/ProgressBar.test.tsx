import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProgressBar from "@/components/ProgressBar";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon, resetPokedexStore } from "./helpers";

vi.mock("@/features/pokemon/hooks/usePokemon", () => ({
  usePokemonList: () => ({ data: { count: 100, results: [] } }),
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

beforeEach(() => {
  resetPokedexStore();
});

describe("ProgressBar", () => {
  it("renders caught and remaining counts", () => {
    usePokedexStore.setState({
      caught: [makePokemon()],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<ProgressBar />, { wrapper });

    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("99")).toBeInTheDocument();
  });

  it("renders correct percentage", () => {
    usePokedexStore.setState({
      caught: Array.from({ length: 50 }, (_, i) => makePokemon({ id: i + 1 })),
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<ProgressBar />, { wrapper });

    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("shows 0% when nothing is caught", () => {
    render(<ProgressBar />, { wrapper });

    expect(screen.getByText("0%")).toBeInTheDocument();
  });
});
