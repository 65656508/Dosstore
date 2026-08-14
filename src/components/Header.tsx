import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { STORE_INFO } from '../data/storeData';
import { DosLogo } from './icons/DosLogo';
import { Phone, Clock, Menu, X, Globe, Sparkles } from 'lucide-react';
import { TwoGisIcon } from './icons/TwoGisIcon';
import { InstagramIcon } from './icons/InstagramIcon';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentLang, onLanguageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', labelKk: 'Біз туралы', labelRu: 'О нас' },
    { href: '#reviews', labelKk: '2GIS Пікірлері', labelRu: 'Отзывы 2GIS' },
    { href: '#faq', labelKk: 'Сұрақ-Жауап', labelRu: 'FAQ' },
    { href: '#location', labelKk: 'Карта мен Байланыс', labelRu: 'Карта и Контакты' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-header py-3 shadow-2xl' : 'bg-gradient-to-b from-[#04171d]/90 to-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group min-w-0">
            <DosLogo showTextLabel={true} />
          </a>

          {/* Center Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/20">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 xl:px-4 py-1.5 text-xs xl:text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-all duration-200"
              >
                {currentLang === 'kk' ? link.labelKk : link.labelRu}
              </a>
            ))}
          </nav>

          {/* Right Area: Working Hours, Language Switcher & Quick Call */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            
            {/* Upper Right Working Hours */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b3c48]/60 border border-cyan-500/20 text-xs text-slate-300">
              <Clock className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
              <div className="flex flex-col text-[11px] leading-tight">
                <span className="text-cyan-400 font-semibold">10:00 - 21:00</span>
                <span className="text-slate-400">{currentLang === 'kk' ? 'Күнделікті' : 'Ежедневно'}</span>
              </div>
            </div>

            {/* Language Switcher (Қаз / Рус) */}
            <div className="flex items-center p-1 rounded-full bg-[#082830] border border-cyan-500/30">
              <button
                onClick={() => onLanguageChange('kk')}
                className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                  currentLang === 'kk'
                    ? 'bg-neon-cyan text-black shadow-neon-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Қаз
              </button>
              <button
                onClick={() => onLanguageChange('ru')}
                className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-200 ${
                  currentLang === 'ru'
                    ? 'bg-neon-cyan text-black shadow-neon-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Рус
              </button>
            </div>

            {/* Direct Phone Call Button */}
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#0b3c48] to-[#0d4f5f] hover:from-[#0f4f5f] hover:to-[#00f2fe] text-white text-xs font-semibold border border-cyan-400/40 shadow-neon-sm transition-all duration-300 transform hover:scale-105"
            >
              <Phone className="w-3.5 h-3.5 text-neon-cyan" />
              <span>{STORE_INFO.formattedPhone}</span>
            </a>
          </div>

          {/* Mobile Menu Trigger & Language Toggle */}
          <div className="flex sm:hidden items-center gap-1.5 shrink-0">
            {/* Compact Mobile Language Switcher */}
            <div className="flex items-center p-0.5 rounded-full bg-[#082830] border border-cyan-500/30">
              <button
                onClick={() => onLanguageChange('kk')}
                className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full transition-all ${
                  currentLang === 'kk' ? 'bg-neon-cyan text-black shadow-sm' : 'text-slate-400'
                }`}
              >
                ҚАЗ
              </button>
              <button
                onClick={() => onLanguageChange('ru')}
                className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full transition-all ${
                  currentLang === 'ru' ? 'bg-neon-cyan text-black shadow-sm' : 'text-slate-400'
                }`}
              >
                РУС
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#0b3c48] border border-cyan-500/30 text-white hover:text-neon-cyan active:scale-95 transition-all shrink-0"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden glass-panel border-b border-cyan-500/30 px-5 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neon-cyan" />
              <span>Жұмыс уақыты / Режим работы: <strong className="text-cyan-400">10:00 - 21:00</strong></span>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:text-neon-cyan hover:bg-cyan-500/10 transition-colors"
              >
                {currentLang === 'kk' ? link.labelKk : link.labelRu}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-cyan-500/20 flex flex-col gap-2.5">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#0b3c48] to-cyan-600 text-white font-bold text-sm shadow-neon-sm"
            >
              <Phone className="w-4 h-4 text-neon-cyan" />
              <span>{STORE_INFO.formattedPhone}</span>
            </a>

            <a
              href={STORE_INFO.gisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#082830] border border-green-500/40 text-green-400 text-xs font-semibold"
            >
              <TwoGisIcon className="w-4 h-4 text-green-400" />
              <span>2GIS арқылы навигация / 2GIS Маршрут</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
