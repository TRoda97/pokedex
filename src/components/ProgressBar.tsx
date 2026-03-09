import { usePokedexStore } from "@/store/pokedex.store";
import { usePokemonList } from "@/features/pokemon/hooks/usePokemon";
import pokeball from "@/assets/pokeball.png";

const ProgressBar = () => {
  const { caught } = usePokedexStore();
  const { data } = usePokemonList();
  
  const total = data?.count ?? 0;
  const remaining = total - caught?.length;
  const percentage = total > 0 ? Math.round((caught?.length / total) * 100) : 0;

  if (total === 0) return null;

  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-sm mx-auto px-4 py-2 flex items-center gap-3">
        <img src={pokeball} alt="progress" className="w-4 h-4 shrink-0" />
        <div className="flex items-center gap-2 text-xs text-gray-500 shrink-0">
          <span>
            <strong className="text-gray-700">{caught?.length}</strong> caught
          </span>
          <span>·</span>
          <span>
            <strong className="text-gray-700">{remaining}</strong> remaining
          </span>
        </div>
        <div className="flex-1 bg-gray-300 rounded-full h-2">
          <div
            className="bg-red-500 h-2 rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-xs text-gray-500 shrink-0">{percentage}%</span>
      </div>
    </div>
  );
};

export default ProgressBar;
