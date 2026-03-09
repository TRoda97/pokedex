import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CaughtPokemon, PokedexFilters, ViewMode } from "@/types/pokemon";

interface PokedexState {
  caught: CaughtPokemon[];
  filters: PokedexFilters;
  viewMode: ViewMode;
  catchPokemon: (pokemon: CaughtPokemon) => void;
  releasePokemon: (id: number) => void;
  releasePokemonBulk: (ids: number[]) => void;
  updateNote: (id: number, note: string) => void;
  setFilters: (filters: Partial<PokedexFilters>) => void;
  resetFilters: () => void;
  setViewMode: (mode: ViewMode) => void;
}

const DEFAULT_FILTERS: PokedexFilters = {
  search: "",
  types: [],
  sortField: "caughtAt",
  sortOrder: "desc",
};

export const usePokedexStore = create<PokedexState>()(
  persist(
    (set) => ({
      caught: [],
      filters: DEFAULT_FILTERS,
      viewMode: "grid",
      catchPokemon: (pokemon) =>
        set((state) => ({
          caught: [...state.caught, pokemon],
        })),
      releasePokemon: (id) =>
        set((state) => ({
          caught: state.caught.filter((pokemon) => pokemon.id !== id),
        })),
      releasePokemonBulk: (ids) =>
        set((state) => ({
          caught: state.caught.filter((pokemon) => !ids.includes(pokemon.id)),
        })),
      updateNote: (id, note) =>
        set((state) => ({
          caught: state.caught.map((pokemon) =>
            pokemon.id === id ? { ...pokemon, note } : pokemon,
          ),
        })),
      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),
      setViewMode: (mode) => set({ viewMode: mode }),
    }),
    {
      name: "pokedex-storage"
    },
  ),
);
