import React from 'react';
import logoBadgeImg from '../../assets/images/dosstore_logo_badge_1784718320901.jpg';

interface DosLogoProps {
  className?: string;
  size?: number;
  showTextLabel?: boolean;
}

export const DosLogo: React.FC<DosLogoProps> = ({ className = '', size = 56, showTextLabel = false }) => {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none min-w-0 ${className}`}>
      <div 
        className="relative rounded-full flex items-center justify-center shrink-0 shadow-brand-glow transition-transform duration-300 hover:scale-105 overflow-hidden border-2 border-cyan-400/40 w-11 h-11 sm:w-14 sm:h-14"
        style={size ? { maxWidth: `${size}px`, maxHeight: `${size}px` } : {}}
      >
        <img 
          src={logoBadgeImg} 
          alt="Dosstore Logo" 
          className="w-full h-full object-cover rounded-full" 
          referrerPolicy="no-referrer"
        />
      </div>

      {showTextLabel && (
        <div className="flex flex-col min-w-0 leading-tight">
          <span className="font-heading font-extrabold text-base sm:text-xl text-white tracking-wider flex items-center gap-1">
            DOS<span className="text-neon-cyan">STORE</span>
          </span>
          <span className="text-[9px] sm:text-[11px] text-slate-300 font-bold tracking-widest uppercase truncate">
            KYZYLORDA
          </span>
        </div>
      )}
    </div>
  );
};


