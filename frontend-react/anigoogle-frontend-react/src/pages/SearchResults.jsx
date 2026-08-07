import React from "react";

export const SearchResults = ({ results, isError, error, isLoading }) => {
  if (isLoading) {
    return (
      <div className="mt-8 flex justify-center items-center text-gray-400">
        <span className="animate-pulse">Loading anime...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mt-6 text-red-400 bg-red-950/40 border border-red-500/20 px-4 py-2 rounded-lg text-sm">
        Error: {error?.message || "Failed to fetch anime results"}
      </div>
    );
  }

  if (!results) return null;

  return (
    <div className="mt-8 w-[min(848px,calc(100%-40px))] h-auto overflow-y-auto space-y-3 pr-2 scrollbar-thin">
      {Array.isArray(results) ? (
        results.map((anime, index) => (
          <div
            key={anime.id || index}
            className="p-4 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:border-purple-400/30 transition flex items-center gap-4"
          >
            {anime.image && (
              <img
                src={anime.image}
                alt={anime.title}
                className="w-12 h-16 object-cover rounded-md"
              />
            )}
            <div>
              <h3 className="font-medium text-white">
                {anime.title || anime.name}
              </h3>
              {anime.underrated_score && (
                <p className="text-xs text-gray-400 line-clamp-2 mt-1">
                  Underrated Score: {anime.underrated_score}
                </p>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="p-4 rounded-xl bg-white/[0.05] border border-white/[0.08] text-gray-300">
          <pre className="text-xs overflow-x-auto">
            {JSON.stringify(results, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};