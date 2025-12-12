import React, { useState, useEffect, useRef } from 'react';
import { Instagram, Music, ArrowUpRight } from 'lucide-react';

const AnimatedCounter: React.FC<{ end: number; duration?: number; suffix?: string; decimals?: number }> = ({ 
  end, 
  duration = 2000, 
  suffix = '', 
  decimals = 0 
}) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (easeOutExpo)
      const easeOut = (x: number): number => {
        return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
      };

      const currentCount = easeOut(percentage) * end;
      setCount(currentCount);

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <span ref={countRef}>
      {count.toFixed(decimals)}{suffix}
    </span>
  );
};

export const SocialStats: React.FC = () => {
  return (
    <section className="w-full bg-neo-green border-b-4 border-black py-24 px-6 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
           <div className="flex-1">
              <div className="inline-block bg-white border-2 border-black px-4 py-1 font-black text-sm mb-4 shadow-neo-sm -rotate-2">
                 GROWING COMMUNITY
              </div>
              <h2 className="text-6xl md:text-8xl font-black leading-[0.9] uppercase">
                 Lets Get <br/>
                 <span className="text-white text-stroke-black">Social</span>
              </h2>
           </div>
           <div className="flex-1 md:text-xl font-medium border-l-4 border-black pl-6 py-2 bg-white/50 backdrop-blur-sm shadow-neo rotate-1 hover:rotate-0 transition-transform">
              <p>
                 I share design tips, day-in-the-life vlogs, and behind-the-scenes content. 
                 Join the movement and let's create something viral together!
              </p>
           </div>
        </div>

        {/* Stats / Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* TikTok Card */}
            <a href="#" className="group relative bg-black p-1 hover:-translate-y-2 transition-transform duration-300">
               <div className="absolute inset-0 bg-neo-pink translate-x-2 translate-y-2 border-2 border-black"></div>
               <div className="relative bg-white border-2 border-black p-8 h-full flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Music size={120} />
                  </div>
                  
                  <div className="flex items-center gap-4 mb-8">
                     <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center border-2 border-black shadow-sm group-hover:scale-110 transition-transform">
                        <Music size={32} />
                     </div>
                     <div>
                        <h3 className="font-black text-3xl">TikTok</h3>
                        <span className="font-bold bg-neo-pink px-2 border border-black text-xs shadow-sm">@chachhaa9_</span>
                     </div>
                  </div>

                  <div className="flex justify-between items-end border-t-2 border-black pt-6">
                      <div>
                         <div className="text-4xl font-black tabular-nums">
                            <AnimatedCounter end={85.2} suffix="K" decimals={1} />
                         </div>
                         <div className="text-sm font-bold uppercase text-gray-500">Followers</div>
                      </div>
                      <div className="w-12 h-12 bg-neo-yellow border-2 border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors shadow-neo-sm">
                         <ArrowUpRight size={24} strokeWidth={3} />
                      </div>
                  </div>
               </div>
            </a>

            {/* Instagram Card */}
            <a href="#" className="group relative bg-black p-1 hover:-translate-y-2 transition-transform duration-300">
               <div className="absolute inset-0 bg-neo-purple translate-x-2 translate-y-2 border-2 border-black"></div>
               <div className="relative bg-white border-2 border-black p-8 h-full flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Instagram size={120} />
                  </div>
                  
                  <div className="flex items-center gap-4 mb-8">
                     <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center border-2 border-black shadow-sm group-hover:scale-110 transition-transform">
                        <Instagram size={32} />
                     </div>
                     <div>
                        <h3 className="font-black text-3xl">Instagram</h3>
                        <span className="font-bold bg-neo-purple px-2 border border-black text-xs shadow-sm">@alsaayp_</span>
                     </div>
                  </div>

                  <div className="flex justify-between items-end border-t-2 border-black pt-6">
                      <div>
                         <div className="text-4xl font-black tabular-nums">
                            <AnimatedCounter end={12.4} suffix="K" decimals={1} />
                         </div>
                         <div className="text-sm font-bold uppercase text-gray-500">Followers</div>
                      </div>
                      <div className="w-12 h-12 bg-neo-yellow border-2 border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors shadow-neo-sm">
                         <ArrowUpRight size={24} strokeWidth={3} />
                      </div>
                  </div>
               </div>
            </a>

        </div>

        {/* Marquee within section */}
        <div className="mt-16 bg-neo-yellow border-4 border-black py-4 rotate-1 hover:rotate-0 transition-transform shadow-neo-lg overflow-hidden">
             <div className="animate-marquee whitespace-nowrap flex gap-8">
                {[...Array(10)].map((_, i) => (
                   <div key={i} className="flex items-center gap-8 font-black text-xl md:text-3xl uppercase tracking-tighter">
                      <span>Viral Content</span>
                      <span className="text-neo-pink">★</span>
                      <span>Design Tips</span>
                      <span className="text-neo-blue">★</span>
                      <span>Daily Vlogs</span>
                      <span className="text-neo-purple">★</span>
                   </div>
                ))}
             </div>
        </div>

      </div>
    </section>
  );
};