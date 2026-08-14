import React from 'react';
import { Language } from '../types';
import { STORE_INFO } from '../data/storeData';
import { ShieldCheck, Award, HeartHandshake, CheckCircle2, Sparkles, MapPin, Footprints } from 'lucide-react';
import shoesShowcaseImage from '../assets/images/dosstore_shoes_showcase_1784716027338.jpg';

interface AboutSectionProps {
  currentLang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang }) => {
  const highlights = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-neon-cyan" />,
      titleKk: 'Табиғи Былғары & Сапа',
      titleRu: 'Натуральная Кожа и Качество',
      descKk: 'Барлық модельдер премиум табиғи былғарыдан, замшадан және сапалы материалдардан жасалған.',
      descRu: 'Вся обувь выполнена из натуральной кожи, замши и дышащих материалов премиум-класса.'
    },
    {
      icon: <Footprints className="w-6 h-6 text-neon-cyan" />,
      titleKk: 'Ыңғайлы Өлшемдер (39-44)',
      titleRu: 'Удобная Колодка (39-44)',
      descKk: 'Күнделікті киісте аяқты шаршатпайтын ерлерге арналған жайлы колодка және стандартты өлшемдер.',
      descRu: 'Анатомически удобная колодка, обеспечивающая максимальный комфорт при длительной ходьбе.'
    },
    {
      icon: <Award className="w-6 h-6 text-neon-cyan" />,
      titleKk: 'Сәнді Әрі Әртүрлі Стиль',
      titleRu: 'Стильный Ассортимент',
      descKk: 'Ресми классикалық туфлилардан бастап заманауи кроссовкалар мен бәтеңкелерге дейін.',
      descRu: 'От строгого классического стиля до современных трендовых кроссовок и ботинок.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-neon-cyan" />,
      titleKk: 'Ашық Сервис & Кеңес',
      titleRu: 'Честный Сервис',
      descKk: 'Дұрыс өлшем мен стильді таңдауға көмектесеміз. Қызылорда бойынша жылдам киіп көру жеткізуі.',
      descRu: 'Помогаем точно подобрать размер и фасон. Быстрая доставка с примеркой по Кызылорде.'
    }
  ];

  return (
    <section id="about" className="py-20 relative bg-[#04171d]/80 border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentLang === 'kk' ? 'БІЗ ТУРАЛЫ' : 'О НАС'}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {currentLang === 'kk' ? (
              <>
                <span className="text-neon-cyan">DOSSTORE</span> – Қызылордадағы ерлер аяқ киімі дүкені
              </>
            ) : (
              <>
                <span className="text-neon-cyan">DOSSTORE</span> – магазин мужской обуви в Кызылорде
              </>
            )}
          </h2>

          <p className="font-body text-base sm:text-lg text-slate-300 leading-relaxed">
            {currentLang === 'kk' ? (
              <>
                DOSSTORE – заманауи ерлерге арналған сапалы аяқ киімдер дүкені. Біз әрбір ер азаматтың өзін сенімді әрі жайлы сезінуі үшін сәнді, берік және табиғи материалдардан жасалған модельдерді ұсынамыз.
              </>
            ) : (
              <>
                DOSSTORE – магазин качественной мужской обуви. Мы подбираем модели из натуральной кожи с удобной посадкой, чтобы каждый мужчина чувствовал уверенность и комфорт каждый день.
              </>
            )}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-cyan-400/30 p-2 shadow-2xl group">
              <img 
                src={shoesShowcaseImage} 
                alt="Dosstore Men's Shoes Showcase" 
                className="w-full h-[400px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04171d] via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-cyan-400/30 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neon-cyan/20 border border-neon-cyan/40 flex items-center justify-center text-neon-cyan">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-sm text-white">DOSSTORE KYZYLORDA</h4>
                    <p className="text-xs text-slate-300">
                      {currentLang === 'kk' ? STORE_INFO.addressKk : STORE_INFO.addressRu}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Highlights Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl glass-panel-hover border border-cyan-500/20 flex flex-col justify-between space-y-3"
              >
                <div className="p-3 rounded-xl bg-[#0b3c48] border border-cyan-500/30 w-fit shadow-neon-sm">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-1.5">
                    {currentLang === 'kk' ? item.titleKk : item.titleRu}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentLang === 'kk' ? item.descKk : item.descRu}
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-1.5 text-xs text-neon-cyan font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{currentLang === 'kk' ? 'DOSSTORE сапа стандарты' : 'Стандарт качества DOSSTORE'}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
