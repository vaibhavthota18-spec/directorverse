'use client';

import { motion } from 'framer-motion';
import { Star, ChevronRight } from 'lucide-react';
import TrendingDirectorCard from './TrendingDirectorCard';
import { directors } from '@/data/directors';

export default function TrendingSection() {
  return (
    <section className="py-8 md:py-12">
      <div className="px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <Star className="w-5 h-5 text-gold" />
            <h2 className="font-bebas text-xl md:text-2xl text-white tracking-[0.15em]">
              TRENDING DIRECTORS
            </h2>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-1 text-gold font-inter text-sm hover:text-gold-light transition-colors duration-300 group"
          >
            View All
            <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Directors Row */}
        <div className="overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-4">
            {directors.map((director, index) => (
              <TrendingDirectorCard key={director.id} director={director} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
