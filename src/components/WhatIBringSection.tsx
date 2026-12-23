'use client';

import React from 'react';
import { motion } from 'framer-motion';

const strengths = [
  {
    id: '01',
    pillar: 'Product Thinking',
    tag: 'Strategy',
    description: 'Understanding problems, users, and workflows to design the right solutions.',
  },
  {
    id: '02',
    pillar: 'Business Mindset',
    tag: 'Growth & ROI',
    description: 'Connecting product decisions with adoption, efficiency, and measurable value.',
  },
  {
    id: '03',
    pillar: 'Technology & AI',
    tag: 'Systems',
    description: 'Understanding systems and applying AI where it creates meaningful leverage.',
  },
  {
    id: '04',
    pillar: 'Cross-functional Collaboration',
    tag: 'Delivery',
    description: 'Working with product, engineering, and business teams to ship real outcomes.',
  },
];

export default function WhatIBringSection() {
  return (
    <section id="what-i-bring" className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-[1160px] mx-auto w-full font-sans">
      <div className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 p-5 sm:p-7 md:p-8 space-y-6 backdrop-blur-xl transition-colors duration-300">
        
        {/* Compact Section Header */}
        <div className="space-y-1 border-b border-black/5 dark:border-white/10 pb-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
            What I bring to the table
          </h2>
          <p className="text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
            Design &times; Business &times; Technology &times; AI
          </p>
        </div>

        {/* 4 Compact Architectural Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {strengths.map((item, idx) => (
            <motion.article
              key={item.pillar}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl bg-zinc-50 dark:bg-[#333338]/80 border border-black/10 dark:border-white/10 p-5 hover:border-black/25 dark:hover:border-white/25 transition-all flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400">
                    {item.id}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-zinc-600 dark:text-zinc-300 tracking-wider uppercase">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white tracking-tight leading-snug">
                  {item.pillar}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
