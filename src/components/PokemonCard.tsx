import { useNavigate } from "react-router-dom";
import type { Pokemon } from "@/types/pokemon";
import ConfirmDialog from "./ConfirmDialog";
import { getTypeBackground } from "@/lib/utils";
import { TYPE_COLORS } from "@/lib/constants";
import pokeball from "@/assets/pokeball.png";
import { useCatchPokemon } from "@/features/pokemon/hooks/useCatchPokemon";
import { useState } from "react";

interface PokemonCardProps {
  pokemon: Pokemon;
  showCaught?: boolean;
  showCaughtAt?: boolean;
  caughtAt?: string;
}

const PokemonCard = ({
  pokemon,
  showCaught,
  showCaughtAt,
  caughtAt,
}: PokemonCardProps) => {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const {
    isCaught,
    handleCatch,
    confirmOpen,
    setConfirmOpen,
    title,
    description,
    confirmLabel,
  } = useCatchPokemon(pokemon);

  return (
    <>
      <div
        onClick={() => navigate(`/pokemon/${pokemon.id}`)}
        className="relative bg-white rounded-xl border border-gray-200 p-4 flex flex-col items-center gap-3 hover:shadow-md transition-shadow cursor-pointer"
      >
        {showCaught && isCaught && (
          <div className="absolute top-4 right-4 group z-1 cursor-default">
            <img src={pokeball} alt="Caught" className="w-6 h-6" />
            <span className="absolute right-0 top-7 hidden group-hover:block bg-gray-800 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap">
              Caught
            </span>
          </div>
        )}
        <div
          className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full flex items-center justify-center mx-auto"
          style={{ background: getTypeBackground(pokemon.types, 0.6) }}
        >
          {!imgLoaded && (
            <img
              src="/unknown-pokemon.png"
              className="w-20 h-20 sm:w-28 sm:h-28 object-contain"
            />
          )}
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className={`w-20 h-20 sm:w-28 sm:h-28 object-contain ${imgLoaded ? "" : "hidden"}`}
            onLoad={() => setImgLoaded(true)}
          />
        </div>
        <div className="text-center">
          <span className="text-xs text-gray-400">
            #{String(pokemon.id).padStart(4, "0")}
          </span>
          <h3 className="font-semibold capitalize">{pokemon.name}</h3>
          <div className="flex gap-1 justify-center mt-1">
            {pokemon.types.map((type) => (
              <span
                key={type.name}
                style={{ backgroundColor: TYPE_COLORS[type.name] }}
                className="text-xs text-white px-2 py-0.5 rounded-full capitalize"
              >
                {type.name}
              </span>
            ))}
          </div>
          {showCaughtAt && caughtAt && (
            <span className="text-xs text-gray-400 mt-1 block">
              {new Date(caughtAt).toLocaleDateString()}
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setConfirmOpen(true);
          }}
          className={`w-full py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            isCaught
              ? "bg-red-50 text-red-500 hover:bg-red-100"
              : "bg-red-500 text-white hover:bg-red-600"
          }`}
        >
          {isCaught ? "Release" : "Catch!"}
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={title}
        description={description}
        confirmLabel={confirmLabel}
        onConfirm={handleCatch}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
};

export default PokemonCard;
