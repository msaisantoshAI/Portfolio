'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CountUp from './CountUp';
import QueryModal from './QueryModal';

interface ProjectTimelineItem {
  id: string;
  year: string;
  title: string;
  problem: string;
  role: string;
  impactMetric: number;
  impactSuffix: string;
  impactPrefix?: string;
  impactDecimals?: number;
  impactLabel: string;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  link?: string;
  actionText: string;
}

const timelineProjects: ProjectTimelineItem[] = [
  {
    id: '01',
    year: '2025',
    title: 'eSOW Planner',
    problem: 'Turned spreadsheet-heavy contract authoring into a guided workflow across global enterprise delivery teams.',
    role: 'Lead Product Designer · TCS',
    impactMetric: 68,
    impactSuffix: '%',
    impactLabel: 'faster authoring · 12,000+ SOWs/yr',
    mediaType: 'image',
    mediaSrc: '/images/project_esow_1775675924462.png',
    link: '/projects/esow-planner',
    actionText: 'Read case study',
  },
  {
    id: '02',
    year: '2025',
    title: 'AI Orchestration Workspace',
    problem: 'Designed human-in-the-loop controls to visualize, steer, and verify multi-agent reasoning chains.',
    role: 'Product Designer & AI Prototyper',
    impactMetric: 4.2,
    impactSuffix: 'x',
    impactDecimals: 1,
    impactLabel: 'faster agent iteration speed',
    mediaType: 'video',
    mediaSrc: '/images/hero-video.mp4',
    actionText: 'View project',
  },
  {
    id: '03',
    year: '2024',
    title: 'SAS + HRMS Integration',
    problem: 'Unified grid telemetry alerts with live field rosters for faster emergency fault dispatch.',
    role: 'Product UX Designer · IA',
    impactMetric: 52,
    impactSuffix: '%',
    impactLabel: 'lower incident dispatch latency',
    mediaType: 'image',
    mediaSrc: '/images/project_sas_1775675939361.png',
    actionText: 'View project',
  },
  {
    id: '04',
    year: '2023',
    title: 'EMULATE Virtual Cloud',
    problem: 'Replaced manual setup scripts with one-click developer sandbox clusters for faster onboarding.',
    role: 'UI/UX Architect · Systems',
    impactMetric: 80,
    impactSuffix: '%',
    impactLabel: 'drop in environment setup friction',
    mediaType: 'image',
    mediaSrc: '/images/project_emulate_1775675955645.png',
    actionText: 'View project',
  },
];

export default function BenWorkTimeline() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const years = Array.from(new Set(timelineProjects.map((p) => p.year)));

  return (
    <section id="work" className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-[1160px] mx-auto w-full font-sans">
      <div className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 p-5 sm:p-7 md:p-8 backdrop-blur-xl transition-colors duration-300">
        
        {/* Compact Section Header */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/5 dark:border-white/10 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
              Some recent work
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
              (from full-time &amp; enterprise roles)
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Selected Case Studies
          </span>
        </div>

        {/* Compact Vertical Sticky Timeline */}
        <div className="relative space-y-6 sm:space-y-8">
          {/* Vertical Connecting Guide Line (Desktop) */}
          <div 
            className="absolute hidden md:block left-[10px] top-3 bottom-3 w-[2px] bg-zinc-200 dark:bg-white/10" 
            aria-hidden="true"
          />

          {years.map((year) => {
            const projectsForYear = timelineProjects.filter((p) => p.year === year);

            return (
              <div key={year} className="relative grid grid-cols-1 md:grid-cols-[88px_1fr] gap-3 md:gap-6 items-start">
                
                {/* Left Sticky Year Column (Desktop) */}
                <div className="hidden md:flex sticky top-24 z-10 shrink-0 items-center gap-2.5 self-start pt-4">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-[#333338] ring-2 ring-zinc-300 dark:ring-white/25 shrink-0">
                    <div className="h-2 w-2 rounded-full bg-zinc-950 dark:bg-white" />
                  </div>
                  <span className="text-xl font-black font-mono tracking-tight text-zinc-600 dark:text-zinc-300">
                    {year}
                  </span>
                </div>

                {/* Right Compact Project Cards */}
                <div className="space-y-4 sm:space-y-5 min-w-0">
                  {projectsForYear.map((project, idx) => (
                    <motion.article
                      key={project.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="group rounded-2xl bg-zinc-50 dark:bg-[#333338]/80 border border-black/10 dark:border-white/10 p-4 sm:p-5 hover:border-black/20 dark:hover:border-white/25 transition-all grid grid-cols-1 md:grid-cols-[minmax(0,260px)_1fr] lg:grid-cols-[minmax(0,300px)_1fr] gap-4 sm:gap-5 items-center"
                    >
                      {/* Compact Media Preview (Fits comfortably inside screen) */}
                      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-zinc-900 border border-black/10 dark:border-white/10 shrink-0">
                        {project.mediaType === 'video' ? (
                          <video
                            src={project.mediaSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        ) : (
                          <Image
                            src={project.mediaSrc}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 300px"
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}
                      </div>

                      {/* Concise Right Column Details */}
                      <div className="flex flex-col justify-between gap-3 min-w-0">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="md:hidden text-[11px] font-mono font-bold text-zinc-500 dark:text-zinc-400">
                              {project.year} &bull;
                            </span>
                            <span className="text-[11px] font-mono font-semibold text-zinc-600 dark:text-zinc-300 bg-black/5 dark:bg-white/10 px-2.5 py-0.5 rounded-full">
                              {project.role}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white leading-snug">
                            {project.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed line-clamp-2">
                            {project.problem}
                          </p>
                        </div>

                        {/* Compact Impact Row + Action */}
                        <div className="pt-3 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-baseline gap-2 min-w-0">
                            <span className="text-xl sm:text-2xl font-black text-zinc-950 dark:text-white font-mono shrink-0">
                              <CountUp
                                value={project.impactMetric}
                                prefix={project.impactPrefix}
                                suffix={project.impactSuffix}
                                decimals={project.impactDecimals || 0}
                                duration={1.4}
                              />
                            </span>
                            <span className="text-xs text-zinc-600 dark:text-zinc-300 font-medium truncate">
                              {project.impactLabel}
                            </span>
                          </div>

                          {project.link ? (
                            <Link
                              href={project.link}
                              className="touch-target shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold text-white bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all hover:scale-[1.03] active:scale-[0.97]"
                            >
                              {project.actionText}
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setIsModalOpen(true)}
                              className="touch-target shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold text-white bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
                            >
                              {project.actionText}
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <QueryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
