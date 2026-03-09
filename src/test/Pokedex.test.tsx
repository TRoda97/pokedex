import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PokedexPage from "@/features/pokedex/components/PokedexPage";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon, resetPokedexStore } from "./helpers";

vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));
vi.mock("@/features/pokedex/components/PokedexFilters", () => ({
  default: () => null,
}));
vi.mock("@/features/pokedex/components/PokedexTable", () => ({
  default: () => <div>Table</div>,
}));
vi.mock("@/components/PokemonCard", () => ({
  default: ({ pokemon }: { pokemon: { name: string } }) => (
    <div>{pokemon.name}</div>
  ),
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    <MemoryRouter>{children}</MemoryRouter>
  </QueryClientProvider>
);

beforeEach(() => {
  resetPokedexStore();
});

describe("PokedexPage", () => {
  it("shows empty state when no pokemon caught", () => {
    render(<PokedexPage />, { wrapper });

    expect(screen.getByText("Your Pokédex is empty")).toBeInTheDocument();
  });

  it("shows pokemon when caught", () => {
    usePokedexStore.setState({
      caught: [makePokemon({ id: 1, name: "bulbasaur" })],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokedexPage />, { wrapper });

    expect(screen.getByText("bulbasaur")).toBeInTheDocument();
  });

  it("shows Select All button", () => {
    usePokedexStore.setState({
      caught: [makePokemon({ id: 1, name: "bulbasaur" })],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokedexPage />, { wrapper });

    expect(screen.getByText("Select All")).toBeInTheDocument();
  });

  it("shows Remove button when pokemon is selected", () => {
    usePokedexStore.setState({
      caught: [makePokemon({ id: 1, name: "bulbasaur" })],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokedexPage />, { wrapper });

    fireEvent.click(screen.getByText("Select All"));
    expect(screen.getByText("Remove (1)")).toBeInTheDocument();
  });

  it("opens confirm dialog when Remove is clicked", () => {
    usePokedexStore.setState({
      caught: [makePokemon({ id: 1, name: "bulbasaur" })],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokedexPage />, { wrapper });

    fireEvent.click(screen.getByText("Select All"));
    fireEvent.click(screen.getByText("Remove (1)"));
    expect(screen.getByText("Remove Pokémon")).toBeInTheDocument();
  });

  it("shows empty state when filters return no results", () => {
  usePokedexStore.setState({
    caught: [makePokemon({ id: 1, name: "bulbasaur" })],
    filters: {
      search: "unknown",
      types: [],
      sortField: "caughtAt",
      sortOrder: "desc",
    },
    viewMode: "grid",
  });
  render(<PokedexPage />, { wrapper });

  expect(screen.getByText("No Pokémon match your filters.")).toBeInTheDocument();
});
});
