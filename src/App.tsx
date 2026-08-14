import React, { useState } from 'react';
import { Language } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { InteractiveMap } from './components/InteractiveMap';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('kk');

  return (
    <div className="min-h-screen bg-[#04171d] text-slate-100 font-sans selection:bg-neon-cyan selection:text-black">
      
      {/* Header Navigation */}
      <Header 
        currentLang={currentLang} 
        onLanguageChange={setCurrentLang} 
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero First Screen */}
        <Hero currentLang={currentLang} />

        {/* 2. About Us Section */}
        <AboutSection currentLang={currentLang} />

        {/* 3. Real 2GIS Reviews Section (Infinite horizontal swipe) */}
        <ReviewsSection currentLang={currentLang} />

        {/* 4. FAQ Accordion Section */}
        <FaqSection currentLang={currentLang} />

        {/* 5. Interactive Leaflet Map at 44.840718, 65.502536 */}
        <InteractiveMap currentLang={currentLang} />
      </main>

      {/* Floating WhatsApp Quick Contact Button */}
      <FloatingWhatsApp currentLang={currentLang} />

      {/* Footer */}
      <Footer currentLang={currentLang} />

    </div>
  );
}
