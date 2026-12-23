'use client';

import React from 'react';

export default function ContactSection() {
  const professionalLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-santosh-madhari/' },
    { label: 'GitHub', href: 'https://github.com/msaisantoshAI' },
    { label: 'Resume', href: '/resume.pdf' },
    { label: 'Email', href: 'mailto:msaisantosh99@gmail.com' },
  ];

  return (
    <section id="contact" className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-[1160px] mx-auto w-full font-sans">
      <div className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 p-5 sm:p-7 md:p-8 space-y-6 backdrop-blur-xl transition-colors duration-300">
        
        {/* Compact Section Header */}
        <div className="space-y-1 border-b border-black/5 dark:border-white/10 pb-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
              Interested in collaborating?
            </h2>
            <span className="text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
              (Or mentoring / roles)
            </span>
          </div>
          <p className="text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
            I wrote a little letter for you if you are interested in chatting.
          </p>
        </div>

        {/* Compact Split Grid: Letter on Left, Action Box on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-6 items-center">
          
          {/* Left: Letter Note Card (adapts cleanly between light & dark contrast) */}
          <div className="relative w-full rounded-[16px] bg-[#fbc600] p-3 sm:p-4 shadow-sm">
            <div className="rounded-[12px] bg-white dark:bg-[#28282B] p-5 sm:p-6 space-y-2.5 text-zinc-900 dark:text-zinc-100 border border-black/5 dark:border-white/10 transition-colors duration-300">
              <p className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
                Dear potential collaborator,
              </p>
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
                I enjoy building cool products with cool humans &mdash; making complex workflows calm and effective.
              </p>
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
                I enjoy wearing different hats to ship the best product, bridging systems design, business metrics, and AI engineering.
              </p>
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
                If that feels like your team, let&apos;s chat.
              </p>
              <div className="pt-2 border-t border-zinc-200 dark:border-white/10">
                <p className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">Thanks for reading,</p>
                <p className="text-sm font-bold text-zinc-950 dark:text-white">Sai Santosh</p>
              </div>
            </div>
          </div>

          {/* Right: Direct Actions & Links */}
          <div className="space-y-4 flex flex-col justify-center">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Let&apos;s build together.
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Available for AI Product Designer, Lead UX, and founding designer roles.
              </p>
            </div>

            <div>
              <a
                href="mailto:msaisantosh99@gmail.com?subject=Product%20Opportunity%20/%20Project%20Inquiry"
                className="touch-target inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 font-bold text-xs sm:text-sm shadow-sm hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm0 2v.511l-8 6.223-8-6.222V6h16zM4 18V9.044l7.386 5.745a.994.994 0 0 0 1.228 0L20 9.044 20.002 18H4z" />
                </svg>
                <span>Say Hello</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/5 dark:border-white/10">
              {professionalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel={link.label === 'Email' ? undefined : 'noopener noreferrer'}
                  className="touch-target inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-[#333338] hover:bg-zinc-200 dark:hover:bg-[#3f3f46] text-zinc-900 dark:text-zinc-100 text-xs font-semibold border border-black/10 dark:border-white/15 transition-all hover:scale-105"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
              Hyderabad, India &bull; Available Worldwide
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
