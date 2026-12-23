'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CaseStudyFooter from '@/components/CaseStudyFooter';

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const formatTitle = (slug: string) => {
    return slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#28282B] text-zinc-950 dark:text-white font-sans overflow-x-hidden transition-colors duration-300">
      {/* Sticky Back Button */}
      <Link
        href="/"
        className="fixed top-20 left-6 z-30 flex items-center space-x-2 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-all bg-white/90 dark:bg-[#333338]/90 backdrop-blur-md px-4 py-2 rounded-full border border-black/10 dark:border-white/15 shadow-sm"
      >
        <span className="text-xs font-mono uppercase tracking-wider font-semibold">Home</span>
      </Link>

      {/* Hero Section */}
      <section className="relative pt-36 pb-16 flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl space-y-4"
        >
          <span className="text-zinc-600 dark:text-zinc-400 font-mono text-xs tracking-widest uppercase block font-semibold">
            Case Study Development
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {formatTitle(params.slug)}
          </h1>
          <div className="w-16 h-px bg-black/20 dark:bg-white/20 mx-auto" />
        </motion.div>
      </section>
      
      {/* Main Content Area */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pb-20">
        <div className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#333338]/80 border border-black/10 dark:border-white/15 p-8 sm:p-14 text-center space-y-6">
          <div className="inline-flex items-center space-x-3 px-5 py-2 bg-black/5 dark:bg-white/10 rounded-full border border-black/10 dark:border-white/15">
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-zinc-950 dark:bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="w-1.5 h-1.5 bg-zinc-950 dark:bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1.5 h-1.5 bg-zinc-950 dark:bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
            <span className="text-xs font-mono tracking-wider text-zinc-700 dark:text-zinc-300 uppercase">
              Case Study In Progress
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-bold text-zinc-950 dark:text-white tracking-tight">
            Coming Soon
          </h2>

          <p className="text-sm sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            The full architectural deep-dive for <span className="font-semibold text-zinc-950 dark:text-white">{formatTitle(params.slug)}</span> is currently being prepared.
          </p>

          <div className="pt-4">
            <Link
              href="/#work"
              className="touch-target inline-flex items-center px-6 py-2.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-all"
            >
              Return to Projects
            </Link>
          </div>
        </div>
      </div>

      <CaseStudyFooter currentSlug={params.slug} />
    </div>
  );
}
