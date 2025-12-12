import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Sparkle, Star } from './Decoration';
import { Copy, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("Alsa.yunita@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full bg-neo-purple pt-24 pb-12 px-6 relative overflow-hidden flex flex-col items-center">
      
      {/* Background Tape Effect */}
      <div className="absolute top-20 -left-10 -right-10 h-24 bg-neo-yellow border-y-4 border-black transform -rotate-3 z-0 flex items-center overflow-hidden opacity-50">
        <div className="animate-marquee2 whitespace-nowrap font-black text-4xl text-black/20">
           LET'S CREATE SOMETHING AMAZING • LET'S CREATE SOMETHING AMAZING • LET'S CREATE SOMETHING AMAZING •
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
         
         {/* Badge */}
         <div className="inline-block bg-black text-white px-6 py-2 rounded-full border-2 border-white mb-8 shadow-neo-lg animate-bounce">
            <span className="font-bold tracking-widest uppercase">Open for Opportunities</span>
         </div>

         <h2 className="text-6xl md:text-8xl font-black mb-8 uppercase leading-none text-white text-stroke-black drop-shadow-[6px_6px_0_rgba(0,0,0,1)]">
           Let's Work <br/> <span className="text-neo-green">Together</span>
         </h2>
         
         <p className="text-xl md:text-2xl font-medium mb-12 max-w-xl mx-auto bg-white border-2 border-black p-6 shadow-neo rotate-1">
           Have a project in mind? I'm currently available for freelance work in branding, social media, and content creation.
         </p>

         <button 
           onClick={handleCopyEmail}
           className="group relative inline-flex items-center justify-center gap-3 bg-neo-green border-4 border-black px-8 md:px-12 py-5 font-black text-xl md:text-3xl shadow-neo-lg hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] hover:bg-white transition-all duration-300 w-full md:w-auto"
         >
            <span className="break-all">{copied ? "COPIED TO CLIPBOARD!" : "Alsa.yunita@gmail.com"}</span>
            <div className={`bg-black text-white rounded-full w-10 h-10 flex items-center justify-center text-sm transition-all duration-300 ${copied ? 'bg-green-500 scale-110' : 'group-hover:bg-neo-pink group-hover:text-black'}`}>
               {copied ? <Check size={20} /> : <Copy size={20} />}
            </div>
            
            {/* Pop-up Confetti on Copy (CSS Only) */}
            {copied && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 animate-bounce">
                   <div className="bg-black text-white text-xs px-2 py-1 font-bold border-2 border-neo-yellow">SAVED!</div>
                </div>
            )}
         </button>
         
         <p className="mt-4 font-bold text-sm uppercase opacity-60">Click to copy email</p>

         <div className="grid grid-cols-2 md:flex justify-center gap-4 md:gap-6 mt-16 w-full max-w-2xl">
            {SOCIAL_LINKS.map((link, idx) => (
              <a 
                key={idx} 
                href={link.url} 
                className="flex items-center justify-center gap-2 bg-white border-2 border-black p-4 shadow-neo hover:bg-neo-blue hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-black group"
              >
                <link.icon size={24} className="group-hover:scale-110 transition-transform"/>
                <span className="font-bold uppercase hidden md:inline">{link.platform}</span>
              </a>
            ))}
         </div>
      </div>

      {/* Footer Strip */}
      <div className="w-full mt-24 pt-8 border-t-4 border-black flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-bold uppercase tracking-wider bg-white/10 backdrop-blur-sm p-4 rounded-xl">
          <div className="flex items-center gap-2">
             <Star size={16} className="text-black animate-spin-slow" />
             <span>Indonesia © 2024</span>
          </div>
          <div className="flex items-center gap-6">
             <a href="#" className="hover:text-white hover:bg-black px-2 transition-colors">Styleguide</a>
             <a href="#" className="hover:text-white hover:bg-black px-2 transition-colors">License</a>
          </div>
          <div className="flex items-center gap-2">
             <span>Designed with</span>
             <Sparkle size={16} className="text-red-500 fill-red-500" />
             <span>by AI</span>
          </div>
      </div>
    </section>
  );
};