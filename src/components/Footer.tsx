'use client';

import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 pt-6 pb-20 sm:pb-6 px-4 sm:px-6 md:px-8 font-sans select-none bg-transparent transition-colors duration-300">
      <div className="section-surface-shadow mx-auto w-full max-w-[1160px] rounded-[20px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-600 dark:text-zinc-300 backdrop-blur-xl sm:pr-44">
        
        {/* Left: Brand / Copyright */}
        <div className="flex items-center gap-2">
          <span>&copy; {new Date().getFullYear()} Sai Santosh Madhari</span>
          <span className="hidden sm:inline">&bull;</span>
          <span className="hidden sm:inline">Product Designer</span>
        </div>

        {/* Center: Minimal Direct Platform Links */}
        <div className="flex items-center gap-4 font-semibold text-zinc-800 dark:text-zinc-200 text-xs">
          <a
            href="https://www.linkedin.com/in/sai-santosh-madhari/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/msaisantoshAI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            Resume
          </a>
          <a
            href="mailto:msaisantosh99@gmail.com"
            className="hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            Email
          </a>
        </div>

        {/* Right: Back to Top */}
        <div>
          <button
            type="button"
            onClick={scrollToTop}
            className="touch-target inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/20 text-zinc-900 dark:text-white transition-all hover:scale-105 cursor-pointer text-xs font-semibold border border-black/10 dark:border-white/10"
            aria-label="Back to top"
          >
            Top
          </button>
        </div>

      </div>
    </footer>
  );
}
