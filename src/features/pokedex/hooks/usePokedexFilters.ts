import { useMemo } from "react";
import { usePokedexStore } from "@/store/pokedex.store";
import type { CaughtPokemon } from "@/types/pokemon";

export const usePokedexFilters = () => {
  const { caught, filters } = usePokedexStore();

  const filtered = useMemo(() => {
    let result: CaughtPokemon[] = [...caught];

    if (filters.search) {
      result = result.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }

    if (filters.types.length > 0) {
      result = result.filter((pokemon) =>
        filters.types.some((type) =>
          pokemon.types.some((it) => it.name === type),
        ),
      );
    }

    result.sort((a, b) => {
      const order = filters.sortOrder === "asc" ? 1 : -1;

      switch (filters.sortField) {
        case "name":
          return a.name.localeCompare(b.name) * order;
        case "height":
          return (a.height - b.height) * order;
        case "weight":
          return (a.weight - b.weight) * order;
        case "caughtAt":
          return (
            (new Date(a.caughtAt).getTime() - new Date(b.caughtAt).getTime()) *
            order
          );
        case "types":
          return a.types[0].name.localeCompare(b.types[0].name) * order;
        default:
          return 0;
      }
    });

    return result;
  }, [caught, filters]);

  return filtered;
};
