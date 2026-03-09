import { useParams, useNavigate } from "react-router-dom";
import { usePokemonById } from "../hooks/usePokemon";
import { usePokedexStore } from "@/store/pokedex.store";
import { TYPE_COLORS } from "@/lib/constants";
import { getTypeBackground } from "@/lib/utils";
import { useState } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useCatchPokemon } from "../hooks/useCatchPokemon";

const statColors: Record<string, string> = {
  hp: "bg-green-500",
  attack: "bg-red-500",
  defense: "bg-blue-500",
  "special-attack": "bg-purple-500",
  "special-defense": "bg-indigo-500",
  speed: "bg-yellow-500",
};

const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: pokemon, isLoading, isError } = usePokemonById(Number(id));
  const {
    isCaught,
    handleCatch,
    confirmOpen,
    setConfirmOpen,
    title,
    description,
    confirmLabel,
  } = useCatchPokemon(pokemon);
  const { caught } = usePokedexStore();

  const caughtPokemon = caught.find((poke) => poke.id === Number(id));

  const [editingNote, setEditingNote] = useState(false);
  const [noteValue, setNoteValue] = useState(caughtPokemon?.note ?? "");

  const handleSaveNote = () => {
    if (!pokemon) return;

    const { updateNote } = usePokedexStore.getState();
    updateNote(pokemon.id, noteValue);
    setEditingNote(false);
  };

  const handleCancelNote = () => {
    setNoteValue(caughtPokemon?.note ?? "");
    setEditingNote(false);
  };

  const handleShare = async () => {
    if (!pokemon) return;

    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({
        title: pokemon.name,
        text: `Check out ${pokemon.name} on my Pokédex!`,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  const backButton = (
    <button
      onClick={() => navigate(-1)}
      className="self-start text-sm text-gray-500 hover:text-gray-900 cursor-pointer"
    >
      ← Back
    </button>
  );

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto flex flex-col gap-6 animate-pulse">
        <div className="w-48 h-48 bg-gray-200 rounded-full mx-auto" />
        <div className="w-48 h-8 bg-gray-200 rounded-full mx-auto" />
        <div className="w-full h-32 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (isError || !pokemon) {
    return (
      <div className="flex flex-col gap-4">
        {backButton}
        <div className="text-center py-12 text-red-500">Pokémon not found.</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      {backButton}

      <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center gap-4">
        <span className="text-gray-400 text-sm">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
        <div
          className="relative w-60 h-60 rounded-full flex items-center justify-center mx-auto"
          style={{ background: getTypeBackground(pokemon.types, 0.6) }}
        >
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="w-48 h-48 object-contain"
            onError={(e) => {
              e.currentTarget.src = "/unknown-pokemon.png";
            }}
          />
        </div>
        <h1 className="text-2xl font-bold capitalize">{pokemon.name}</h1>
        <div className="flex gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type.name}
              className="text-sm text-white px-3 py-1 rounded-full capitalize"
              style={{ backgroundColor: TYPE_COLORS[type.name] }}
            >
              {type.name}
            </span>
          ))}
        </div>

        <div className="flex gap-3 w-full">
          <button
            onClick={() => setConfirmOpen(true)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isCaught
                ? "bg-red-50 text-red-500 hover:bg-red-100"
                : "bg-red-500 text-white hover:bg-red-600"
            }`}
          >
            {isCaught ? "Release" : "Catch!"}
          </button>
          <button
            onClick={handleShare}
            className="flex-1 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            Share
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center bg-gray-50 rounded-lg p-3">
            <span className="text-xs text-gray-400">Height</span>
            <span className="font-semibold">
              {(pokemon.height / 10).toFixed(1)}m
            </span>
          </div>
          <div className="flex flex-col items-center bg-gray-50 rounded-lg p-3">
            <span className="text-xs text-gray-400">Weight</span>
            <span className="font-semibold">
              {(pokemon.weight / 10).toFixed(1)}kg
            </span>
          </div>
        </div>

        <h2 className="font-semibold text-gray-700">Base Stats</h2>
        {pokemon.stats.map((stat) => (
          <div key={stat.name} className="flex flex-col gap-1">
            <div className="flex justify-between text-sm">
              <span className="capitalize text-gray-500">{stat.name}</span>
              <span className="font-medium">{stat.value}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${statColors[stat.name] ?? "bg-gray-400"}`}
                style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {isCaught && caughtPokemon && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-700">Pokédex Info</h2>
            {!editingNote && (
              <button
                onClick={() => setEditingNote(true)}
                className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                ✏️ Edit
              </button>
            )}
          </div>
          <span className="text-sm text-gray-500">
            Caught on {new Date(caughtPokemon.caughtAt).toLocaleDateString()}
          </span>
          {editingNote ? (
            <div className="flex flex-col gap-2">
              <textarea
                value={noteValue}
                onChange={(e) => setNoteValue(e.target.value)}
                placeholder="Add a note..."
                className="w-full border border-gray-200 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-red-300"
                rows={3}
                autoFocus
              />
              <div className="flex gap-2 justify-end">
                <button
                  onClick={handleCancelNote}
                  className="px-3 py-1.5 rounded-lg text-sm text-gray-500 bg-gray-100 hover:bg-gray-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNote}
                  className="px-3 py-1.5 rounded-lg text-sm bg-red-500 text-white hover:bg-red-600 cursor-pointer"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              {caughtPokemon.note || "No note yet."}
            </p>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title={title}
        description={description}
        confirmLabel={confirmLabel}
        onConfirm={handleCatch}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default PokemonDetail;
