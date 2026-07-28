'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Grid3X3, List, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import type { Movie, DirectorDetail } from '@/data/director-detail';

interface DirectorFilmographyProps {
  director: DirectorDetail;
}

const tabs = ['Overview', 'Filmography', 'Awards', 'Collaborators', 'Trivia'];
const filterTabs = ['All', 'Movies', 'Short Films', 'Upcoming'];

export default function DirectorFilmography({ director }: DirectorFilmographyProps) {
  const [activeTab, setActiveTab] = useState('Filmography');
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="bg-background">
      {/* Tab Navigation */}
      <div className="px-6 md:px-12 border-b border-white/5">
        <div className="max-w-[1400px] mx-auto flex items-center gap-8 overflow-x-auto scrollbar-hide py-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative flex items-center gap-2 font-inter text-sm whitespace-nowrap pb-2 transition-colors ${
                activeTab === tab ? 'text-gold' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="director-tab-underline"
                  className="absolute -bottom-0 left-0 right-0 h-[2px] bg-gold"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Filmography Content */}
      <div className="px-6 md:px-12 py-10">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-6">
              <h2 className="font-bebas text-2xl md:text-3xl text-white tracking-wider">
                FILMOGRAPHY
              </h2>
              <div className="flex items-center gap-3">
                {filterTabs.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`font-inter text-xs transition-colors ${
                      activeFilter === filter
                        ? 'text-gold'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {activeFilter === filter && <span className="text-gold mr-1">#</span>}
                    {filter}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 font-inter text-xs">SORT BY</span>
              <button className="flex items-center gap-1 text-gray-400 font-inter text-xs hover:text-white transition-colors">
                Release Year <ChevronDown className="w-3 h-3" />
              </button>
              <div className="flex items-center gap-1 ml-2">
                <button className="p-1.5 rounded bg-white/5 text-gold">
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded text-gray-600 hover:text-white transition-colors">
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Movie Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {director.filmography.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[2/3] rounded-[14px] overflow-hidden mb-3 border border-white/5 group-hover:border-gold/20 transition-all duration-500">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="200px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-bebas text-sm text-gold tracking-wide leading-tight">
                  {movie.title}
                </h3>
                <p className="font-inter text-xs text-gray-500 mt-0.5">{movie.year}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-gold fill-gold" />
                    <span className="font-inter text-xs text-gray-400">{movie.rating}</span>
                  </div>
                  <span className="text-gray-600 text-xs">•</span>
                  <span className="font-inter text-xs text-gray-600">{movie.boxOffice}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="flex justify-center mt-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-3 rounded-pill border border-gold/30 text-gold font-bebas text-base tracking-wider hover:bg-gold/5 transition-all duration-300"
            >
              LOAD MORE FILMS
              <ChevronDown className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-6 md:px-12 py-10 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Filmography Stats */}
          <div className="p-6 rounded-card bg-white/[0.02] border border-white/5">
            <h3 className="font-bebas text-lg text-white tracking-wider mb-4">FILMOGRAPHY STATS</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="font-bebas text-3xl text-gold">{director.totalFilms}</p>
                <p className="font-inter text-[10px] text-gray-500 uppercase">Feature Films</p>
              </div>
              <div>
                <p className="font-bebas text-3xl text-gold">{director.shortFilms}</p>
                <p className="font-inter text-[10px] text-gray-500 uppercase">Short Films</p>
              </div>
              <div>
                <p className="font-bebas text-3xl text-gold">{director.highestBoxOffice}</p>
                <p className="font-inter text-[10px] text-gray-500 uppercase">Total Box Office</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="font-bebas text-3xl text-gold">{director.avgRating}</p>
              <p className="font-inter text-[10px] text-gray-500 uppercase">Average Rating</p>
            </div>
            <div>
              <p className="font-inter text-[10px] text-gray-500 uppercase mb-2">Releases by Year</p>
              <div className="flex items-end gap-1 h-12">
                {director.filmography.map((movie) => (
                  <div
                    key={movie.id}
                    className="flex-1 bg-gold/30 hover:bg-gold/60 rounded-t transition-colors"
                    style={{ height: `${(movie.rating / 10) * 100}%` }}
                    title={`${movie.title} (${movie.year})`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Most Popular */}
          <div className="p-6 rounded-card bg-white/[0.02] border border-white/5">
            <h3 className="font-bebas text-lg text-white tracking-wider mb-4">MOST POPULAR</h3>
            <div className="space-y-3">
              {director.mostPopular.map((movie, i) => (
                <div key={movie.id} className="flex items-center gap-3 group cursor-pointer">
                  <span className="font-bebas text-lg text-gold/40 w-5">{i + 1}</span>
                  <div className="relative w-8 h-12 rounded overflow-hidden flex-shrink-0">
                    <Image src={movie.poster} alt={movie.title} fill className="object-cover" sizes="32px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-inter text-sm text-white truncate group-hover:text-gold transition-colors">{movie.title}</p>
                    <p className="font-inter text-xs text-gray-600">{movie.year}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-gold fill-gold" />
                    <span className="font-inter text-xs text-gray-400">{movie.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming */}
          <div className="p-6 rounded-card bg-white/[0.02] border border-white/5">
            <h3 className="font-bebas text-lg text-white tracking-wider mb-4">UPCOMING PROJECTS</h3>
            <div className="relative aspect-[16/10] rounded-[14px] overflow-hidden mb-4">
              <Image src="/images/universes/starwars.jpg" alt="The Odyssey" fill className="object-cover" sizes="400px" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h4 className="font-bebas text-3xl text-white tracking-wide">THE ODYSSEY</h4>
                <p className="font-inter text-sm text-gold">2026</p>
              </div>
            </div>
            <p className="font-inter text-xs text-gray-400 leading-relaxed mb-3">
              An epic mythological action film based on Homer&apos;s Odyssey.
            </p>
            <button className="px-5 py-2 rounded-pill border border-white/10 text-white font-inter text-xs hover:border-gold/30 transition-all">
              VIEW DETAILS
            </button>
          </div>
        </div>
      </div>

      {/* You Might Also Like */}
      <div className="px-6 md:px-12 py-10 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <h3 className="font-bebas text-2xl text-white tracking-wider mb-6">YOU MIGHT ALSO LIKE</h3>
          <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide pb-4">
            {[
              { name: 'Denis Villeneuve', films: 10 },
              { name: 'David Fincher', films: 13 },
              { name: 'Steven Spielberg', films: 33 },
              { name: 'Martin Scorsese', films: 28 },
              { name: 'Quentin Tarantino', films: 11 },
            ].map((d) => (
              <div key={d.name} className="flex items-center gap-3 px-4 py-3 rounded-pill bg-white/[0.03] border border-white/5 hover:border-gold/20 transition-all flex-shrink-0 cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                  <Image src="/images/directors/nolan.jpg" alt={d.name} width={40} height={40} className="object-cover" />
                </div>
                <div>
                  <p className="font-inter text-sm text-white group-hover:text-gold transition-colors">{d.name}</p>
                  <p className="font-inter text-xs text-gray-600">Films: {d.films}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
