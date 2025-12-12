import React from 'react';
import { PROJECTS } from '../constants';

export const Projects: React.FC = () => {
  return (
    <section className="w-full bg-neo-blue border-b-4 border-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16 relative">
           <h2 className="text-5xl md:text-7xl font-black text-white text-stroke-black mb-2">SELECTED WORK</h2>
           <div className="inline-block bg-black text-white px-4 py-1 font-bold transform -rotate-2">
              MY FAVORITE PROJECTS
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="bg-white border-4 border-black p-4 shadow-neo-lg hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all group">
               <div className="w-full h-64 border-2 border-black overflow-hidden mb-4 relative">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-neo-yellow border-2 border-black px-2 py-1 text-xs font-bold">
                     {project.category}
                  </div>
               </div>
               
               <div className="flex justify-between items-end">
                  <div>
                     <h3 className="text-2xl font-black uppercase">{project.title}</h3>
                     <p className="text-sm font-medium text-gray-600 mt-1 max-w-[90%]">{project.description}</p>
                  </div>
                  <button className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-neo-pink hover:text-black transition-colors">
                     ↗
                  </button>
               </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <button className="bg-white border-4 border-black px-8 py-3 font-black text-xl shadow-neo hover:bg-neo-green hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
              VIEW ALL PROJECTS
           </button>
        </div>

      </div>
    </section>
  );
};