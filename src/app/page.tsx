import React from 'react';
import HeroLanding from '@/components/HeroLanding';
import BenWorkTimeline from '@/components/BenWorkTimeline';
import AiExplorationSection from '@/components/AiExplorationSection';
import SanjayExperience from '@/components/SanjayExperience';
import WhatIBringSection from '@/components/WhatIBringSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <main className="bg-transparent transition-colors duration-300 relative overflow-x-clip space-y-2 sm:space-y-4 pb-10 font-sans">
      {/* 1. HERO */}
      <div id="home" className="relative">
        <HeroLanding />
      </div>

      {/* 2. SELECTED WORK */}
      <BenWorkTimeline />

      {/* 3. AI EXPLORATION / SOME OTHER THINGS I DO (Carousel) */}
      <AiExplorationSection />

      {/* 4. EXPERIENCE (Moved from About page) */}
      <SanjayExperience />

      {/* 5. WHAT I BRING TO THE TABLE */}
      <WhatIBringSection />

      {/* 6. CONTACT */}
      <ContactSection />
    </main>
  );
}
