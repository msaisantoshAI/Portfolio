'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = React.useState({ name: '', email: '', query: '' });
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      await fetch('https://script.google.com/macros/s/AKfycbxcLJJsuVrQvG9EgXS1GS2llln_8lWvywxnCzC4N_kb1Qz5iX2M1Fw1H6VOF3i_E3hx/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      setStatus('success');
      setFormData({ name: '', email: '', query: '' });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <div className="pt-28 pb-16 px-4 sm:px-8 min-h-[80vh] flex items-center justify-center relative font-sans">
      <div className="max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="section-surface-shadow rounded-[24px] bg-white/95 dark:bg-[#28282B]/95 border border-black/10 dark:border-white/15 p-6 sm:p-10 text-center space-y-8 backdrop-blur-xl transition-colors duration-300"
        >
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Let&apos;s Build Together.
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-xl mx-auto leading-relaxed">
              I am currently open to exciting new opportunities turning complex workflows into intuitive user experiences.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a 
              href="mailto:msaisantosh99@gmail.com" 
              className="touch-target px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 rounded-full font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center"
            >
              Send me an Email
            </a>
            <a 
              href="https://www.linkedin.com/in/sai-santosh-madhari/" 
              target="_blank"
              rel="noopener noreferrer"
              className="touch-target px-6 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-[#333338] dark:hover:bg-[#3f3f46] border border-black/10 dark:border-white/15 text-zinc-950 dark:text-white rounded-full font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center"
            >
              Connect on LinkedIn
            </a>
          </div>

          {/* Query Form Section */}
          <div className="w-full rounded-2xl bg-zinc-50 dark:bg-[#333338]/70 border border-black/10 dark:border-white/10 p-6 sm:p-8 text-left">
            {status === 'success' ? (
              <div className="py-8 text-center space-y-2">
                <div className="w-14 h-14 bg-black/5 dark:bg-white/15 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7 text-zinc-950 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white">Query Logged</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Thanks for reaching out &mdash; I&apos;ll reply soon.</p>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white mb-5">Send a Query</h2>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono font-semibold block">
                      Your Name
                    </label>
                    <input 
                      id="name"
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full bg-white dark:bg-[#28282B] border border-black/10 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono font-semibold block">
                      Your Email
                    </label>
                    <input 
                      id="email"
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full bg-white dark:bg-[#28282B] border border-black/10 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="query" className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono font-semibold block">
                      Query
                    </label>
                    <textarea 
                      id="query"
                      required
                      rows={4}
                      value={formData.query}
                      onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                      placeholder="What can I help you with?"
                      className="w-full bg-white dark:bg-[#28282B] border border-black/10 dark:border-white/15 rounded-xl px-4 py-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white transition-all resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 font-bold text-sm rounded-full transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Submit Query'}
                  </button>
                  {status === 'error' && (
                    <p className="text-red-600 dark:text-red-400 text-xs mt-2 text-center">Error sending data. Please check connection.</p>
                  )}
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
