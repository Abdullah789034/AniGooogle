import React from "react";
import { motion } from "framer-motion";

export const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full border-t border-[#3c4043] bg-[#171717]/80 backdrop-blur-md text-xs text-gray-400 py-3.5 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 mt-auto relative z-10"
    >
      <div className="flex items-center gap-1.5 font-medium">
        <span>Designed & Developed by</span>
        <a
          href="https://abdullahportfolio-topaz.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-400 hover:text-purple-300 hover:underline transition-colors"
        >
          Muhammad Abdullah
        </a>
      </div>

      <div className="flex items-center gap-5">
        <a
          href="https://abdullahportfolio-topaz.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          Portfolio
        </a>
        <a
          href="https://github.com/Abdullah789034"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/muhammad-abdullah-dev789"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </motion.footer>
  );
};