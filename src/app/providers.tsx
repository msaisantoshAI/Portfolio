'use client';

import { ThemeProvider } from 'next-themes';
import React from 'react';
import { EnvironmentProvider } from '@/context/EnvironmentContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <EnvironmentProvider>
        {children}
      </EnvironmentProvider>
    </ThemeProvider>
  );
}
