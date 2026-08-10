import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "../hooks/useSearch";
import { SearchResults } from "./SearchResults";
import { UnderratedAnime } from "./UnderratedAnime";
import { useNavigate } from "react-router-dom";
import { AnimeSlider } from "../components/AnimeSlider";
import { Footer } from "../components/Footer";
import imgg from "../assets/img.png";

export const Home = () => {
  const [query, setQuery] = useState("");
  const { search, results, isLoading, isError, error } = useSearch();
  const [hasSearched, setHasSearched] = useState(false);

  const navigate = useNavigate();

  const NavigatetoUnderrated = () => {
    navigate("/underrated");
  }
  

  const handleSearch = (e) => {
    e?.preventDefault();
    if (query.trim()) {
      search(query.trim());
      setHasSearched(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#202124] text-[#e8eaed] overflow-y-auto">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-[25%] w-[600px] h-[500px] bg-purple-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-[25%] -right-40 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full" />
      </div>
      <header className={`sticky top-0 z-20 transition-colors duration-300 ${hasSearched ? "bg-[#202124]/90 backdrop-blur-md border-b border-[#3c4043]" : "bg-transparent"} px-6 py-3 flex items-center justify-between`}>
        {hasSearched ? (
          <div className="flex items-center gap-6 flex-1 max-w-[800px]">
            <motion.span
              layoutId="app-logo"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={() => setHasSearched(false)}
              className="text-2xl font-semibold tracking-tight text-white cursor-pointer select-none"
            >
              AniGoogle
            </motion.span>

            <motion.div
              layoutId="search-box"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex-1 flex items-center h-11 px-4 rounded-full bg-[#303134] border border-transparent focus-within:border-purple-400/40 shadow-inner"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-white text-sm"
              />
              <button onClick={handleSearch} className="text-gray-400 hover:text-white px-2">
                🔍
              </button>
            </motion.div>
          </div>
        ) : (
          <div className="ml-auto flex items-center gap-4">
            <a onClick={NavigatetoUnderrated} href="#" className="text-sm text-[#e8eaed] hover:underline">Underrated Anime</a>
          </div>
        )}

        <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-purple-400/80 ml-4">
          <img src={imgg} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className={`relative z-10 flex flex-col ${hasSearched ? "px-6 md:px-36 pt-4" : "items-center pt-[55px]"}`}>
        {!hasSearched && (
          <>
            <motion.div
              layoutId="app-logo"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="text-[50px]  md:text-[100px] leading-none tracking-[-4px] font-medium text-[#f1f3f4] mb-12 select-none"
            >
              AniGoogle
            </motion.div>

            <motion.div
              layoutId="search-box"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-[min(848px,calc(100%-40px))] h-16 rounded-full flex items-center px-5 gap-2 bg-white/[0.12] backdrop-blur-xl border border-white/[0.08] focus-within:bg-[#303134]/90"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search anime..."
                className="flex-1 min-w-0 h-full bg-transparent outline-none text-white text-lg placeholder:text-gray-400"
              />
              <button
                onClick={handleSearch}
                className="h-12 px-5 rounded-full bg-gradient-to-r from-[#4c1d95] via-[#7c3aed] to-[#2563eb] text-white font-medium hover:scale-105 transition-transform"
              >
                Search
              </button>
              <button
                onClick={NavigatetoUnderrated}
                className="h-12 px-5 rounded-full bg-gray-600 text-white font-medium hover:scale-105 transition-transform"
              >
                Underrated Anime
              </button>
            </motion.div>

            <AnimeSlider />
          </>
        )}

        <AnimatePresence>
          {hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="w-full max-w-[800px]"
            >

              <SearchResults
                results={results}
                isError={isError}
                error={error}
                isLoading={isLoading}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <div className="mt-20"><Footer className="fixed inset-x-0 bottom-0 mt-20" /></div>
    </div>
    
  );
};