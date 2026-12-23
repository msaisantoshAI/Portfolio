'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface QueryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QueryModal({ isOpen, onClose }: QueryModalProps) {
  const [formData, setFormData] = useState({ name: '', email: '', query: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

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
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setFormData({ name: '', email: '', query: '' });
      }, 2000);
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            className="relative w-full max-w-md bg-white dark:bg-[#28282B] border border-black/10 dark:border-white/15 rounded-3xl overflow-hidden shadow-xl z-10 text-zinc-950 dark:text-white transition-colors duration-300"
          >
            <div className="p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">Start Conversation</h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-zinc-700 dark:text-zinc-200 flex items-center justify-center transition-colors text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {status === 'success' ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-black/5 dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-zinc-950 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-1">Message Received</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">I&apos;ll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono font-semibold block">
                      Full Name
                    </label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-[#333338] border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono font-semibold block">
                      Email Address
                    </label>
                    <input 
                      required
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-[#333338] border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-mono font-semibold block">
                      Query / Message
                    </label>
                    <textarea 
                      required
                      rows={3}
                      value={formData.query}
                      onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                      className="w-full bg-zinc-50 dark:bg-[#333338] border border-black/10 dark:border-white/15 rounded-xl px-4 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-950 dark:focus:ring-white transition-colors resize-none"
                      placeholder="How can I help you?"
                    />
                  </div>

                  <button 
                    disabled={status === 'submitting'}
                    className="w-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-sm py-3 rounded-full hover:opacity-90 transition-all duration-200 disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                  
                  {status === 'error' && (
                    <p className="text-red-600 dark:text-red-400 text-xs text-center">Connection error. Please try again.</p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
