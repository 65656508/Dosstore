import React from 'react';
import { Language } from '../types';
import { STORE_INFO } from '../data/storeData';
import { DosLogo } from './icons/DosLogo';
import { TwoGisIcon } from './icons/TwoGisIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Phone, MapPin, Clock, Heart } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  return (
    <footer className="bg-[#031116] border-t border-cyan-500/20 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-cyan-500/15">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <DosLogo size={60} showTextLabel={true} />
            <p className="font-body text-xs text-slate-400 leading-relaxed">
              {currentLang === 'kk'
                ? 'Қызылордадағы сәнді ерлер аяқ киімі дүкені. Табиғи былғары, 39-44 өлшемдер, сапалы классика, кроссовкалар мен аксессуарлар.'
                : 'Магазин стильной мужской обуви в Кызылорде. Натуральная кожа, размеры 39-44, классика, кроссовки и аксессуары.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={STORE_INFO.gisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0b3c48] hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors border border-cyan-500/30"
                title="2GIS"
              >
                <TwoGisIcon className="w-5 h-5" />
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0b3c48] hover:bg-pink-600 text-pink-400 hover:text-white transition-colors border border-cyan-500/30"
                title="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>

              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#0b3c48] hover:bg-emerald-500 text-emerald-400 hover:text-black transition-colors border border-cyan-500/30"
                title="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider">
              {currentLang === 'kk' ? 'НАВИГАЦИЯ' : 'НАВИГАЦИЯ'}
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <a href="#about" className="hover:text-neon-cyan transition-colors">
                  {currentLang === 'kk' ? 'Біз туралы' : 'О нас'}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-neon-cyan transition-colors">
                  {currentLang === 'kk' ? '2GIS Пікірлері' : 'Отзывы из 2GIS'}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-neon-cyan transition-colors">
                  {currentLang === 'kk' ? 'Сұрақ-жауап (FAQ)' : 'Вопросы и ответы'}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-neon-cyan transition-colors">
                  {currentLang === 'kk' ? 'Карта мен Локация' : 'Карта и Локация'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider">
              {currentLang === 'kk' ? 'БАЙЛАНЫС' : 'КОНТАКТЫ'}
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
                <span>{currentLang === 'kk' ? STORE_INFO.addressKk : STORE_INFO.addressRu}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-neon-cyan shrink-0" />
                <a href={`tel:${STORE_INFO.phone}`} className="hover:text-neon-cyan font-semibold">
                  {STORE_INFO.formattedPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-neon-cyan shrink-0" />
                <span>10:00 - 21:00 ({currentLang === 'kk' ? 'Күнделікті' : 'Ежедневно'})</span>
              </div>
            </div>
          </div>

          {/* 2GIS / Instagram Direct Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider">
              {currentLang === 'kk' ? 'СІЛТЕМЕЛЕР' : 'ССЫЛКИ'}
            </h4>
            <div className="space-y-2">
              <a
                href={STORE_INFO.gisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#082830] hover:bg-[#0b3c48] border border-emerald-500/30 text-emerald-400 text-xs font-semibold transition-all"
              >
                <TwoGisIcon className="w-4 h-4" />
                <span>Dosstore 2GIS профилі</span>
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#082830] hover:bg-[#0b3c48] border border-pink-500/30 text-pink-400 text-xs font-semibold transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>@dosstore.kyzylorda</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} DOSSTORE Kyzylorda. {currentLang === 'kk' ? 'Барлық құқықтар қорғалған.' : 'Все права защищены.'}
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>{currentLang === 'kk' ? 'Қызылорда қ. арналып жасалған' : 'Сделано для Кызылорды'}</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
