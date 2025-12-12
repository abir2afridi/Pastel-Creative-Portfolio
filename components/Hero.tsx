import React from 'react';
import { Sparkle } from './Decoration';

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full pt-32 pb-12 overflow-hidden flex flex-col items-center">
      
      <div className="max-w-6xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left: Text */}
        <div className="text-left space-y-6">
          <div className="inline-block bg-neo-pink border-2 border-black px-4 py-1 font-bold text-sm shadow-neo-sm rotate-[-2deg]">
            👋 Welcome to my portfolio!
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tight">
            I DESIGN <br/>
            <span className="text-white text-stroke-black">BRANDS</span> & <br/>
            CREATE <br/>
            <span className="text-neo-blue">CONTENT</span>
          </h1>
          
          <p className="text-lg md:text-xl font-medium max-w-md border-l-4 border-black pl-4">
            Hi, I'm <span className="font-bold bg-neo-green px-1">Alsa Yunita</span>. 
            I transform ideas into visual stories for brands and share my creative journey on TikTok.
          </p>
          
          <div className="flex gap-4 pt-4">
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, 'projects')}
              className="bg-neo-black text-white border-2 border-black px-8 py-3 font-bold text-lg shadow-neo hover:bg-white hover:text-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              See My Work
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="bg-white text-black border-2 border-black px-8 py-3 font-bold text-lg shadow-neo hover:bg-neo-purple hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right: Image */}
        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-72 h-80 md:w-96 md:h-[500px] bg-white border-4 border-black shadow-neo-lg rotate-3 group hover:rotate-0 transition-transform duration-500">
             <img 
               src="https://picsum.photos/500/700?random=alsa" 
               alt="Alsa Yunita" 
               className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
             />
             <div className="absolute -bottom-6 -left-6 bg-neo-yellow border-2 border-black p-4 shadow-neo flex flex-col items-center rotate-[-6deg]">
                <span className="font-black text-2xl">2+</span>
                <span className="text-xs font-bold uppercase">Years Exp.</span>
             </div>
             
             <Sparkle className="absolute -top-8 -right-8 text-neo-blue" size={48} />
          </div>
        </div>

      </div>

      {/* Marquee */}
      <div className="w-full bg-neo-black border-y-4 border-black mt-24 py-3 overflow-hidden whitespace-nowrap relative">
        <div className="inline-block animate-marquee">
          <span className="text-white font-black text-2xl mx-8">GRAPHIC DESIGNER</span>
          <span className="text-neo-pink font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">CONTENT CREATOR</span>
          <span className="text-neo-green font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">PUBLIC RELATIONS</span>
          <span className="text-neo-blue font-black text-2xl mx-8">✦</span>
           <span className="text-white font-black text-2xl mx-8">GRAPHIC DESIGNER</span>
          <span className="text-neo-pink font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">CONTENT CREATOR</span>
          <span className="text-neo-green font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">PUBLIC RELATIONS</span>
          <span className="text-neo-blue font-black text-2xl mx-8">✦</span>
        </div>
        <div className="absolute top-3 inline-block animate-marquee2">
           <span className="text-white font-black text-2xl mx-8">GRAPHIC DESIGNER</span>
          <span className="text-neo-pink font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">CONTENT CREATOR</span>
          <span className="text-neo-green font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">PUBLIC RELATIONS</span>
          <span className="text-neo-blue font-black text-2xl mx-8">✦</span>
           <span className="text-white font-black text-2xl mx-8">GRAPHIC DESIGNER</span>
          <span className="text-neo-pink font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">CONTENT CREATOR</span>
          <span className="text-neo-green font-black text-2xl mx-8">✦</span>
          <span className="text-white font-black text-2xl mx-8">PUBLIC RELATIONS</span>
          <span className="text-neo-blue font-black text-2xl mx-8">✦</span>
        </div>
      </div>
    </section>
  );
};