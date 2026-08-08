import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUnderratedAnime } from "../hooks/useUnderratedAnime";

export const AnimeSlider = () => {
  const { data: animeList, isLoading } = useUnderratedAnime();
  const [slides, setSlides] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Pick 3-4 random anime with valid images when data loads
  useEffect(() => {
    if (animeList && Array.isArray(animeList)) {
      const validAnime = animeList.filter(
        (item) => item.image_url || item.image || item.imageUrl
      );

      if (validAnime.length > 0) {
        // Shuffle and pick 4
        const shuffled = [...validAnime].sort(() => 0.5 - Math.random());
        setSlides(shuffled.slice(0, Math.min(4, shuffled.length)));
      }
    }
  }, [animeList]);

  // Auto-play timer
  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000); // 4-second delay

    return () => clearInterval(interval);
  }, [slides]);

  if (isLoading || slides.length === 0) return null;

  const currentAnime = slides[currentIndex];
  const imageUrl = currentAnime.image_url || currentAnime.image || currentAnime.imageUrl;

  return (
    <div className="mt-10 w-[min(848px,calc(100%-40px))] flex flex-col items-center">
      <span className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-3">
        Featured Underrated Gems
      </span>

      <div className="relative w-full h-44 rounded-2xl overflow-hidden bg-white/[0.04] border border-white/[0.08] shadow-lg flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 p-4 flex items-center gap-5"
          >
            {/* Image Banner */}
            <div className="w-28 h-36 rounded-xl overflow-hidden bg-black/40 flex-shrink-0">
              <img
                src={imageUrl}
                alt={currentAnime.name || currentAnime.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Details */}
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-3">
                <h4 className="font-semibold text-lg text-white truncate">
                  {currentAnime.name || currentAnime.title}
                </h4>

                {currentAnime.underrated_score && (
                  <span className="text-xs text-purple-300 font-medium px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 whitespace-nowrap">
                    Score: {currentAnime.underrated_score}
                  </span>
                )}
              </div>

              {currentAnime.description && (
                <p className="mt-2 text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {currentAnime.description}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Indicator Dots */}
        <div className="absolute bottom-3 right-5 flex gap-1.5 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-5 bg-purple-400"
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};