import { capitalize } from "@/lib/utils";
import { usePokedexStore } from "@/store/pokedex.store";
import type { Pokemon } from "@/types/pokemon";
import { useState } from "react";
import { toast } from "sonner";

export const useCatchPokemon = (pokemon: Pokemon | undefined) => {
  const { caught, catchPokemon, releasePokemon } = usePokedexStore();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isCaught = caught.some((poke) => poke.id === pokemon?.id);

  const handleCatch = () => {
    if (!pokemon) return;

    if (isCaught) {
      releasePokemon(pokemon.id);
      toast.success(`${capitalize(pokemon.name)} released!`);
    } else {
      catchPokemon({
        ...pokemon,
        caughtAt: new Date().toISOString(),
        note: "",
      });
      toast.success(`${capitalize(pokemon.name)} caught!`);
    }
    setConfirmOpen(false);
  };

  const title = isCaught ? "Release Pokémon" : "Catch Pokémon";
  const description = isCaught
    ? `Are you sure you want to release ${capitalize(pokemon?.name ?? "")} from your Pokédex?`
    : `Are you sure you want to catch ${capitalize(pokemon?.name ?? "")}?`;
  const confirmLabel = isCaught ? "Release" : "Catch";

  return {
    isCaught,
    handleCatch,
    confirmOpen,
    setConfirmOpen,
    title,
    description,
    confirmLabel,
  };
};