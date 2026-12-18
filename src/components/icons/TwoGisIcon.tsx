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
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M12 2C7.58172 2 4 5.58172 4 10C4 15.25 10.6 21.15 11.42 21.86C11.75 22.15 12.25 22.15 12.58 21.86C13.4 21.15 20 15.25 20 10C20 5.58172 16.4183 2 12 2ZM12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10C15 11.6569 13.6569 13 12 13Z" 
        fill="currentColor" 
      />
    </svg>
  );
};



