'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Universe } from '@/data/universes';

interface UniverseCardProps {
  universe: Universe;
  index: number;
}

export default function UniverseCard({ universe, index }: UniverseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.04 }}
      className="group relative flex-shrink-0 w-[180px] md:w-[200px] cursor-pointer"
    >
      {/* Card */}
      <div className="relative overflow-hidden rounded-card border border-white/5 group-hover:border-gold/30 transition-all duration-500 group-hover:shadow-[0_8px_40px_rgba(231,183,77,0.12)]">
        {/* Image */}
        <div className="relative aspect-[3/4]">
          <Image
            src={universe.image}
            alt={universe.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="200px"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-xs text-gold font-bold">
              {universe.icon}
            </span>
            <span className="text-white font-inter text-xs font-medium tracking-wide">
              {universe.name}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
