'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import type { Director } from '@/data/directors';

interface TrendingDirectorCardProps {
  director: Director;
  index: number;
}

export default function TrendingDirectorCard({ director, index }: TrendingDirectorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group flex-shrink-0 cursor-pointer"
    >
      <div className="flex items-center gap-3 px-4 py-3 rounded-pill bg-background-tertiary/50 border border-white/5 group-hover:border-gold/30 transition-all duration-500 group-hover:shadow-[0_4px_20px_rgba(231,183,77,0.08)]">
        {/* Avatar */}
        <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-white/10 group-hover:border-gold/30 transition-colors duration-500">
          <Image
            src={director.image}
            alt={director.name}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>

        {/* Name */}
        <span className="font-inter text-sm text-white whitespace-nowrap">
          {director.name}
        </span>

        {/* Arrow */}
        <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gold transition-colors duration-300 flex-shrink-0" />
      </div>
    </motion.div>
  );
}
