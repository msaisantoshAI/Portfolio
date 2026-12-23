import React from 'react';
import Link from 'next/link';
import BenAboutSection from '@/components/BenAboutSection';
import BenWritings from '@/components/BenWritings';
import BenTalks from '@/components/BenTalks';
import BenTestimonials from '@/components/BenTestimonials';
import BenContactLetter from '@/components/BenContactLetter';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-transparent transition-colors duration-300 relative overflow-x-clip space-y-2 sm:space-y-4 pt-20 pb-12 font-sans">
      
      {/* Top Header / Breadcrumb */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 md:px-8 pt-2">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="touch-target inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/90 dark:bg-[#28282B]/90 hover:bg-white dark:hover:bg-[#333338] text-zinc-900 dark:text-white text-xs font-semibold border border-black/10 dark:border-white/15 shadow-xs backdrop-blur-md transition-all hover:scale-105"
          >
            Back to Home
          </Link>

          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">
            About Me &bull; Story &bull; Craft &bull; Journey
          </span>
        </div>
      </div>

      {/* 1. ABOUT ME CORE STORY & STUDIO PORTRAIT */}
      <BenAboutSection />

      {/* 2. ARTWORKS & SKETCHES ("I draw. Quite a lot.") */}
      <BenWritings />

      {/* 3. PUBLIC TALKS & WORKSHOPS */}
      <BenTalks />

      {/* 4. PEER FEEDBACK & COLLABORATION (TESTIMONIALS) */}
      <BenTestimonials />

      {/* 5. GET IN TOUCH / CONTACT LETTER */}
      <BenContactLetter />
    </main>
  );
}
