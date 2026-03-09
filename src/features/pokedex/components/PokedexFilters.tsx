import { useState } from "react";
import { usePokedexStore } from "@/store/pokedex.store";
import { cn } from "@/lib/utils";
import { POKEMON_TYPES, TYPE_COLORS } from "@/lib/constants";

const PokedexFilters = () => {
  const { filters, setFilters, resetFilters } = usePokedexStore();
  const [open, setOpen] = useState(false);

  const hasActiveFilters =
    filters.search !== "" ||
    filters.types.length > 0 ||
    filters.sortField !== "caughtAt" ||
    filters.sortOrder !== "desc";

  const toggleType = (type: string) => {
    const already = filters.types.includes(type);
    setFilters({
      types: already
        ? filters.types.filter((t) => t !== type)
        : [...filters.types, type],
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
            open
              ? "bg-red-500 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200",
          )}
        >
          <span>⚙</span>
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-sm text-red-500 hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {open && (
        <div className="flex flex-col gap-4 bg-gray-50 rounded-xl p-4 border border-gray-200">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Search</label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              placeholder="Search by name..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-300 bg-white"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-500">Types</label>
            <div className="flex flex-wrap gap-2">
              {POKEMON_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  style={{ backgroundColor: TYPE_COLORS[type] }}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium capitalize cursor-pointer transition-opacity text-white",
                    filters.types.includes(type)
                      ? "opacity-100 ring-2 ring-offset-1 ring-gray-400"
                      : "opacity-80",
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-xs font-medium text-gray-500">
                Sort by
              </label>
              <select
                value={filters.sortField}
                onChange={(e) =>
                  setFilters({
                    sortField: e.target.value as typeof filters.sortField,
                  })
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-300 bg-white cursor-pointer"
              >
                <option value="caughtAt">Date caught</option>
                <option value="name">Name</option>
                <option value="height">Height</option>
                <option value="weight">Weight</option>
                <option value="types">Type</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-500">Order</label>
              <div className="flex gap-1">
                <button
                  onClick={() => setFilters({ sortOrder: "asc" })}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                    filters.sortOrder === "asc"
                      ? "bg-red-500 text-white"
                      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",
                  )}
                >
                  ↑ Asc
                </button>
                <button
                  onClick={() => setFilters({ sortOrder: "desc" })}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                    filters.sortOrder === "desc"
                      ? "bg-red-500 text-white"
                      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",
                  )}
                >
                  ↓ Desc
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PokedexFilters;
