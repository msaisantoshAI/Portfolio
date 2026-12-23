'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import QueryModal from './QueryModal';

interface AIProject {
  id: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  image?: string;
  video?: string;
  link?: string;
  actionText: string;
}

const aiProjects: AIProject[] = [
  {
    id: '01',
    title: 'LevelUp Designer',
    tagline: 'AI coaching to practice product reasoning and UX decisions.',
    category: 'Learning App',
    status: 'Live',
    image: '/images/levelup-designer.png',
    link: 'https://level-up-designer.vercel.app/',
    actionText: 'Launch App',
  },
  {
    id: '02',
    title: 'Prompt Flow OS',
    tagline: 'Spatial node interface for chaining multi-agent AI prompts.',
    category: 'Spatial AI',
    status: 'Lab',
    video: '/images/hero-video.mp4',
    actionText: 'Explore Concept',
  },
  {
    id: '03',
    title: 'Agent Workbench',
    tagline: 'Human-in-the-loop checkpoints for autonomous AI pipelines.',
    category: 'Interaction UI',
    status: 'Prototype',
    image: '/images/project_sas_1775675939361.png',
    actionText: 'View Concept',
  },
  {
    id: '04',
    title: 'Dynamic Token Synth',
    tagline: 'Adaptive color tokens tuned to live weather and contrast.',
    category: 'Design Systems',
    status: 'Beta',
    image: '/images/project_esow_1775675924462.png',
    actionText: 'View Concept',
  },
];

export default function AiExplorationSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const cardStep = card.offsetWidth + 16;
    const idx = Math.round(el.scrollLeft / Math.max(1, cardStep));
    setActiveIndex(Math.min(aiProjects.length - 1, Math.max(0, idx)));
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(aiProjects.length - 1, Math.max(0, idx));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  return (
    <section id="ai-exploration" className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-[1160px] mx-auto w-full font-sans">
      <div className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 p-5 sm:p-7 md:p-8 space-y-6 backdrop-blur-xl transition-colors duration-300 overflow-hidden">
        
        {/* Header Row + Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-black/5 dark:border-white/10 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
              Some other things I do
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
              AI apps, tools &amp; product experiments.
            </p>
          </div>

          {/* Carousel Prev / Next Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="touch-target w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-zinc-50 dark:bg-[#333338] text-zinc-950 dark:text-white hover:bg-zinc-200 dark:hover:bg-[#3f3f46] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              aria-label="Previous project"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= aiProjects.length - 1}
              className="touch-target w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-zinc-50 dark:bg-[#333338] text-zinc-950 dark:text-white hover:bg-zinc-200 dark:hover:bg-[#3f3f46] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              aria-label="Next project"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal Snap Carousel Track */}
        <div
          ref={trackRef}
          className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {aiProjects.map((project) => (
            <article
              key={project.id}
              className="snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[32%] rounded-2xl bg-zinc-50 dark:bg-[#333338]/85 border border-black/10 dark:border-white/10 overflow-hidden flex flex-col justify-between group hover:border-black/25 dark:hover:border-white/25 transition-all"
            >
              <div>
                {/* Compact Thumbnail */}
                <div className="relative aspect-[16/10] w-full bg-zinc-900 overflow-hidden border-b border-black/5 dark:border-white/10">
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  ) : (
                    <Image
                      src={project.image || '/images/levelup-designer.png'}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 46vw, 340px"
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  )}
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/90 dark:bg-[#28282B]/90 text-zinc-950 dark:text-white border border-black/10 dark:border-white/15 backdrop-blur-md">
                    {project.status}
                  </span>
                </div>

                {/* Minimal Card Copy */}
                <div className="p-4 space-y-1.5">
                  <span className="text-[11px] font-mono font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed line-clamp-2">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Clean Footer Action */}
              <div className="px-4 pb-4 pt-1">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target w-full inline-flex items-center justify-center px-4 py-2 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {project.actionText}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="touch-target w-full inline-flex items-center justify-center px-4 py-2 rounded-full bg-white hover:bg-zinc-100 text-zinc-950 dark:bg-[#28282B] dark:hover:bg-white/10 dark:text-white border border-black/15 dark:border-white/20 font-semibold text-xs transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    {project.actionText}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Minimal Carousel Dots */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {aiProjects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                activeIndex === idx
                  ? 'w-6 bg-zinc-950 dark:bg-white'
                  : 'w-2 bg-zinc-300 dark:bg-white/25 hover:bg-zinc-500 dark:hover:bg-white/50'
              }`}
            />
          ))}
        </div>

      </div>

      <QueryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
