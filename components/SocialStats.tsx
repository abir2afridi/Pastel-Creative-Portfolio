import React from 'react';
import { Sparkle } from './Decoration';

export const SocialStats: React.FC = () => {
  return (
    <section className="w-full bg-neo-green border-b-4 border-black py-20 px-6 overflow-hidden">
       <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          
          <div className="md:w-1/2 relative z-10">
             <div className="inline-block bg-white border-2 border-black px-3 py-1 font-bold text-xs mb-4">
                MY PLATFORMS
             </div>
             <h2 className="text-5xl md:text-7xl font-black mb-6 leading-none">
                LETS GET <br/> SOCIAL
             </h2>
             <p className="text-lg font-medium mb-8 bg-white/50 p-4 border-l-4 border-black">
                I share design tips, day-in-the-life vlogs, and behind-the-scenes content. 
                My community is growing every day!
             </p>

             <div className="flex flex-col gap-4">
                <a href="#" className="flex items-center justify-between bg-white border-2 border-black p-4 shadow-neo hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all group">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold text-xl rounded-full">Tk</div>
                      <div>
                         <div className="font-black text-xl">TikTok</div>
                         <div className="text-xs font-bold text-gray-500 group-hover:text-black">@chachhaa9_</div>
                      </div>
                   </div>
                   <div className="font-black text-2xl">↗</div>
                </a>
                
                <a href="#" className="flex items-center justify-between bg-white border-2 border-black p-4 shadow-neo hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all group">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-neo-purple text-black border border-black flex items-center justify-center font-bold text-xl rounded-full">Ig</div>
                      <div>
                         <div className="font-black text-xl">Instagram</div>
                         <div className="text-xs font-bold text-gray-500 group-hover:text-black">@alsaayp_</div>
                      </div>
                   </div>
                   <div className="font-black text-2xl">↗</div>
                </a>
             </div>
          </div>

          {/* Mockups */}
          <div className="md:w-1/2 relative flex justify-center">
             <div className="relative w-64 h-[500px] bg-white border-4 border-black rounded-[3rem] shadow-neo-lg z-10 rotate-[-3deg]">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-xl z-20"></div>
                <img src="https://picsum.photos/300/600?random=social1" className="w-full h-full object-cover rounded-[2.6rem] border-4 border-white" />
                
                {/* Float elements */}
                <div className="absolute top-20 -right-12 bg-neo-pink border-2 border-black px-4 py-2 font-bold shadow-neo rotate-12">
                   10.5K+ Followers
                </div>
                <div className="absolute bottom-32 -left-12 bg-neo-yellow border-2 border-black px-4 py-2 font-bold shadow-neo -rotate-12">
                   Viral Content ⚡️
                </div>
             </div>
             
             <Sparkle className="absolute top-0 right-10 text-black" size={40} />
          </div>

       </div>
    </section>
  );
};