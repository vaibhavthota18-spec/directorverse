'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, User, Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { name: 'Home', href: '/', active: true },
  { name: 'Directors', href: '/directors', active: false },
  { name: 'Universes', href: '/universes', active: false },
  { name: 'Collections', href: '/collections', active: false },
  { name: 'About', href: '/about', active: false },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 h-[80px] flex items-center justify-between px-6 md:px-12 bg-black/80 backdrop-blur-md border-b border-white/5"
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <div className="relative">
          <Film className="w-8 h-8 text-gold" />
          <div className="absolute inset-0 bg-gold/20 blur-lg rounded-full" />
        </div>
        <span className="font-bebas text-2xl tracking-wider">
          <span className="text-white">DIRECTOR</span>
          <span className="text-gold">VERSE</span>
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="relative group"
          >
            <span
              className={`font-inter text-sm tracking-wide transition-colors duration-300 ${
                link.active ? 'text-gold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.name}
            </span>
            {link.active && (
              <motion.div
                layoutId="navbar-underline"
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            {!link.active && (
              <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            )}
          </Link>
        ))}
      </div>

      {/* Profile Icon */}
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold/50 transition-colors duration-300">
          <User className="w-5 h-5 text-gray-400" />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-[80px] left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/5 md:hidden"
        >
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-inter text-lg ${
                  link.active ? 'text-gold' : 'text-gray-400'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
