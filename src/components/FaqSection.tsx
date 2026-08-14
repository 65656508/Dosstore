import React, { useState } from 'react';
import { Language } from '../types';
import { FAQ_ITEMS, STORE_INFO } from '../data/storeData';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';

interface FaqSectionProps {
  currentLang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ currentLang }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 relative bg-[#051c22]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentLang === 'kk' ? 'СҰРАҚ-ЖАУАП' : 'ВОПРОСЫ И ОТВЕТЫ'}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {currentLang === 'kk' ? (
              <>Жиі қойылатын <span className="text-neon-cyan">Сұрақтар</span> (FAQ)</>
            ) : (
              <>Часто задаваемые <span className="text-neon-cyan">Вопросы</span> (FAQ)</>
            )}
          </h2>

          <p className="font-body text-sm sm:text-base text-slate-300">
            {currentLang === 'kk'
              ? 'Dosstore дүкені, аяқ киімдер, өлшемдер, сапа мен жеткізу бойынша жауаптар.'
              : 'Ответы на популярные вопросы о продукции Dosstore, размерах, качестве и доставке.'}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div 
                key={item.id}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'bg-[#0b3c48] border-2 border-cyan-400/50 shadow-neon-sm' 
                    : 'glass-panel border border-cyan-500/20 hover:border-cyan-500/40'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-heading font-extrabold text-sm sm:text-base text-white focus:outline-none"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-neon-cyan' : 'text-slate-400'}`} />
                    <span>{currentLang === 'kk' ? item.questionKk : item.questionRu}</span>
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform duration-300 ${isOpen ? 'rotate-180 bg-neon-cyan text-black' : 'bg-[#082830] text-slate-300'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm font-body text-slate-200 border-t border-cyan-500/20 leading-relaxed animate-in fade-in duration-200">
                    {currentLang === 'kk' ? item.answerKk : item.answerRu}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Question Helper */}
        <div className="mt-12 p-6 rounded-3xl glass-panel border border-cyan-400/30 text-center space-y-3">
          <p className="text-sm text-slate-300 font-medium">
            {currentLang === 'kk' 
              ? 'Басқа сұрағыңыз бар ма? Менеджерге WhatsApp-та жазыңыз:' 
              : 'Остались вопросы? Напишите нашему менеджеру в WhatsApp:'}
          </p>
          <a
            href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
              currentLang === 'kk' ? 'Сәлеметсіз бе! Менде қосымша сұрақ бар еді.' : 'Здравствуйте! У меня есть вопрос.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{currentLang === 'kk' ? 'WhatsApp-та сұрау' : 'Задать вопрос в WhatsApp'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
