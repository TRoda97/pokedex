import { useNavigate } from "react-router-dom";
import { TYPE_COLORS } from "@/lib/constants";
import { capitalize, getPokemonStat } from "@/lib/utils";
import type { CaughtPokemon } from "@/types/pokemon";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PokedexTableProps {
  pokemon: CaughtPokemon[];
  selected: number[];
  onToggleSelect: (id: number) => void;
}

const POKEMON_STATS = [
  { key: "hp", label: "HP", tooltip: "Health Points" },
  { key: "attack", label: "ATK", tooltip: "Attack" },
  { key: "defense", label: "DEF", tooltip: "Defense" },
  { key: "special-attack", label: "SP.ATK", tooltip: "Special Attack" },
  { key: "special-defense", label: "SP.DEF", tooltip: "Special Defense" },
  { key: "speed", label: "SPD", tooltip: "Speed" },
] as const;

const tableTooltip =
  "absolute top-full mt-1 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-1";

const PokedexTable = ({
  pokemon,
  selected,
  onToggleSelect,
}: PokedexTableProps) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8"></TableHead>
            <TableHead className="w-12"></TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Types</TableHead>
            {POKEMON_STATS.map(({ key, label, tooltip }) => (
              <TableHead key={key} className="text-right">
                <div className="group relative inline-block cursor-help">
                  {label}
                  <span className={tableTooltip}>{tooltip}</span>
                </div>
              </TableHead>
            ))}
            <TableHead className="text-right">Height</TableHead>
            <TableHead className="text-right">Weight</TableHead>
            <TableHead>Caught</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pokemon.map((poke) => (
            <TableRow
              key={poke.id}
              className="cursor-pointer hover:bg-gray-50"
              onClick={() => navigate(`/pokemon/${poke.id}`)}
            >
              <TableCell onClick={(e) => e.stopPropagation()}>
                <div
                  onClick={() => onToggleSelect(poke.id)}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
                    selected.includes(poke.id)
                      ? "bg-red-500 border-red-500"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {selected.includes(poke.id) && (
                    <span className="text-white text-xs">✓</span>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <img
                  src={poke.image}
                  alt={poke.name}
                  className="w-10 h-10 object-contain"
                />
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400">
                    #{String(poke.id).padStart(3, "0")}
                  </span>
                  <span className="font-medium capitalize">
                    {capitalize(poke.name)}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {poke.types.map((type) => (
                    <span
                      key={type.name}
                      style={{ backgroundColor: TYPE_COLORS[type.name] }}
                      className="text-xs text-white px-2 py-0.5 rounded-full capitalize"
                    >
                      {type.name}
                    </span>
                  ))}
                </div>
              </TableCell>
              {POKEMON_STATS.map(({ key }) => (
                <TableCell key={key} className="text-right">
                  {getPokemonStat(poke, key, "-")}
                </TableCell>
              ))}
              <TableCell className="text-right">
                {(poke.height / 10).toFixed(1)}m
              </TableCell>
              <TableCell className="text-right">
                {(poke.weight / 10).toFixed(1)}kg
              </TableCell>
              <TableCell className="text-xs text-gray-500">
                {new Date(poke.caughtAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PokedexTable;
