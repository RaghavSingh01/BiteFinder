import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiWrenchScrewdriver } from 'react-icons/hi2';

export function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-transparent px-4 text-center py-24 select-none">
      {/* Animated construction icon */}
      <motion.div
        animate={{ 
          rotate: [0, 10, -10, 10, 0],
          y: [0, -8, 0]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="w-20 h-20 rounded-3xl bg-brand-500/10 dark:bg-brand-500/5 text-brand-500 flex items-center justify-center mb-8 border border-brand-500/10"
      >
        <HiWrenchScrewdriver className="w-10 h-10" />
      </motion.div>

      <h1 className="text-sm font-extrabold uppercase tracking-widest text-brand-500 mb-2">Under Construction</h1>
      <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight max-w-xl">
        We're Brewing Something Delicious
      </h2>
      <p className="text-gray-500 dark:text-gray-400 max-w-md mb-10 text-sm md:text-base leading-relaxed">
        This page is currently being prepared to serve you the absolute best dining experience. Grab a seat, it won't be long!
      </p>

      <Link
        to="/"
        className="bg-brand-500 hover:bg-brand-600 text-white font-bold py-3.5 px-8 rounded-2xl transition duration-200 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
