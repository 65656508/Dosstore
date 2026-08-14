import React, { useRef } from 'react';
import { Language } from '../types';
import { REVIEWS, STORE_INFO } from '../data/storeData';
import { TwoGisIcon } from './icons/TwoGisIcon';
import { Quote, CheckCircle, ExternalLink, Sparkles, MessageSquare, ThumbsUp, ChevronLeft, ChevronRight } from 'lucide-react';

interface ReviewsSectionProps {
  currentLang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ currentLang }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  return (
    <section id="reviews" className="py-20 relative bg-[#04171d] border-t border-cyan-500/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentLang === 'kk' ? '2GIS ПІКІРЛЕРІ' : 'ОТЗЫВЫ ИЗ 2GIS'}</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              {currentLang === 'kk' ? (
                <>Клиенттердің <span className="text-neon-cyan">Нақты Пікірлері</span></>
              ) : (
                <>Реальные <span className="text-neon-cyan">Отзывы Клиентов</span></>
              )}
            </h2>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-extrabold text-sm">
                <TwoGisIcon className="w-4 h-4" />
                <span>2GIS Rating: 4.5 / 5.0</span>
              </div>
              <p className="font-body text-xs sm:text-sm text-slate-300">
                {currentLang === 'kk'
                  ? 'Свайп жасап немесе батырмалармен оңай айналдырыңыз'
                  : 'Свайпайте горизонтально или используйте стрелки'}
              </p>
            </div>
          </div>

          {/* Right Area: Navigation Arrows & 2GIS Link */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={scrollLeft}
              className="p-3 rounded-2xl glass-panel border border-cyan-500/30 text-white hover:text-neon-cyan hover:border-cyan-400 transition-all shadow-neon-sm active:scale-95"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 rounded-2xl glass-panel border border-cyan-500/30 text-white hover:text-neon-cyan hover:border-cyan-400 transition-all shadow-neon-sm active:scale-95"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <a
              href={STORE_INFO.gisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg border border-emerald-400/30 transition-all"
            >
              <TwoGisIcon className="w-4 h-4 text-white" />
              <span>{currentLang === 'kk' ? '2GIS-те оқу' : 'Читать в 2GIS'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal Infinite Swipeable Reviews Track */}
        <div 
          ref={scrollContainerRef}
          className="flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-4 px-1 cursor-grab active:cursor-grabbing select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {REVIEWS.map((rev) => (
            <div 
              key={rev.id}
              className="snap-start shrink-0 w-[300px] sm:w-[350px] glass-panel p-6 rounded-3xl border border-cyan-500/20 flex flex-col justify-between space-y-4 relative overflow-hidden group hover:border-cyan-400/50 transition-all duration-300 shadow-xl"
            >
              <div className="absolute top-4 right-4 text-cyan-500/10 pointer-events-none group-hover:text-cyan-500/20 transition-colors">
                <Quote className="w-16 h-16" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Author Info & Rating Score Badge (NO STAR SVG ICONS USED) */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0b3c48] to-[#082830] border border-cyan-400/30 flex items-center justify-center font-heading font-extrabold text-lg text-neon-cyan shadow-neon-sm">
                      {rev.avatarLetter}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white flex items-center gap-1.5">
                        <span>{rev.author}</span>
                        {rev.isVerified2Gis && (
                          <span className="p-0.5 rounded-full bg-emerald-500/20 text-emerald-400" title="2GIS Расталған пікір">
                            <CheckCircle className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        {currentLang === 'kk' ? rev.dateKk : rev.dateRu}
                      </p>
                    </div>
                  </div>

                  {/* Clean Numeric Score Badge (Strictly NO SVG stars) */}
                  <div className="px-2.5 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-extrabold tracking-tight shrink-0">
                    {rev.score} / 5.0
                  </div>
                </div>

                {/* Comment Text */}
                <p className="font-body text-xs sm:text-sm text-slate-200 leading-relaxed italic min-h-[90px]">
                  "{currentLang === 'kk' ? rev.commentKk : rev.commentRu}"
                </p>
              </div>

              {/* Bottom Tag */}
              <div className="pt-3 border-t border-cyan-500/20 flex items-center justify-between text-[11px] text-slate-400">
                <span className="text-cyan-400 font-medium">
                  {currentLang === 'kk' ? rev.productBoughtKk : rev.productBoughtRu}
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <TwoGisIcon className="w-3.5 h-3.5" />
                  <span>2GIS</span>
                </span>
              </div>
            </div>
          ))}

          {/* Leave a Review Banner Card inside the slider */}
          <div className="snap-start shrink-0 w-[300px] sm:w-[350px] glass-panel p-6 rounded-3xl border border-emerald-500/40 bg-gradient-to-br from-[#082830] to-[#04171d] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 w-fit text-emerald-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-white">
                {currentLang === 'kk' ? 'Сіз де өз пікіріңізді қалдырыңыз!' : 'Оставьте свой отзыв в 2GIS!'}
              </h3>
              <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentLang === 'kk'
                  ? 'DOSSTORE дүкенінен аяқ киім алдыңыз ба? 2GIS сервисінде пікір жазып, біздің дамуымызға үлес қосыңыз!'
                  : 'Приобрели обувь в DOSSTORE? Поделитесь вашим мнением в 2GIS!'}
              </p>
            </div>

            <a
              href={STORE_INFO.gisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg transition-all"
            >
              <TwoGisIcon className="w-4 h-4 text-white" />
              <span>{currentLang === 'kk' ? '2GIS-те пікір қалдыру' : 'Оставить отзыв в 2GIS'}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
