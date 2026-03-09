import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { usePokemonFilters } from "@/features/pokemon/hooks/usePokemonFilters";
import type { ApiPokemonListResult } from "@/types/pokemon";

const makeResults = (count: number): ApiPokemonListResult[] =>
  Array.from({ length: count }, (_, i) => ({
    name: `pokemon-${i + 1}`,
    url: `https://pokeapi.co/api/v2/pokemon/${i + 1}/`,
  }));

const results = makeResults(50);

describe("usePokemonFilters", () => {
  it("returns first 20 results by default", () => {
    const { result } = renderHook(() => usePokemonFilters(results));

    expect(result.current.visible).toHaveLength(20);
    expect(result.current.hasMore).toBe(true);
  });

  it("loads more results when loadMore is called", () => {
    const { result } = renderHook(() => usePokemonFilters(results));

    act(() => result.current.loadMore());
    expect(result.current.visible).toHaveLength(40);
  });

  it("hasMore is false when all results are visible", () => {
    const { result } = renderHook(() => usePokemonFilters(makeResults(10)));

    expect(result.current.hasMore).toBe(false);
  });

  it("filters by name", () => {
    const { result } = renderHook(() => usePokemonFilters(results));

    act(() => result.current.handleSearch("pokemon-1"));
    expect(
      result.current.visible.every((p) => p.name.includes("pokemon-1")),
    ).toBe(true);
  });

  it("filters by exact id", () => {
    const { result } = renderHook(() => usePokemonFilters(results));

    act(() => result.current.handleSearch("5"));
    expect(result.current.visible).toHaveLength(1);
    expect(result.current.visible[0].name).toBe("pokemon-5");
  });

  it("resets visible count when searching", () => {
    const { result } = renderHook(() => usePokemonFilters(results));

    act(() => result.current.loadMore());
    act(() => result.current.handleSearch("pokemon-1"));
    expect(result.current.visible.length).toBeLessThanOrEqual(20);
  });

  it("returns empty when no match", () => {
    const { result } = renderHook(() => usePokemonFilters(results));

    act(() => result.current.handleSearch("missing-pokemon"));
    expect(result.current.visible).toHaveLength(0);
    expect(result.current.hasMore).toBe(false);
  });
});
