'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SearchBar from './SearchBar';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-[80px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background">
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_70%)]" />
        {/* Ambient golden light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gold/[0.03] blur-[120px] rounded-full" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Content Grid */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] items-center gap-4 md:gap-8">
          {/* Left - Projector */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="relative w-full aspect-[3/4] max-w-[280px]">
              <Image
                src="/images/hero/projector.jpg"
                alt="Vintage film projector"
                fill
                className="object-contain"
                priority
                sizes="280px"
              />
              {/* Golden light beam */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-1/4 right-0 w-[200px] h-[100px] bg-gradient-to-r from-gold/20 to-transparent blur-2xl"
              />
            </div>
          </motion.div>

          {/* Center - Text & Search */}
          <div className="flex flex-col items-center text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-bebas text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-wider mb-4"
            >
              <span className="text-white">DISCOVER EVERY</span>
              <br />
              <span className="bg-gradient-to-r from-gold-dark via-gold to-gold-light bg-clip-text text-transparent">
                MASTERPIECE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-gray-400 font-inter text-sm md:text-base max-w-[500px] mb-8"
            >
              Search by director or explore legendary cinematic universes.
            </motion.p>

            <SearchBar />
          </div>

          {/* Right - Cinema */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="relative w-full aspect-[3/4] max-w-[280px] ml-auto">
              <Image
                src="/images/hero/cinema.jpg"
                alt="Dark cinema hall"
                fill
                className="object-contain opacity-70"
                priority
                sizes="280px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
