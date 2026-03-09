import { describe, it, expect, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { usePokedexFilters } from "@/features/pokedex/hooks/usePokedexFilters";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon } from "./helpers";

const bulbasaur = makePokemon();
const charmander = makePokemon({
  id: 4,
  name: "charmander",
  types: [{ name: "fire" }],
  height: 6,
  weight: 85,
  caughtAt: "2024-02-01T00:00:00.000Z",
});
const squirtle = makePokemon({
  id: 7,
  name: "squirtle",
  types: [{ name: "water" }],
  height: 5,
  weight: 90,
  caughtAt: "2024-03-01T00:00:00.000Z",
});

beforeEach(() => {
  usePokedexStore.setState({
    caught: [bulbasaur, charmander, squirtle],
    filters: {
      search: "",
      types: [],
      sortField: "caughtAt",
      sortOrder: "desc",
    },
    viewMode: "grid",
  });
});

describe("usePokedexFilters", () => {
  it("returns all pokemon when no filters are active", () => {
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current).toHaveLength(3);
  });

  it("filters by name", () => {
    usePokedexStore.setState({
      filters: {
        search: "char",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
    });
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current).toHaveLength(1);
    expect(result.current[0].name).toBe("charmander");
  });

  it("filters by type", () => {
    usePokedexStore.setState({
      filters: {
        search: "",
        types: ["fire"],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
    });
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current).toHaveLength(1);
    expect(result.current[0].name).toBe("charmander");
  });

  it("filters by multiple types with OR logic", () => {
    usePokedexStore.setState({
      filters: {
        search: "",
        types: ["fire", "water"],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
    });
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current).toHaveLength(2);
  });

  it("sorts by name asc", () => {
    usePokedexStore.setState({
      filters: { search: "", types: [], sortField: "name", sortOrder: "asc" },
    });
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current.map((pokemon) => pokemon.name)).toEqual([
      "bulbasaur",
      "charmander",
      "squirtle",
    ]);
  });

  it("sorts by height desc", () => {
    usePokedexStore.setState({
      filters: {
        search: "",
        types: [],
        sortField: "height",
        sortOrder: "desc",
      },
    });
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current[0].name).toBe("bulbasaur");
  });

  it("sorts by caughtAt desc", () => {
    usePokedexStore.setState({
      filters: {
        search: "",
        types: [],
        sortField: "caughtAt",
        sortOrder: "desc",
      },
    });
    const { result } = renderHook(() => usePokedexFilters());

    expect(result.current[0].name).toBe("squirtle");
  });
});
