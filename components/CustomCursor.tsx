import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      
      const target = e.target as HTMLElement;
      // Check if hovering over clickable elements
      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' ||
        target.closest('a') !== null ||
        target.closest('button') !== null;
        
      setIsPointer(isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  // Hide default cursor on desktop
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @media (pointer: fine) {
        body { cursor: none; }
        a, button, [role="button"] { cursor: none; }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[10000] hidden md:block">
      {/* Main Cursor Dot */}
      <div 
        className="absolute w-3 h-3 bg-black rounded-full transform -translate-x-1/2 -translate-y-1/2 mix-blend-exclusion"
        style={{ left: position.x, top: position.y }}
      />
      
      {/* Trailing Follower */}
      <div 
        className={`absolute border-2 border-black rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out flex items-center justify-center ${
            isPointer ? 'w-12 h-12 bg-neo-pink/30 scale-125 border-neo-pink' : 'w-8 h-8 opacity-50'
        }`}
        style={{ left: position.x, top: position.y }}
      >
        {isPointer && (
            <div className="w-1 h-1 bg-black rounded-full animate-ping"></div>
        )}
      </div>
    </div>
  );
};