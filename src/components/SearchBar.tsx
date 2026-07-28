'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="w-full max-w-[600px] mx-auto"
    >
      <div
        className={`relative flex items-center rounded-pill bg-black/60 border transition-all duration-500 ${
          focused
            ? 'border-gold shadow-[0_0_30px_rgba(231,183,77,0.15)]'
            : 'border-white/10 hover:border-white/20'
        }`}
      >
        <Search className="absolute left-5 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search a Director..."
          className="w-full bg-transparent py-4 pl-14 pr-36 text-white font-inter text-base placeholder:text-gray-500 focus:outline-none"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="absolute right-2 px-7 py-2.5 bg-gold hover:bg-gold-light text-black font-bebas text-lg tracking-wider rounded-pill transition-all duration-300 hover:shadow-[0_0_20px_rgba(231,183,77,0.3)]"
        >
          SEARCH
        </motion.button>
      </div>
    </motion.div>
  );
}
