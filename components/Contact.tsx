import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Sparkle } from './Decoration';

export const Contact: React.FC = () => {
  return (
    <section className="w-full bg-neo-purple py-24 px-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="max-w-4xl mx-auto text-center relative z-10 bg-white border-4 border-black p-8 md:p-16 shadow-neo-lg rounded-xl">
         
         <Sparkle className="absolute -top-6 -left-6 text-neo-yellow" size={60} />
         
         <h2 className="text-5xl md:text-7xl font-black mb-6 uppercase">
           Let's Work <br/> Together
         </h2>
         
         <p className="text-lg font-medium mb-10 max-w-lg mx-auto">
           Got a project in mind? I'm currently available for freelance work in branding and content creation.
         </p>

         <a href="mailto:Alsa.yunita@gmail.com" className="inline-block bg-neo-green border-4 border-black px-6 md:px-12 py-4 font-black text-xl md:text-2xl shadow-neo hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] hover:bg-neo-pink transition-all">
            Alsa.yunita@gmail.com
         </a>

         <div className="flex justify-center gap-6 mt-12">
            {SOCIAL_LINKS.map((link, idx) => (
              <a key={idx} href={link.url} className="w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-neo hover:bg-neo-blue hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-black">
                <link.icon size={20} />
              </a>
            ))}
         </div>
         
         <div className="mt-12 pt-8 border-t-2 border-black text-sm font-bold uppercase flex justify-between">
            <span>Indonesia © 2024</span>
            <span>Designed by AI</span>
         </div>
      </div>
    </section>
  );
};