import { useNavigate } from "react-router-dom";
import { usePokedexStore } from "@/store/pokedex.store";
import PokemonCard from "@/components/PokemonCard";
import { useState } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";
import { usePokedexFilters } from "../hooks/usePokedexFilters";
import PokedexFilters from "./PokedexFilters";
import PokedexTable from "./PokedexTable";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const PokedexPage = () => {
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);

  const { caught, releasePokemonBulk, viewMode, setViewMode } =
    usePokedexStore();
  const filtered = usePokedexFilters();

  const isSelecting = selected.length > 0;
  const allSelected = selected.length === caught.length;
  const button =
    "px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer";

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((it) => it !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(caught.map((pokemon) => pokemon.id));
    }
  };

  const handleRemoveSelected = () => {
    const count = selected?.length;

    releasePokemonBulk(selected);
    setSelected([]);
    setConfirmOpen(false);
    toast.success(`${count} Pokémon released!`);
  };

  const exportCSV = () => {
    const headers = [
      "ID",
      "Name",
      "Types",
      "Height (m)",
      "Weight (kg)",
      "Caught At",
      "Note",
      "HP",
      "Attack",
      "Defense",
      "Special Attack",
      "Special Defense",
      "Speed",
    ];

    const getStat = (pokemon: (typeof caught)[0], statName: string) =>
      pokemon.stats.find((stat) => stat.name === statName)?.value ?? "";

    const rows = filtered.map((pokemon) => [
      pokemon.id,
      pokemon.name,
      pokemon.types.map((type) => type.name).join(" / "),
      (pokemon.height / 10).toFixed(1),
      (pokemon.weight / 10).toFixed(1),
      new Date(pokemon.caughtAt).toLocaleDateString(),
      `"${pokemon.note.replace(/"/g, '""')}"`,
      getStat(pokemon, "hp"),
      getStat(pokemon, "attack"),
      getStat(pokemon, "defense"),
      getStat(pokemon, "special-attack"),
      getStat(pokemon, "special-defense"),
      getStat(pokemon, "speed"),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pokedex.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (caught.length === 0) {
    return (
      <div className="text-center py-24 flex flex-col items-center gap-4">
        <span className="text-6xl">⚪</span>
        <h2 className="text-xl font-semibold text-gray-700">
          Your Pokédex is empty
        </h2>
        <p className="text-gray-400 text-sm">Go catch some Pokémon first!</p>
        <button
          onClick={() => navigate("/")}
          className="mt-2 px-6 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors cursor-pointer"
        >
          Find Pokémon
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">
          My Pokédex
          <span className="ml-2 text-sm font-normal text-gray-400">
            {caught.length} caught
          </span>
        </h1>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-2 text-sm transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              ⊞ Grid
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-2 text-sm transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              ☰ Table
            </button>
          </div>

          <button
            onClick={toggleSelectAll}
            className={cn(
              button,
              "bg-gray-200 text-gray-600 hover:bg-gray-200",
            )}
          >
            {allSelected ? "Deselect All" : "Select All"}
          </button>
          {isSelecting && (
            <button
              onClick={() => setConfirmOpen(true)}
              className={cn(button, "bg-red-500 text-white hover:bg-red-600")}
            >
              Remove ({selected.length})
            </button>
          )}

          <button
            onClick={exportCSV}
            className={cn(
              button,
              "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",
            )}
          >
            Export CSV
          </button>
        </div>
      </div>

      <PokedexFilters />

      {filtered.length === 0 ? (
        <div className="text-center py-12 flex flex-col items-center gap-2">
          <span className="text-4xl">🔍</span>
          <p className="text-gray-500 text-sm">
            No Pokémon match your filters.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((pokemon) => (
            <div key={pokemon.id} className="relative">
              <div
                className="absolute top-2 left-2 z-3"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSelect(pokemon.id);
                }}
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
                    selected.includes(pokemon.id)
                      ? "bg-red-500 border-red-500"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {selected.includes(pokemon.id) && (
                    <span className="text-white text-xs">✓</span>
                  )}
                </div>
              </div>
              <div
                className={`rounded-xl transition-all ${
                  selected.includes(pokemon.id) ? "ring-2 ring-red-400" : ""
                }`}
              >
                <PokemonCard
                  key={pokemon.id}
                  pokemon={pokemon}
                  showCaught={false}
                  showCaughtAt
                  caughtAt={pokemon.caughtAt}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <PokedexTable
          pokemon={filtered}
          selected={selected}
          onToggleSelect={toggleSelect}
        />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Remove Pokémon"
        description={`Are you sure you want to remove ${selected.length} Pokémon from your Pokédex?`}
        confirmLabel="Remove"
        onConfirm={handleRemoveSelected}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default PokedexPage;
