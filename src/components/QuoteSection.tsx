'use client';

import { motion } from 'framer-motion';
import { Film } from 'lucide-react';

export default function QuoteSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-inter text-lg md:text-xl text-gray-300 italic leading-relaxed mb-4"
        >
          &ldquo;Cinema is a mirror by which we often see ourselves.&rdquo;
        </motion.blockquote>

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gold font-inter text-sm"
        >
          &mdash; Alejandro Gonz&aacute;lez I&ntilde;&aacute;rritu
        </motion.p>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 mb-6 h-[1px] max-w-[200px] mx-auto bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        />

        {/* Film Reel Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center"
        >
          <div className="relative">
            <Film className="w-6 h-6 text-gold/60" />
            <div className="absolute inset-0 bg-gold/10 blur-lg rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
