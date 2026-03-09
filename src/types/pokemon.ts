// ***************************************************
// PokéAPI types (only used fields)
// ***************************************************
export interface ApiPokemonListResult {
  name: string;
  url: string;
}

export interface ApiPokemonList {
  count: number;
  next: string | null;
  previous: string | null;
  results: ApiPokemonListResult[];
}

export interface ApiPokemonResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  types: {
    type: { name: string };
  }[];
  sprites: {
    front_default: string | null;
    other: {
      "official-artwork": {
        front_default: string | null;
      };
    };
  };
  color?: {
    name: string;
  };
}

// ***************************************************
// App types (transformed data)
// ***************************************************
export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonType {
  name: string;
}

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  height: number;
  weight: number;
  types: PokemonType[];
  stats: PokemonStat[];
}

export interface CaughtPokemon extends Pokemon {
  caughtAt: string;
  note: string;
}

export type SortField = "name" | "height" | "weight" | "caughtAt" | "types";
export type SortOrder = "asc" | "desc";
export type ViewMode = "grid" | "table";

export interface PokedexFilters {
  search: string;
  types: string[];
  sortField: SortField;
  sortOrder: SortOrder;
}
