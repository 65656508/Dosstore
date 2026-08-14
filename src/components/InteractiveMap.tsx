import React, { useEffect, useRef } from 'react';
import { Language } from '../types';
import { STORE_INFO } from '../data/storeData';
import { TwoGisIcon } from './icons/TwoGisIcon';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Sparkles, Copy, Check } from 'lucide-react';
import L from 'leaflet';

interface InteractiveMapProps {
  currentLang: Language;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ currentLang }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // avoid re-init

    const coords: [number, number] = [44.840718, 65.502536];

    // Initialize Leaflet Map
    const map = L.map(mapContainerRef.current, {
      center: coords,
      zoom: 16,
      zoomControl: true,
      scrollWheelZoom: false
    });

    mapInstanceRef.current = map;

    // Add CartoDB Dark Matter / OpenStreetMap tiles for ultra-sleek dark map aesthetic matching Dosstore
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19
    }).addTo(map);

    // Standard Classic Location Pin Icon ("обычный как все")
    const customIcon = L.divIcon({
      className: 'custom-location-pin',
      html: `
        <div style="
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.45));
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        ">
          <svg width="38" height="46" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C5.37258 0 0 5.37258 0 12C0 20.25 10.5 28.875 11.375 29.575C11.75 29.875 12.25 29.875 12.625 29.575C13.5 28.875 24 20.25 24 12C24 5.37258 18.6274 0 12 0Z" fill="#E11D48"/>
            <circle cx="12" cy="11" r="5" fill="#FFFFFF"/>
          </svg>
        </div>
      `,
      iconSize: [38, 46],
      iconAnchor: [19, 46]
    });

    const marker = L.marker(coords, { icon: customIcon }).addTo(map);

    const popupContent = `
      <div style="
        font-family: system-ui, sans-serif;
        padding: 4px;
        color: #0f172a;
        max-width: 220px;
      ">
        <strong style="font-size: 14px; font-weight: 800; color: #0b3c48; display: block; margin-bottom: 4px;">
          DOSSTORE KYZYLORDA
        </strong>
        <p style="font-size: 11px; color: #475569; margin-bottom: 8px;">
          ${currentLang === 'kk' ? STORE_INFO.addressKk : STORE_INFO.addressRu}
        </p>
        <a 
          href="${STORE_INFO.gisUrl}" 
          target="_blank" 
          style="
            display: inline-block;
            background: #10b981;
            color: white;
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 700;
            text-decoration: none;
          "
        >
          2GIS Навигатор
        </a>
      </div>
    `;

    marker.bindPopup(popupContent).openPopup();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [currentLang]);

  const copyAddress = () => {
    navigator.clipboard.writeText('44.840718, 65.502536');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="location" className="py-20 relative bg-[#04171d] border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentLang === 'kk' ? 'КАРТА МЕН ОРНАЛАСҚАН ЖЕРІМІЗ' : 'КАРТА И ЛОКАЦИЯ'}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {currentLang === 'kk' ? (
              <>Дүкенге <span className="text-neon-cyan">Қалай Жетуге</span> Болады?</>
            ) : (
              <>Как <span className="text-neon-cyan">Добраться</span> до Магазина?</>
            )}
          </h2>

          <p className="font-body text-sm sm:text-base text-slate-300">
            {currentLang === 'kk'
              ? 'Қызылорда қаласындағы ыңғайлы орналасу. 2GIS навигаторы арқылы тікелей маршрут салыңыз.'
              : 'Удобное расположение в городе Кызылорда. Постройте маршрут через 2GIS навигатор.'}
          </p>
        </div>

        {/* Grid: Info Card + Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Info Panel */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-400/30 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <div className="border-b border-cyan-500/20 pb-4">
                <h3 className="font-heading font-extrabold text-2xl text-white">
                  DOSSTORE KYZYLORDA
                </h3>
                <p className="text-xs text-neon-cyan font-bold tracking-wider mt-1 uppercase">
                  {currentLang === 'kk' ? 'Ерлер аяқ киімі дүкені' : 'Магазин мужской обуви'}
                </p>
              </div>

              {/* Address Row */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    {currentLang === 'kk' ? 'Мекенжайымыз' : 'Наш Адрес'}
                  </div>
                  <div className="text-sm sm:text-base text-white font-bold mt-0.5">
                    {currentLang === 'kk' ? STORE_INFO.addressKk : STORE_INFO.addressRu}
                  </div>
                  
                  {/* Coordinates Badge */}
                  <button
                    onClick={copyAddress}
                    className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#082830] hover:bg-[#0b3c48] border border-cyan-500/20 text-[11px] text-cyan-300 transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-neon-cyan" />}
                    <span>Координата: 44.840718, 65.502536</span>
                  </button>
                </div>
              </div>

              {/* Working Hours Row */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    {currentLang === 'kk' ? 'Жұмыс уақыты' : 'Режим Работы'}
                  </div>
                  <div className="text-sm sm:text-base text-white font-bold mt-0.5">
                    10:00 - 21:00
                  </div>
                  <div className="text-xs text-emerald-400 font-medium">
                    {currentLang === 'kk' ? 'Күнделікті демалыссыз' : 'Ежедневно без выходных'}
                  </div>
                </div>
              </div>

              {/* Phone Row */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#0b3c48] border border-cyan-500/30 text-neon-cyan shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    {currentLang === 'kk' ? 'Байланыс телефоны' : 'Телефон для связи'}
                  </div>
                  <a href={`tel:${STORE_INFO.phone}`} className="text-sm sm:text-base text-white font-bold hover:text-neon-cyan transition-colors mt-0.5 block">
                    {STORE_INFO.formattedPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-cyan-500/20">
              <a
                href={STORE_INFO.gisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg border border-emerald-400/30 transition-all"
              >
                <TwoGisIcon className="w-5 h-5 text-white" />
                <span>{currentLang === 'kk' ? '2GIS арқылы маршрут салу' : 'Построить маршрут в 2GIS'}</span>
              </a>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3 rounded-2xl bg-[#082830] hover:bg-[#0b3c48] text-slate-200 font-bold text-xs border border-cyan-500/30 transition-all"
              >
                <Navigation className="w-4 h-4 text-neon-cyan" />
                <span>{currentLang === 'kk' ? 'Google Maps арқылы ашу' : 'Открыть в Google Maps'}</span>
              </a>
            </div>

          </div>

          {/* Right Interactive Leaflet Map Box */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden glass-panel border border-cyan-400/40 min-h-[420px] relative shadow-2xl">
            <div ref={mapContainerRef} className="w-full h-full min-h-[420px] z-10" />
          </div>

        </div>

      </div>
    </section>
  );
};
