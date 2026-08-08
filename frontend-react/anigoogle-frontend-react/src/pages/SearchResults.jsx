import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchAnimeImage, saveAnimeResults } from "../services/animeService";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export const SearchResults = ({ results, isError, error, isLoading }) => {
  const [enrichedData, setEnrichedData] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const processedRef = useRef(null);

  useEffect(() => {
    const handleEnrichAndSave = async () => {
      const animeList = Array.isArray(results) ? results : [results];

      try {
        const enrichedList = await Promise.all(
          animeList.map(async (anime) => {
            const animeName = anime.name || anime.title;
            try {
              const imgRes = await fetchAnimeImage(animeName);
              const imgUrl = imgRes?.data?.image_url || imgRes?.image_url || null;
              return { ...anime, image_url: imgUrl };
            } catch (err) {
              console.warn(`Could not fetch image for ${animeName}:`, err);
              return { ...anime, image_url: null };
            }
          })
        );

        setEnrichedData(enrichedList);
        await saveAnimeResults(enrichedList);
      } catch (err) {
        console.error("Error during image fetch or saving anime:", err);
      } finally {
        setIsProcessing(false);
      }
    };

    if (
      results &&
      Array.isArray(results) &&
      results.length > 0 &&
      processedRef.current !== results
    ) {
      processedRef.current = results;
      setIsProcessing(true);
      handleEnrichAndSave();
    }
  }, [results]);

  if (isLoading || isProcessing) {
    return (
      <div className="mt-12 flex flex-col items-center justify-center gap-3 text-gray-400">
        <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
        <span className="text-sm animate-pulse">
          {isLoading ? "Fetching AI recommendations..." : "Retrieving images & saving..."}
        </span>
      </div>
    );
  }

  if (isError) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 text-red-400 bg-red-950/40 border border-red-500/20 px-4 py-3 rounded-xl text-sm"
      >
        Error: {error?.message || "Failed to fetch anime results"}
      </motion.div>
    );
  }

  const listToRender = enrichedData.length > 0 ? enrichedData : results;
  if (!listToRender) return null;

  return (
    <AnimatePresence>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        // Changed to grid layout with responsive columns
        className="mt-8 w-full max-h-[550px] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pr-2 scrollbar-thin"
      >
        {Array.isArray(listToRender) ? (
          listToRender.map((anime, index) => {
            const imgUrl = anime.image_url || anime.image || anime.imageUrl;

            return (
              <motion.div
                key={anime.id || anime.name || index}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-purple-400/40 hover:bg-white/[0.07] hover:shadow-[0_8px_30px_rgba(168,85,247,0.15)] transition-all flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="w-full h-40 mb-4 rounded-xl overflow-hidden bg-black/30 flex items-center justify-center text-gray-500">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={anime.name || anime.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-xs">No Image</span>
                    )}
                  </div>

                  <h3 className="font-semibold text-lg text-white group-hover:text-purple-300 transition-colors">
                    {anime.name || anime.title}
                  </h3>
                  
                  {anime.description && (
                    <p className="mt-2 text-xs text-gray-400 line-clamp-3 leading-relaxed">
                      {anime.description}
                    </p>
                  )}
                </div>

                {anime.underrated_score && (
                  <div className="mt-5 pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                    <span className="text-gray-400">Underrated Score</span>
                    <span className="text-purple-300 font-semibold px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                      {anime.underrated_score}
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })
        ) : (
          <pre className="p-4 rounded-xl bg-white/[0.05] border border-white/[0.08] text-xs text-gray-300 overflow-x-auto col-span-full">
            {JSON.stringify(listToRender, null, 2)}
          </pre>
        )}
      </motion.div>
    </AnimatePresence>
  );
};