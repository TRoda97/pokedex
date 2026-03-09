import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PokemonCard from "@/components/PokemonCard";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon, resetPokedexStore } from "./helpers";

const pokemon = makePokemon();

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    <MemoryRouter>{children}</MemoryRouter>
  </QueryClientProvider>
);

beforeEach(() => {
  resetPokedexStore();
});

describe("PokemonCard", () => {
  it("renders pokemon name and id", () => {
    render(<PokemonCard pokemon={pokemon} />, { wrapper });

    expect(screen.getByText("bulbasaur")).toBeInTheDocument();
    expect(screen.getByText("#0001")).toBeInTheDocument();
  });

  it("shows Catch! button when not caught", () => {
    render(<PokemonCard pokemon={pokemon} />, { wrapper });

    expect(screen.getByText("Catch!")).toBeInTheDocument();
  });

  it("shows Release button when caught", () => {
    usePokedexStore.setState({
      caught: [{ ...pokemon, caughtAt: "2024-01-01T00:00:00.000Z", note: "" }],
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
      viewMode: "grid",
    });

    render(<PokemonCard pokemon={pokemon} />, { wrapper });

    expect(screen.getByText("Release")).toBeInTheDocument();
  });

  it("opens confirm dialog when button is clicked", () => {
    render(<PokemonCard pokemon={pokemon} />, { wrapper });

    fireEvent.click(screen.getByText("Catch!"));
    expect(screen.getByText("Catch Pokémon")).toBeInTheDocument();
  });
});
