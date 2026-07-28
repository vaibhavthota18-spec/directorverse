'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Film, Star, Trophy, DollarSign, Heart, Share2, UserPlus } from 'lucide-react';
import type { DirectorDetail } from '@/data/director-detail';

interface DirectorHeroProps {
  director: DirectorDetail;
}

const statCards = [
  { key: 'films', icon: Film, getValue: (d: DirectorDetail) => d.totalFilms.toString(), label: 'Total Films' },
  { key: 'rating', icon: Star, getValue: (d: DirectorDetail) => d.avgRating.toString(), label: 'Avg IMDb Rating' },
  { key: 'awards', icon: Trophy, getValue: (d: DirectorDetail) => d.academyAwards.toString(), label: 'Academy Awards' },
  { key: 'box', icon: DollarSign, getValue: (d: DirectorDetail) => d.highestBoxOffice, label: 'Total Box Office' },
];

export default function DirectorHero({ director }: DirectorHeroProps) {
  return (
    <section className="relative min-h-[520px] md:min-h-[560px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background">
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(231,183,77,0.06)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_80%)]" />
        {/* Spotlight beam */}
        <motion.div
          animate={{ opacity: [0.04, 0.08, 0.04] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-0 right-[30%] w-[500px] h-[600px] bg-gradient-to-b from-gold/10 via-gold/[0.03] to-transparent blur-3xl transform rotate-12"
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[2px] h-[2px] bg-gold/30 rounded-full"
            style={{
              left: `${10 + (i * 6.5) % 90}%`,
              top: `${5 + (i * 7.3) % 85}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Breadcrumb */}
      <div className="relative z-10 px-6 md:px-12 pt-24 pb-2">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-gray-500 font-inter text-xs tracking-wider uppercase"
        >
          Directors &gt; <span className="text-gray-400">{director.name}</span>
        </motion.p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 md:px-12 pb-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr_320px] gap-8 md:gap-10 items-end">
            
            {/* LEFT — Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative mx-auto md:mx-0"
            >
              <div className="relative w-[220px] h-[300px] md:w-[260px] md:h-[350px] rounded-card overflow-hidden border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <Image
                  src={director.portrait}
                  alt={director.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="260px"
                />
                {/* Subtle gold rim */}
                <div className="absolute inset-0 rounded-card border border-gold/10" />
                {/* Bottom gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              {/* Glow behind portrait */}
              <div className="absolute -inset-4 bg-gold/[0.04] blur-2xl rounded-full -z-10" />
            </motion.div>

            {/* CENTER — Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-center md:text-left"
            >
              <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-wider mb-3">
                <span className="text-white block">{director.firstName}</span>
                <span className="bg-gradient-to-r from-gold-dark via-gold to-gold-light bg-clip-text text-transparent block">
                  {director.lastName}
                </span>
              </h1>

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start text-gray-400 font-inter text-sm mb-4">
                <span>{director.nationality}</span>
                <span className="text-gold/40">•</span>
                <span>{director.born}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start text-gray-500 font-inter text-xs mb-5">
                <span>Years Active: {director.yearsActive}</span>
                <span className="text-gold/30">|</span>
                <span>Genres: {director.genres.join(' • ')}</span>
              </div>

              {/* Bio */}
              <p className="text-gray-400 font-inter text-sm leading-relaxed max-w-[520px] mx-auto md:mx-0 mb-6">
                {director.bio}
              </p>

              {/* Action buttons */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gold hover:bg-gold-light text-black font-bebas text-base tracking-wider rounded-pill transition-all duration-300 hover:shadow-[0_0_20px_rgba(231,183,77,0.3)]"
                >
                  <Star className="w-4 h-4" />
                  FOLLOW
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-gold/30 text-white font-bebas text-base tracking-wider rounded-pill transition-all duration-300 hover:shadow-[0_0_15px_rgba(231,183,77,0.1)]"
                >
                  <Heart className="w-4 h-4" />
                  FAVORITE
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 hover:border-gold/30 text-white font-bebas text-base tracking-wider rounded-pill transition-all duration-300 hover:shadow-[0_0_15px_rgba(231,183,77,0.1)]"
                >
                  <Share2 className="w-4 h-4" />
                  SHARE
                </motion.button>
              </div>
            </motion.div>

            {/* RIGHT — Stats Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-2 gap-3"
            >
              {statCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    whileHover={{ y: -3 }}
                    className="group p-4 rounded-[16px] bg-white/[0.03] backdrop-blur-sm border border-white/5 hover:border-gold/20 transition-all duration-500 hover:shadow-[0_4px_20px_rgba(231,183,77,0.06)] cursor-default"
                  >
                    <Icon className="w-5 h-5 text-gold mb-2 group-hover:text-gold-light transition-colors" />
                    <p className="font-bebas text-2xl text-white tracking-wide">
                      {card.getValue(director)}
                    </p>
                    <p className="font-inter text-[10px] text-gray-500 uppercase tracking-wider">
                      {card.label}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gold divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  );
}
