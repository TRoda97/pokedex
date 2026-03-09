import { useQuery } from "@tanstack/react-query";
import {
  fetchPokemonList,
  fetchPokemonByUrl,
  fetchPokemonById,
} from "@/services/pokeapi";

const STALE_TIME = 1000 * 60 * 60 * 24;

export const usePokemonList = () => {
  return useQuery({
    queryKey: ["pokemon", "list"],
    queryFn: () => fetchPokemonList(),
    staleTime: STALE_TIME,
  });
};

export const usePokemonDetail = (url: string) => {
  return useQuery({
    queryKey: ["pokemon", "detail", url],
    queryFn: () => fetchPokemonByUrl(url),
    staleTime: STALE_TIME,
    enabled: !!url,
  });
};

export const usePokemonById = (id: number) => {
  return useQuery({
    queryKey: ["pokemon", "detail", id],
    queryFn: () => fetchPokemonById(id),
    staleTime: STALE_TIME,
    enabled: !!id,
  });
};
