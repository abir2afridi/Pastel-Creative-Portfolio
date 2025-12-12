import React from 'react';

interface StarProps {
  className?: string;
  color?: string;
  size?: number;
}

export const Star: React.FC<StarProps> = ({ className = "", color = "white", size = 24 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill={color} 
      className={`absolute animate-pulse ${className}`}
      style={{ animationDuration: `${Math.random() * 2 + 2}s` }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  );
};

export const Sparkle: React.FC<StarProps> = ({ className = "", color = "white", size = 16 }) => {
  return (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none"
        stroke={color}
        strokeWidth="2"
        className={`absolute ${className}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
      </svg>
  );
}