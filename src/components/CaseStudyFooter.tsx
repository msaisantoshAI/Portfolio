'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const otherProjects = [
  {
    title: 'eSOW Planner',
    slug: 'esow-planner',
    category: 'Enterprise UX',
  },
  {
    title: 'SAS + HRMS Integration',
    slug: 'sas-hrms-integration',
    category: 'UX Research',
  },
  {
    title: 'Future of Fintech',
    slug: 'fintech-future',
    category: 'Fintech',
  },
  {
    title: 'Smart Home OS',
    slug: 'smart-home',
    category: 'IoT / UX',
  },
];

export default function CaseStudyFooter({ currentSlug }: { currentSlug: string }) {
  const filteredProjects = otherProjects.filter((p) => p.slug !== currentSlug);

  return (
    <section className="py-16 bg-zinc-100/80 dark:bg-[#28282B] border-t border-black/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 md:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white mb-8 text-center">
          Explore More
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
            >
              <Link href={`/projects/${project.slug}`} className="group block">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-3 border border-black/10 dark:border-white/15 group-hover:border-black/25 dark:group-hover:border-white/30 transition-colors bg-white dark:bg-[#333338] flex items-center justify-center">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                    {project.slug === 'esow-planner' ? 'Available Now' : 'Coming Soon'}
                  </span>
                </div>
                
                <div>
                  <span className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-wider mb-1 block">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white group-hover:opacity-80 transition-opacity">
                    {project.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2 rounded-full bg-white dark:bg-[#333338] border border-black/10 dark:border-white/15 text-xs font-mono uppercase tracking-wider text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-[#3f3f46] transition-colors"
          >
            Back to main portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
