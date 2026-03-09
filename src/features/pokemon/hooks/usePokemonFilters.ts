import { useState, useMemo } from "react";
import type { ApiPokemonListResult } from "@/types/pokemon";

const PAGE_SIZE = 20;

export const usePokemonFilters = (results: ApiPokemonListResult[]) => {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    if (!search) return results;

    const isNumber = /^\d+$/.test(search);

    if (isNumber) {
      return results.filter(
        (pokemon) => pokemon.url.split("/").filter(Boolean).pop() === search,
      );
    }

    return results.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [results, search]);

  const visible = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );

  const hasMore = visibleCount < filtered.length;

  const handleSearch = (value: string) => {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  };

  const loadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  return {
    search,
    visible,
    hasMore,
    handleSearch,
    loadMore,
  };
};
