import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Award, Heart, Star as StarIcon } from 'lucide-react';
import { SKILLS } from '../constants';
import { Sparkle, Star } from './Decoration';

export const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-neo-pink border-b-4 border-black py-20 px-6 relative overflow-hidden">
      <style>{`
        .text-stroke-black {
          -webkit-text-stroke: 2px black;
        }
      `}</style>
      
      {/* Background decoration */}
      <div className="absolute top-10 right-10 opacity-50 pointer-events-none animate-pulse">
         <Star size={48} color="black" />
      </div>
      <div className="absolute bottom-20 left-10 opacity-30 pointer-events-none">
         <div className="w-32 h-32 bg-neo-yellow rounded-full blur-xl"></div>
      </div>

      <div className={`max-w-6xl mx-auto relative z-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        
        {/* Header */}
        <div className="mb-12 flex items-center gap-4 relative inline-block">
           <div className="absolute -top-6 -right-8 transform rotate-12 z-20">
              <span className="bg-neo-yellow border-2 border-black px-3 py-1 text-xs font-black shadow-neo-sm">GET TO KNOW ME</span>
           </div>
           <div className="w-4 h-4 bg-black"></div>
           <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white text-stroke-black drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
           
           {/* 1. Profile Photo (5 Cols) */}
           <div className="col-span-1 md:col-span-5 relative group">
              <div className="bg-white border-4 border-black h-full min-h-[400px] rounded-2xl shadow-neo-lg overflow-hidden relative rotate-[-2deg] group-hover:rotate-0 transition-transform duration-300">
                  <img 
                    src="https://picsum.photos/600/800?random=about" 
                    alt="Alsa Yunita Profile" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  {/* Overlay Sticker */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 border-2 border-black p-3 backdrop-blur-sm">
                      <div className="flex justify-between items-center">
                          <span className="font-black text-sm uppercase">Alsa Yunita</span>
                          <span className="text-[10px] font-bold bg-neo-green px-2 py-0.5 border border-black rounded-full uppercase">Open to Work</span>
                      </div>
                  </div>
              </div>
              <Sparkle className="absolute -top-6 -left-6 text-neo-blue z-20" size={50} />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-neo-purple border-2 border-black rounded-full flex items-center justify-center font-black text-xl animate-bounce shadow-neo">
                 HI!
              </div>
           </div>

           {/* 2. Main Bio & Details (7 Cols) */}
           <div className="col-span-1 md:col-span-7 flex flex-col gap-6">
              
              {/* Bio Card */}
              <div className="bg-white border-4 border-black shadow-neo-lg p-6 md:p-8 rounded-2xl relative flex-1">
                  <Star className="absolute -right-3 -top-3 text-neo-yellow rotate-12" size={32} />
                  
                  <h3 className="text-3xl md:text-4xl font-black mb-4 leading-none uppercase">
                    Visual Storyteller & <br/>
                    <span className="text-white bg-black px-2 inline-block transform -skew-x-6 mt-1">Strategic Thinker</span>
                  </h3>
                  
                  <p className="text-lg font-medium text-gray-800 leading-relaxed mb-6">
                     Hi! I'm <span className="font-black bg-neo-green px-1 border border-black transform inline-block -rotate-1">Alsa</span>. 
                     I blend creative design with strategic communication to help brands find their voice. 
                     Currently making waves as a Marketing Communication Officer at the <span className="font-bold border-b-2 border-neo-purple">ASEAN Youth Organization</span>.
                  </p>

                  <div className="flex flex-wrap gap-3">
                     <div className="bg-neo-blue border-2 border-black px-3 py-1.5 font-bold text-sm shadow-neo-sm flex items-center gap-2 rounded-lg hover:scale-105 transition-transform">
                        <Heart size={16} fill="black" className="text-neo-pink" /> 
                        Design Enthusiast
                     </div>
                     <div className="bg-neo-green border-2 border-black px-3 py-1.5 font-bold text-sm shadow-neo-sm flex items-center gap-2 rounded-lg hover:scale-105 transition-transform">
                        <StarIcon size={16} fill="black" className="text-neo-yellow" /> 
                        Content Creator
                     </div>
                  </div>
              </div>

              {/* Experience / Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {/* Experience */}
                 <div className="bg-neo-yellow border-4 border-black shadow-neo p-5 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-black">
                       <Briefcase size={20} />
                       <h4 className="font-black uppercase text-lg">Experience</h4>
                    </div>
                    <ul className="space-y-3 text-sm font-bold">
                       <li className="flex items-start gap-2">
                          <span className="mt-1.5 w-2 h-2 bg-black rounded-full shrink-0"></span>
                          <span className="leading-tight">MarComm @ ASEAN Youth Org</span>
                       </li>
                       <li className="flex items-start gap-2">
                          <span className="mt-1.5 w-2 h-2 bg-black rounded-full shrink-0"></span>
                          <span className="leading-tight">Freelance Graphic Designer</span>
                       </li>
                       <li className="flex items-start gap-2">
                          <span className="mt-1.5 w-2 h-2 bg-black rounded-full shrink-0"></span>
                          <span className="leading-tight">Social Media Manager</span>
                       </li>
                    </ul>
                 </div>

                 {/* Toolkit */}
                 <div className="bg-neo-purple border-4 border-black shadow-neo p-5 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                     <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-black">
                       <Award size={20} />
                       <h4 className="font-black uppercase text-lg">Toolkit</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {SKILLS.map((skill, idx) => (
                          <span key={idx} className="bg-white border-2 border-black px-2 py-1 text-xs font-black uppercase hover:bg-black hover:text-white transition-colors cursor-default rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                             {skill.name}
                          </span>
                       ))}
                       <span className="bg-white border-2 border-black px-2 py-1 text-xs font-black uppercase rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)]">+ More</span>
                    </div>
                 </div>
              </div>

           </div>
           
        </div>
      </div>
    </section>
  );
};