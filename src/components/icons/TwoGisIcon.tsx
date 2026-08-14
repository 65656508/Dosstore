import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

export const TwoGisIcon: React.FC<IconProps> = ({ className = 'w-6 h-6', size, style }) => {
  const inlineStyle = size ? { width: `${size}px`, height: `${size}px`, ...style } : style;
  return (
    <svg 
      className={className} 
      style={inlineStyle} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Standard 2GIS Green Badge */}
      <rect width="32" height="32" rx="7" fill="#2EBB1B" />
      {/* 2GIS Bold Typography / Icon */}
      <text 
        x="16" 
        y="21.5" 
        textAnchor="middle" 
        fill="#FFFFFF" 
        fontFamily="Arial, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
        fontWeight="900" 
        fontSize="13" 
        letterSpacing="-0.5px"
      >
        2GIS
      </text>
    </svg>
  );
};



