import type { CaughtPokemon, PokemonType } from "@/types/pokemon";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { TYPE_COLORS } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1);

const withOpacity = (hex: string, opacity: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

export const getTypeBackground = (
  types: PokemonType[],
  opacity: number = 1,
): string => {
  const color1 = withOpacity(TYPE_COLORS[types[0].name] ?? "#9FA19F", opacity);

  if (types.length === 1) {
    return color1;
  }

  const color2 = withOpacity(TYPE_COLORS[types[1].name] ?? "#9FA19F", opacity);
  return `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
};

export const getPokemonStat = (
  pokemon: CaughtPokemon,
  statName: string,
  fallback: string = "",
): number | string =>
  pokemon.stats.find((stat) => stat.name === statName)?.value ?? fallback;
