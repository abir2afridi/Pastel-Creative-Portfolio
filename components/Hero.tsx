import React, { useState, useRef } from 'react';
import { ArrowDownRight, Volume2, Waves } from 'lucide-react';
import { Sparkle, Star } from './Decoration';
import { speakText } from '../services/ttsService';

export const Hero: React.FC = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xPct = x / rect.width;
    const yPct = y / rect.height;
    
    const rotateX = (0.5 - yPct) * 30;
    const rotateY = (xPct - 0.5) * 30;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => setIsHovering(true);
  
  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotation({ x: 0, y: 0 });
  };

  const handleVoiceIntro = async () => {
    setIsPlayingAudio(true);
    await speakText("Hi! I'm Alsa Yunita, a creative designer and storyteller based in Indonesia. Welcome to my creative world!");
    setTimeout(() => setIsPlayingAudio(false), 6000);
  };

  return (
    <section className="relative w-full min-h-screen pt-24 pb-48 overflow-hidden flex flex-col justify-center bg-neo-yellow">
      <style>{`
        .text-stroke-black {
          -webkit-text-stroke: 2px black;
        }
        .text-shadow-hard {
          text-shadow: 4px 4px 0px #000;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #000 1.5px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      {/* Floating Decorations */}
      <div className="absolute top-24 left-10 md:left-20 animate-[bounce_3s_infinite] pointer-events-none z-0">
        <Star size={56} className="text-neo-pink rotate-12 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]" />
      </div>
      <div className="absolute bottom-40 right-10 animate-pulse pointer-events-none z-0">
        <Sparkle size={72} className="text-neo-blue drop-shadow-[4px_4px_0_rgba(0,0,0,1)]" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10 relative mt-10 md:mt-0">
        
        {/* Left: Text Content (7 cols) */}
        <div className="md:col-span-7 flex flex-col items-start space-y-6 md:space-y-8">
          
          {/* Status Badge */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-4 py-1.5 shadow-neo-sm transform -rotate-2 hover:rotate-0 transition-transform duration-300 cursor-default">
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse border border-black"></span>
              <span className="font-bold text-sm tracking-wide uppercase">Available for work</span>
            </div>
            
            {/* Voice Introduction Trigger */}
            <button 
              onClick={handleVoiceIntro}
              disabled={isPlayingAudio}
              className={`inline-flex items-center gap-2 bg-neo-pink border-2 border-black px-4 py-1.5 shadow-neo-sm transform rotate-1 hover:rotate-0 transition-all duration-300 ${isPlayingAudio ? 'opacity-80' : 'hover:bg-white active:translate-y-1'}`}
            >
              {isPlayingAudio ? <Waves className="animate-pulse" size={18} /> : <Volume2 size={18} />}
              <span className="font-black text-sm uppercase tracking-wide">
                {isPlayingAudio ? 'Speaking...' : 'Hear My Intro'}
              </span>
            </button>
          </div>
          
          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-black leading-[0.85] tracking-tighter uppercase relative z-10">
            <span className="block text-black hover:text-neo-purple transition-colors duration-300">Creative</span>
            <span className="block text-white text-stroke-black text-shadow-hard">Designer</span>
            <div className="flex items-center gap-2 md:gap-4 mt-1">
              <span className="text-neo-pink text-5xl md:text-7xl font-script transform -rotate-6">&</span> 
              <span className="text-black">Storyteller</span>
            </div>
          </h1>
          
          {/* Subtitle */}
          <div className="relative">
            <p className="text-lg md:text-2xl font-medium max-w-lg leading-relaxed bg-white/80 p-5 border-l-4 border-black backdrop-blur-sm shadow-sm rotate-1 hover:rotate-0 transition-transform duration-300">
              Hi, I'm <span className="font-black bg-neo-green px-2 border border-black -rotate-2 inline-block shadow-[2px_2px_0_0_black]">Alsa Yunita</span>. 
              I craft bold visual identities and engage communities through digital content.
            </p>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-5 pt-4">
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, 'projects')}
              className="group relative bg-black text-white px-8 py-4 font-black text-xl border-2 border-black shadow-neo hover:bg-neo-purple hover:text-black hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-200"
            >
              <span className="flex items-center gap-2">
                SEE MY WORK
                <ArrowDownRight className="w-6 h-6 group-hover:rotate-[-45deg] transition-transform duration-300" />
              </span>
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="px-8 py-4 font-black text-xl bg-white text-black border-2 border-black shadow-neo hover:bg-neo-blue hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-200"
            >
              LETS TALK
            </a>
          </div>
        </div>

        {/* Right: Hero Image (5 cols) - Interactive 3D Tilt */}
        <div 
            className="md:col-span-5 relative flex justify-center md:justify-end mt-8 md:mt-0 perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
          <div className="absolute inset-0 bg-neo-black border-4 border-black rounded-[2rem] transform rotate-6 translate-x-4 translate-y-4 shadow-neo-lg transition-transform duration-500"></div>
          
          <div 
            ref={containerRef}
            className="relative w-80 h-[450px] md:w-[400px] md:h-[500px] bg-white border-4 border-black rounded-[2rem] shadow-neo-lg overflow-hidden z-10 preserve-3d transition-transform duration-100 ease-linear"
            style={{
                transform: isHovering 
                    ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.02)` 
                    : 'rotateX(0deg) rotateY(0deg) rotate(-2deg)'
            }}
          >
             <div className="absolute inset-0 bg-neo-purple mix-blend-multiply opacity-0 hover:opacity-20 transition-opacity z-20 pointer-events-none"></div>
             <img 
               src="https://picsum.photos/600/800?random=hero" 
               alt="Alsa Yunita" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
               style={{ transform: 'translateZ(0px)' }}
             />
             
             <div 
                className="absolute bottom-6 right-6 bg-neo-yellow border-2 border-black px-4 py-2 shadow-neo z-30 transition-transform duration-100"
                style={{ transform: `translateZ(50px) ${isHovering ? 'scale(1.1)' : 'rotate(-12deg)'}` }}
             >
                <span className="font-black text-lg">🇮🇩 INDONESIA</span>
             </div>
          </div>

          <div className="absolute top-10 -left-6 md:-left-12 bg-neo-pink border-2 border-black w-16 h-16 flex items-center justify-center rounded-full shadow-neo rotate-12 animate-[bounce_4s_infinite] z-20 pointer-events-none">
            <span className="text-3xl">✨</span>
          </div>
          
           <div className="absolute bottom-20 -right-4 md:-right-8 bg-white border-2 border-black px-4 py-2 shadow-neo rotate-[8deg] z-20 hover:scale-110 transition-transform cursor-help">
              <span className="font-black text-sm">CONTENT CREATOR</span>
           </div>

        </div>

      </div>

      <div className="absolute bottom-8 -left-2 -right-2 transform rotate-1 z-20 pointer-events-none">
        <div className="bg-neo-black border-y-4 border-black py-3 overflow-hidden whitespace-nowrap shadow-neo-lg">
          <div className="inline-block animate-marquee">
            {[...Array(6)].map((_, i) => (
              <React.Fragment key={i}>
                  <span className="text-white font-black text-2xl md:text-3xl mx-8 uppercase italic tracking-wider">Visual Identity</span>
                  <span className="text-neo-green font-black text-2xl mx-8">★</span>
                  <span className="text-white font-black text-2xl md:text-3xl mx-8 uppercase italic tracking-wider">Social Media</span>
                  <span className="text-neo-pink font-black text-2xl mx-8">★</span>
                  <span className="text-white font-black text-2xl md:text-3xl mx-8 uppercase italic tracking-wider">Art Direction</span>
                  <span className="text-neo-blue font-black text-2xl mx-8">★</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};