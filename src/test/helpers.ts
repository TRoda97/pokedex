import { usePokedexStore } from "@/store/pokedex.store";
import type { CaughtPokemon } from "@/types/pokemon";

export const makePokemon = (
  overrides: Partial<CaughtPokemon> = {},
): CaughtPokemon => ({
  id: 1,
  name: "bulbasaur",
  image: "bulbasaur.png",
  types: [{ name: "grass" }],
  stats: [],
  height: 7,
  weight: 69,
  caughtAt: "2024-01-01T00:00:00.000Z",
  note: "",
  ...overrides,
});

export const resetPokedexStore = () => {
  usePokedexStore.setState({
    caught: [],
    filters: {
      search: "",
      types: [],
      sortField: "caughtAt",
      sortOrder: "desc",
    },
    viewMode: "grid",
  });
};
