import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUnderratedAnime } from '../hooks/useUnderratedAnime';

// Animation variants for staggered grid items
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export const UnderratedAnime = () => {
  const navigate = useNavigate();
  const { data: animeList, isLoading, isError, error } = useUnderratedAnime();

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#202124] text-[#e8eaed] overflow-y-auto px-6 py-8 md:px-20">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-[25%] w-[600px] h-[500px] bg-purple-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-[30%] -right-40 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full" />
      </div>

      {/* Header Navigation */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 flex items-center justify-between mb-8"
      >
        <button
          onClick={() => navigate('/')}
          className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Search
        </button>
        <span className="text-xl font-semibold text-white tracking-tight">AniGoogle</span>
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h1 className="text-3xl font-bold text-purple-400">Underrated Anime</h1>
          <p className="mt-2 text-gray-400">
            Discover hidden gems that deserve more recognition || Only user submitted underrated anime are shown here. If you want to submit your underrated anime, please go to the home page and search for your anime and submit it.
          </p>
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <div className="mt-16 flex flex-col items-center justify-center gap-3 text-gray-400">
            <div className="w-8 h-8 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
            <span className="text-sm animate-pulse">Fetching underrated anime recommendations...</span>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 p-4 rounded-xl bg-red-950/40 border border-red-500/20 text-red-400 text-sm"
          >
            Error: {error?.message || 'Failed to load underrated anime.'}
          </motion.div>
        )}

        {/* Data Grid with Animations */}
        {animeList && (
          <div className="mt-8">
            {Array.isArray(animeList) ? (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {animeList.map((anime, index) => {
                  const imageUrl = anime.image || anime.imageUrl || anime.coverImage || anime.poster;

                  return (
                    <motion.div
                      key={anime.id || index}
                      variants={cardVariants}
                      whileHover={{ y: -6, transition: { duration: 0.2 } }}
                      className="group p-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.07] hover:border-purple-400/40 hover:shadow-[0_8px_30px_rgba(168,85,247,0.15)] transition-all flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        {/* Image Banner / Cover */}
                        {imageUrl && (
                          <div className="w-full h-48 mb-4 rounded-xl overflow-hidden bg-black/20">
                            <img
                              src={imageUrl}
                              alt={anime.title || anime.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}

                        <h3 className="font-semibold text-lg text-white group-hover:text-purple-300 transition-colors">
                          {anime.title || anime.name}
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
                })}
              </motion.div>
            ) : (
              <pre className="p-4 rounded-xl bg-white/[0.05] border border-white/[0.08] text-xs text-gray-300 overflow-x-auto">
                {JSON.stringify(animeList, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
};