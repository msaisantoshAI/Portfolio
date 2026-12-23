'use client';

import React from 'react';
import CountUp from './CountUp';

export default function SanjayExperience() {
  const highlights = [
    {
      metric: 80,
      suffix: '%+',
      label: 'Fewer usability issues',
      description: 'Streamlined enterprise workflows via heuristic audits.',
    },
    {
      metric: 50,
      suffix: '%',
      label: 'Fewer support tickets',
      description: 'Redesigned internal dashboards and error recovery.',
    },
    {
      metric: 68,
      suffix: '%',
      label: 'Faster contract authoring',
      description: 'Guided eSOW generation with scalable design tokens.',
    },
  ];

  const tcsBullets = [
    'Led UX audits across enterprise platforms, cutting usability friction by 80%+.',
    'Architected the eSOW platform, reducing authoring turnaround by 68%.',
    'Delivered end-to-end UX for TMS and Enterprise Search for global teams.',
    'Maintained WCAG 2.2 AA Figma systems and multi-state design tokens.',
  ];

  return (
    <section id="experience" className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-[1160px] mx-auto w-full font-sans">
      <div className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 p-5 sm:p-7 md:p-8 backdrop-blur-xl space-y-6 transition-colors duration-300">
        
        {/* Compact Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-black/5 dark:border-white/10 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
              Experience
            </h2>
            <p className="text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
              Enterprise scale, systems design &amp; AI workflows.
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Oct 2022 &mdash; Present
          </span>
        </div>

        {/* Compact Side-by-Side Experience Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Left Column: TCS Role */}
          <div className="lg:col-span-7 rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-[#333338]/80 p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-1.5 border-b border-black/5 dark:border-white/10 pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  Hyderabad, India
                </span>
                <span className="text-[10px] font-mono bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-white px-2.5 py-0.5 rounded-full border border-black/10 dark:border-white/15 font-semibold">
                  Enterprise SaaS
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                Tata Consultancy Services
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                Lead Product Designer &bull; Enterprise Systems &amp; AI Workflows
              </p>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              {tcsBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-zinc-950 dark:text-white mt-0.5 shrink-0 font-bold">&bull;</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/5 dark:border-white/10">
              {['Design Systems', 'Figma', 'UX Audits', 'IA', 'WCAG 2.2 AA', 'AI Prototyping'].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono bg-white dark:bg-[#28282B] border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 px-2.5 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: 3 Compact Metric Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {highlights.map((item, idx) => (
              <div 
                key={idx} 
                className="flex-1 p-4 rounded-2xl bg-zinc-50 dark:bg-[#333338]/80 border border-black/10 dark:border-white/10 flex items-center gap-4 hover:border-black/25 dark:hover:border-white/25 transition-all"
              >
                <div className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white font-mono shrink-0 w-20">
                  <CountUp value={item.metric} suffix={item.suffix} duration={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-zinc-950 dark:text-white leading-snug">
                    {item.label}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
