import React from 'react';
import { Language } from '../types';
import { STORE_INFO } from '../data/storeData';
import { TwoGisIcon } from './icons/TwoGisIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Phone, Clock, MapPin, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import heroBgImage from '../assets/images/dosstore_shoes_hero_1784716006569.jpg';

interface HeroProps {
  currentLang: Language;
}

export const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background HD Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBgImage} 
          alt="Dosstore Men Shoes Kyzylorda" 
          className="w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04171d] via-[#04171d]/85 to-[#04171d]/70" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#04171d]/50 to-[#04171d]" />
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0b3c48]/40 rounded-full blur-3xl pointer-events-none" />

              {/* Upper Right Corner Working Hours Badge */}
      <div className="absolute top-28 right-4 sm:right-8 lg:right-12 z-20 hidden md:block">
        <div className="glass-panel px-4 py-2.5 rounded-2xl flex items-center gap-3 border border-cyan-400/30 shadow-neon-glow">
          <div className="w-9 h-9 rounded-xl bg-neon-cyan/20 border border-neon-cyan/40 flex items-center justify-center text-neon-cyan">
            <Clock className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              {currentLang === 'kk' ? 'ЖҰМЫС УАҚЫТЫ' : 'РЕЖИМ РАБОТЫ'}
            </div>
            <div className="text-sm font-extrabold text-white flex items-center gap-2">
              <span>10:00 - 21:00</span>
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-medium text-emerald-400">
                {currentLang === 'kk' ? 'АШЫҚ' : 'ОТКРЫТО'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyan-400/40 text-xs sm:text-sm font-bold text-neon-cyan shadow-neon-sm">
              <Sparkles className="w-4 h-4 text-neon-cyan animate-pulse" />
              <span>
                {currentLang === 'kk' 
                  ? 'ҚЫЗЫЛОРДАДАҒЫ ЕРЛЕР АЯҚ КИІМІ ДҮКЕНІ' 
                  : 'МАГАЗИН МУЖСКОЙ ОБУВИ В КЫЗЫЛОРДЕ'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              {currentLang === 'kk' ? (
                <>
                  Сәнді <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-cyan-300 to-emerald-400">Ерлер Аяқ Киімі</span> мен Былғары <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-[#38bdf8]">Аксессуарлар</span>
                </>
              ) : (
                <>
                  Стильная <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-cyan-300 to-emerald-400">Мужская Обувь</span> и Кожаные <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2fe] to-[#38bdf8]">Аксессуары</span>
                </>
              )}
            </h1>

            {/* Subheadline */}
            <p className="font-body text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
              {currentLang === 'kk' ? (
                <>
                  Классикалық туфлилер, лоферлер, сәнді кроссовкалар, бәтеңкелер мен моккасиндер. Табиғи былғары, жайлы колодка, жоғары сапа. DOSSTORE – Ерлерге арналған сапалы таңдау!
                </>
              ) : (
                <>
                  Классические туфли, лоферы, стильные кроссовки, ботинки и мокасины. Натуральная кожа, удобная колодка, высокое качество. DOSSTORE – Достойный выбор для мужчин!
                </>
              )}
            </p>

            {/* CTAs Group */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-xl">
              
              {/* 1. 2GIS CTA Button */}
              <a
                href={STORE_INFO.gisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 border border-emerald-400/30"
              >
                <TwoGisIcon className="w-5 h-5 text-white" />
                <span>{currentLang === 'kk' ? '2GIS арқылы өту' : 'Перейти в 2GIS'}</span>
              </a>

              {/* 2. Call CTA Button */}
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0b3c48] via-[#0d4f5f] to-cyan-700 hover:from-[#0d4f5f] hover:to-cyan-600 text-white font-bold text-sm shadow-neon-sm border border-cyan-400/40 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5 text-neon-cyan" />
                <span>{currentLang === 'kk' ? 'Қоңырау шалу' : 'Позвонить'}</span>
              </a>

              {/* 3. Instagram Profile Button */}
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white font-bold text-sm shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <InstagramIcon className="w-5 h-5 text-white" />
                <span>{currentLang === 'kk' ? 'Инстаграм парақша' : 'Страница Instagram'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* 4. WhatsApp Catalog Button */}
              <a
                href={STORE_INFO.whatsappCatalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#128C7E] via-[#1ea853] to-[#25D366] hover:from-[#16a08f] hover:to-[#2ee673] text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 border border-emerald-400/30"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>{currentLang === 'kk' ? 'Каталогты қарау' : 'Посмотреть каталог'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

            </div>

            {/* Quick Benefits Badges below CTAs */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-cyan-500/20 max-w-2xl">
              
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-neon-cyan border border-cyan-500/20">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>{currentLang === 'kk' ? 'Табиғи былғары' : 'Натуральная кожа'}</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-neon-cyan border border-cyan-500/20">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span>{currentLang === 'kk' ? '39 - 44 Өлшемдер' : 'Размеры 39 - 44'}</span>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 text-xs text-slate-300">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-neon-cyan border border-cyan-500/20">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>{currentLang === 'kk' ? 'Қызылорда, Желтоқсан 32' : 'Кызылорда, ул. Желтоксан, 32'}</span>
              </div>

            </div>

          </div>

          {/* Right Hero Card / Quick Store Identity Visual */}
          <div className="lg:col-span-4 relative hidden lg:block">
            <div className="glass-panel p-6 rounded-3xl border border-cyan-400/30 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/10 rounded-full blur-2xl" />
              
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neon-cyan uppercase tracking-widest">DOSSTORE LOGO</span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                    2GIS VERIFIED
                  </span>
                </div>

                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0b3c48] to-[#052129] border border-cyan-500/30 text-center flex flex-col items-center justify-center gap-3">
                  <div className="w-20 h-20 rounded-full bg-[#0a3843] border-2 border-cyan-400/40 p-2 shadow-brand-glow flex items-center justify-center overflow-hidden">
                    <img 
                      src={heroBgImage} 
                      alt="Dosstore logo" 
                      className="w-full h-full object-cover rounded-full" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="font-heading text-xl font-extrabold text-white tracking-wider">
                    DOS<span className="text-neon-cyan">STORE</span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    {currentLang === 'kk' ? 'Ерлер аяқ киімі дүкені' : 'Магазин мужской обуви'}
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-cyan-500/20 text-slate-300">
                    <span>{currentLang === 'kk' ? 'Контакт телефоны' : 'Контактный телефон'}:</span>
                    <strong className="text-white font-semibold">{STORE_INFO.formattedPhone}</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-cyan-500/20 text-slate-300">
                    <span>{currentLang === 'kk' ? 'Жұмыс кестесі' : 'График работы'}:</span>
                    <strong className="text-cyan-400 font-semibold">10:00 - 21:00 ({currentLang === 'kk' ? 'Күнделікті' : 'Ежедневно'})</strong>
                  </div>
                </div>

                <a 
                  href={STORE_INFO.gisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#0b3c48] to-[#0d5060] text-neon-cyan font-bold text-xs border border-cyan-400/30 hover:bg-cyan-500/20 transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{currentLang === 'kk' ? '2GIS Картасында ашу' : 'Открыть на карте 2GIS'}</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
