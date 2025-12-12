import React from 'react';
import { SKILLS } from '../constants';

export const About: React.FC = () => {
  return (
    <section className="w-full bg-neo-pink border-b-4 border-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12 flex items-center gap-4">
           <div className="w-4 h-4 bg-black"></div>
           <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">About Me</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
           
           {/* Bio Card */}
           <div className="col-span-1 md:col-span-8 bg-white border-4 border-black shadow-neo-lg p-8 rounded-xl relative">
              <div className="absolute -top-4 -right-2 bg-neo-yellow border-2 border-black px-3 py-1 font-bold text-xs rotate-3">
                 WHO AM I?
              </div>
              <p className="text-lg md:text-xl font-medium leading-relaxed">
                 Hi everyone! I'm <span className="bg-neo-purple px-1 border border-black">Alsa</span>, a creative based in Indonesia.
                 <br/><br/>
                 I specialize in <span className="underline decoration-4 decoration-neo-green">Social Media Management</span> and visual identity. 
                 Currently, I'm active as a Marketing Communication Officer at the ASEAN Youth Organization (South Korea Chapter), 
                 where I blend my passion for design with strategic communication.
              </p>
           </div>

           {/* Skills Card */}
           <div className="col-span-1 md:col-span-4 bg-neo-blue border-4 border-black shadow-neo-lg p-8 rounded-xl flex flex-col justify-center">
              <h3 className="font-black text-2xl mb-6 text-center border-b-2 border-black pb-2">TOOLKIT</h3>
              <div className="grid grid-cols-2 gap-4">
                 {SKILLS.map((skill, idx) => (
                    <div key={idx} className="bg-white border-2 border-black p-3 text-center shadow-neo-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-default">
                       <div className="text-2xl mb-1">{skill.icon}</div>
                       <div className="font-bold text-sm uppercase">{skill.name}</div>
                    </div>
                 ))}
              </div>
           </div>
           
        </div>
      </div>
    </section>
  );
};