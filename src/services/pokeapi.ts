import type {
  ApiPokemonList,
  ApiPokemonResponse,
  Pokemon,
} from "@/types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

const transformPokemon = (data: ApiPokemonResponse): Pokemon => ({
  id: data.id,
  name: data.name,
  height: data.height,
  weight: data.weight,
  image:
    data.sprites.other["official-artwork"].front_default ??
    data.sprites.front_default ??
    "",
  types: data.types.map((it) => ({ name: it.type.name })),
  stats: data.stats.map((it) => ({ name: it.stat.name, value: it.base_stat })),
});

export const fetchPokemonList = async (): Promise<ApiPokemonList> => {
  const countResponse = await fetch(`${BASE_URL}/pokemon?limit=1`);
  if (!countResponse.ok) {
    throw new Error(`Failed to fetch pokémon count: ${countResponse.status}`);
  }

  const { count } = await countResponse.json();

  const response = await fetch(`${BASE_URL}/pokemon?limit=${count}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch pokémon list: ${response.status}`);
  }

  return response.json();
};

// Fetches pokemon details directly from the URL provided by the list endpoint.
// The list endpoint only returns name and URL for each pokemon, so a second
// request is needed to get the full details.
export const fetchPokemonByUrl = async (url: string): Promise<Pokemon> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch pokémon: ${response.status}`);
  }

  const data: ApiPokemonResponse = await response.json();
  return transformPokemon(data);
};

export const fetchPokemonById = async (id: number): Promise<Pokemon> => {
  const response = await fetch(`${BASE_URL}/pokemon/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch pokémon ${id}: ${response.status}`);
  }

  const data: ApiPokemonResponse = await response.json();
  return transformPokemon(data);
};
