const PokemonCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col items-center gap-3">
      {/* imagem */}
      <div className="w-24 h-24 bg-gray-200 animate-pulse rounded-full mx-auto" />

      {/* id */}
      <div className="w-8 h-3 bg-gray-200 animate-pulse rounded-full" />

      {/* name */}
      <div className="w-20 h-4 bg-gray-200 animate-pulse rounded-full" />

      {/* types */}
      <div className="flex gap-1">
        <div className="w-12 h-4 bg-gray-200 animate-pulse rounded-full" />
        <div className="w-12 h-4 bg-gray-200 animate-pulse rounded-full" />
      </div>

      {/* button */}
      <div className="w-full h-8 bg-gray-200 animate-pulse rounded-lg mt-auto" />
    </div>
  );
};

export default PokemonCardSkeleton;
