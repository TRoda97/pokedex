import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCatchPokemon } from "@/features/pokemon/hooks/useCatchPokemon";
import { usePokedexStore } from "@/store/pokedex.store";
import { makePokemon, resetPokedexStore } from "./helpers";

const pokemon = makePokemon();

beforeEach(() => {
  resetPokedexStore();
});

describe("useCatchPokemon", () => {
  it("returns isCaught false when pokemon is not caught", () => {
    const { result } = renderHook(() => useCatchPokemon(pokemon));

    expect(result.current.isCaught).toBe(false);
  });

  it("returns isCaught true when pokemon is caught", () => {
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
    const { result } = renderHook(() => useCatchPokemon(pokemon));

    expect(result.current.isCaught).toBe(true);
  });

  it("catches pokemon when handleCatch is called", () => {
    const { result } = renderHook(() => useCatchPokemon(pokemon));

    act(() => result.current.handleCatch());
    expect(usePokedexStore.getState().caught).toHaveLength(1);
  });

  it("releases pokemon when handleCatch is called and pokemon is caught", () => {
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
    const { result } = renderHook(() => useCatchPokemon(pokemon));

    act(() => result.current.handleCatch());
    expect(usePokedexStore.getState().caught).toHaveLength(0);
  });

  it("returns undefined when pokemon is undefined", () => {
    const { result } = renderHook(() => useCatchPokemon(undefined));

    expect(result.current.isCaught).toBe(false);
  });
});
