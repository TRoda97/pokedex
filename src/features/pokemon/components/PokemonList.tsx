import { usePokemonList, usePokemonDetail } from "../hooks/usePokemon";
import { usePokemonFilters } from "../hooks/usePokemonFilters";
import PokemonCard from "@/components/PokemonCard";
import PokemonCardSkeleton from "./PokemonCardSkeleton";
import type { ApiPokemonListResult } from "@/types/pokemon";

const PokemonCardWrapper = ({ result }: { result: ApiPokemonListResult }) => {
  const { data, isLoading } = usePokemonDetail(result.url);

  if (isLoading) return <PokemonCardSkeleton />;
  if (!data) return null;

  return <PokemonCard pokemon={data} showCaught />;
};

const PokemonList = () => {
  const { data, isLoading, isError } = usePokemonList();
  const { search, visible, hasMore, handleSearch, loadMore } =
    usePokemonFilters(data?.results ?? []);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="w-full h-10 bg-gray-200 animate-pulse rounded-lg" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i}>
              <PokemonCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12 text-red-500">
        Failed to load Pokémon. Please try again.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-md mx-auto w-full">
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search Pokémon... (name or id)"
          className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
        />
      </div>

      {search && (
        <span className="text-sm text-gray-400">
          {visible.length === 0
            ? "No Pokémon found"
            : `Showing results for "${search}"`}
        </span>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {visible.map((result) => (
          <PokemonCardWrapper key={result.name} result={result} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={loadMore}
            className="px-6 py-2 rounded-lg bg-white border border-gray-200 text-sm font-medium hover:bg-gray-50 cursor-pointer"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default PokemonList;
