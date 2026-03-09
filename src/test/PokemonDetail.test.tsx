import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PokemonDetail from "@/features/pokemon/components/PokemonDetail";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon, resetPokedexStore } from "./helpers";

const mockPokemon = makePokemon({
  id: 1,
  name: "bulbasaur",
  stats: [{ name: "hp", value: 45 }],
});

vi.mock("@/features/pokemon/hooks/usePokemon", () => ({
  usePokemonById: () => ({
    data: mockPokemon,
    isLoading: false,
    isError: false,
  }),
}));

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    <MemoryRouter initialEntries={["/pokemon/1"]}>
      <Routes>
        <Route path="/pokemon/:id" element={children} />
      </Routes>
    </MemoryRouter>
  </QueryClientProvider>
);

beforeEach(() => {
  resetPokedexStore();
});

describe("PokemonDetail", () => {
  it("renders pokemon name and id", () => {
    render(<PokemonDetail />, { wrapper });

    expect(screen.getByText("bulbasaur")).toBeInTheDocument();
    expect(screen.getByText("#001")).toBeInTheDocument();
  });

  it("shows Catch! button when not caught", () => {
    render(<PokemonDetail />, { wrapper });

    expect(screen.getByText("Catch!")).toBeInTheDocument();
  });

  it("shows Release button when caught", () => {
    usePokedexStore.setState({
      caught: [
        { ...mockPokemon, caughtAt: "2024-01-01T00:00:00.000Z", note: "" },
      ],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokemonDetail />, { wrapper });

    expect(screen.getByText("Release")).toBeInTheDocument();
  });

  it("catches pokemon when button 'Catch!' is clicked", () => {
    render(<PokemonDetail />, { wrapper });

    fireEvent.click(screen.getByText("Catch!"));
    fireEvent.click(screen.getByText("Catch")); // confirm in dialog
    expect(usePokedexStore.getState().caught).toHaveLength(1);
  });

  it("releases pokemon when button 'Release' is clicked", () => {
    usePokedexStore.setState({
      caught: [
        { ...mockPokemon, caughtAt: "2024-01-01T00:00:00.000Z", note: "" },
      ],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokemonDetail />, { wrapper });

    fireEvent.click(screen.getByText("Release"));
    const releaseButtons = screen.getAllByText("Release");
    fireEvent.click(releaseButtons[releaseButtons.length - 1]); // confirm in dialog
    expect(usePokedexStore.getState().caught).toHaveLength(0);
  });

  it("shows caught info section when pokemon is caught", () => {
    usePokedexStore.setState({
      caught: [
        { ...mockPokemon, caughtAt: "2024-01-01T00:00:00.000Z", note: "" },
      ],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokemonDetail />, { wrapper });

    expect(screen.getByText("Pokédex Info")).toBeInTheDocument();
  });

  it("shows note edit mode when Edit button is clicked", () => {
    usePokedexStore.setState({
      caught: [
        { ...mockPokemon, caughtAt: "2024-01-01T00:00:00.000Z", note: "" },
      ],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });
    render(<PokemonDetail />, { wrapper });

    fireEvent.click(screen.getByText("✏️ Edit"));
    expect(screen.getByPlaceholderText("Add a note...")).toBeInTheDocument();
  });
});
