import React, { useState } from 'react';
import { Language } from '../types';
import { STORE_INFO } from '../data/storeData';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { X, MessageSquare, Sparkles, Send } from 'lucide-react';

interface FloatingWhatsAppProps {
  currentLang: Language;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ currentLang }) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickPrompts = [
    {
      kk: 'Сәлеметсіз бе! Аяқ киімдердің өлшемдері мен бағасын білгім келеді',
      ru: 'Здравствуйте! Хочу узнать наличие размеров и цены на обувь'
    },
    {
      kk: 'Қызылорда бойынша жеткізу және киіп көру қалай болады?',
      ru: 'Как работает доставка с примеркой по Кызылорде?'
    },
    {
      kk: 'Желтоқсан 32 мекенжайындағы дүкенге қалай жетуге болады?',
      ru: 'Как доехать до магазина на Желтоксан, 32?'
    },
    {
      kk: '1+1 акциясы немесе жеңілдіктер бар ма?',
      ru: 'Есть ли скидки или акции 1+1?'
    }
  ];

  const handleOpenChat = (msg?: string) => {
    const text = msg || (currentLang === 'kk' ? 'Сәлеметсіз бе! DOSSTORE ерлер аяқ киімі дүкені бойынша сұрағым бар.' : 'Здравствуйте! У меня вопрос по мужской обуви в магазине DOSSTORE.');
    const url = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto">
      
      {/* Expanded Quick Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 glass-panel border-2 border-emerald-500/50 rounded-3xl p-5 shadow-2xl animate-in slide-in-from-bottom duration-300 relative overflow-hidden bg-[#041d24]">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-black">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-xs text-white">DOSSTORE WHATSAPP</h4>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>{currentLang === 'kk' ? 'Онлайн • Жылдам жауап' : 'Онлайн • Быстрый ответ'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 space-y-2">
            <p className="text-xs text-slate-300 font-medium">
              {currentLang === 'kk' ? 'Сәлеметсіз бе! Сізге қалай көмектесе аламыз?' : 'Здравствуйте! Чем можем вам помочь?'}
            </p>

            <div className="space-y-1.5 pt-1">
              {quickPrompts.map((p, idx) => {
                const promptText = currentLang === 'kk' ? p.kk : p.ru;
                return (
                  <button
                    key={idx}
                    onClick={() => handleOpenChat(promptText)}
                    className="w-full text-left p-2.5 rounded-xl bg-[#082830] hover:bg-emerald-600 hover:text-black border border-emerald-500/30 text-xs text-slate-200 font-medium transition-all duration-200 flex items-center justify-between group"
                  >
                    <span>{promptText}</span>
                    <Send className="w-3.5 h-3.5 text-emerald-400 group-hover:text-black shrink-0 ml-2" />
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => handleOpenChat()}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-black" />
            <span>{currentLang === 'kk' ? 'Тікелей чатты бастау' : 'Открыть чат в WhatsApp'}</span>
          </button>
        </div>
      )}

      {/* Main Floating Button */}
      <div className="relative group">
        
        {/* Pulsing Outer Glow */}
        <div className="absolute -inset-1 rounded-full bg-emerald-500/50 blur-md group-hover:bg-emerald-400/80 transition-all duration-300 animate-pulse" />

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black flex items-center justify-center shadow-2xl transition-transform duration-300 transform group-hover:scale-110 active:scale-95 border-2 border-white/20"
          aria-label="WhatsApp Contact"
        >
          {isOpen ? (
            <X className="w-7 h-7 text-black" />
          ) : (
            <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9 text-black" />
          )}

          {/* Unread Badge */}
          {!isOpen && (
            <span className="absolute top-0 right-0 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-300 text-[10px] font-black text-black items-center justify-center">1</span>
            </span>
          )}
        </button>

      </div>

    </div>
  );
};
