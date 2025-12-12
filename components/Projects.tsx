import React, { useState } from 'react';
import { ArrowUpRight, Plus, X, ExternalLink, Tag } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const categories = ['All', 'Event Branding', 'Social Media', 'Video Editing'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section className="w-full bg-neo-blue border-b-4 border-black py-24 px-6 relative overflow-hidden">
       {/* Decorative Blobs */}
       <div className="absolute top-10 right-10 w-64 h-64 bg-neo-pink rounded-full border-4 border-black blur-3xl opacity-30 pointer-events-none"></div>
       <div className="absolute bottom-10 left-10 w-48 h-48 bg-neo-yellow rounded-full border-4 border-black blur-3xl opacity-30 pointer-events-none"></div>

       <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
             <div>
                <h2 className="text-6xl md:text-8xl font-black text-white text-stroke-black leading-[0.85] drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                   Selected <br/> Works
                </h2>
             </div>
             
             {/* Filter Tabs */}
             <div className="flex flex-wrap gap-3">
                {categories.map(cat => (
                   <button 
                     key={cat}
                     onClick={() => setFilter(cat)}
                     className={`px-6 py-2 border-2 border-black font-bold uppercase transition-all duration-300 shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                        filter === cat ? 'bg-black text-white' : 'bg-white text-black hover:bg-neo-yellow'
                     }`}
                   >
                      {cat}
                   </button>
                ))}
             </div>
          </div>

          <div key={filter} className="grid grid-cols-1 md:grid-cols-2 gap-10">
             {filteredProjects.map((project, index) => (
                <div 
                  key={project.id} 
                  className="group cursor-pointer opacity-0 animate-fade-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => setSelectedProject(project)}
                >
                   {/* Card Container */}
                   <div className="relative border-4 border-black bg-white p-2 shadow-neo-lg group-hover:shadow-none group-hover:translate-x-[6px] group-hover:translate-y-[6px] transition-all duration-300">
                      
                      {/* Image Frame */}
                      <div className="aspect-video w-full overflow-hidden border-2 border-black bg-gray-200 relative">
                         <img 
                            src={project.imageUrl} 
                            alt={project.title}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" 
                         />
                         {/* Category Tag */}
                         <div className="absolute top-4 left-4 bg-neo-green border-2 border-black px-3 py-1 font-bold text-xs uppercase shadow-sm rotate-[-2deg] group-hover:rotate-0 transition-transform">
                            {project.category}
                         </div>
                      </div>
                      
                      {/* Content */}
                      <div className="pt-6 pb-2 px-2 flex justify-between items-start">
                         <div>
                            <h3 className="text-3xl font-black uppercase leading-none mb-2 group-hover:text-neo-purple transition-colors">{project.title}</h3>
                            <p className="font-medium text-gray-600 line-clamp-2 leading-tight">{project.description}</p>
                         </div>
                         <div className="bg-black text-white p-3 border-2 border-black group-hover:bg-neo-pink group-hover:text-black transition-colors duration-300 shadow-sm">
                            <ArrowUpRight size={24} strokeWidth={3} className="group-hover:rotate-45 transition-transform" />
                         </div>
                      </div>
                   </div>
                </div>
             ))}
          </div>

          <div className="mt-20 text-center">
             <button 
                onClick={() => setShowConfirm(true)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white border-4 border-black font-black text-xl uppercase shadow-neo hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] hover:bg-neo-pink transition-all"
             >
                <Plus size={24} strokeWidth={3} />
                View Archive
             </button>
          </div>

       </div>

       {/* Project Details Modal */}
       {selectedProject && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
           <div 
             className="bg-white border-4 border-black max-w-5xl w-full shadow-[16px_16px_0_0_rgba(0,0,0,1)] relative flex flex-col md:flex-row max-h-[90vh] overflow-hidden"
             onClick={(e) => e.stopPropagation()}
           >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 bg-neo-pink text-black w-10 h-10 border-2 border-black flex items-center justify-center hover:scale-110 transition-transform shadow-neo-sm"
              >
                <X size={24} strokeWidth={3} />
              </button>

              {/* Image Side */}
              <div className="md:w-3/5 bg-black border-b-4 md:border-b-0 md:border-r-4 border-black relative overflow-hidden group">
                 <img 
                   src={selectedProject.imageUrl} 
                   alt={selectedProject.title} 
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-neo-purple mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none"></div>
                 
                 <div className="absolute bottom-6 left-6 flex gap-2">
                    <div className="bg-neo-yellow border-2 border-black px-4 py-1 font-black text-sm uppercase shadow-neo-sm">
                        {selectedProject.category}
                    </div>
                 </div>
              </div>

              {/* Content Side */}
              <div className="md:w-2/5 p-8 md:p-10 flex flex-col bg-white overflow-y-auto relative">
                 {/* Background pattern */}
                 <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                 
                 <div className="relative z-10">
                     <h3 className="text-4xl md:text-5xl font-black uppercase leading-[0.85] mb-6 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                         {selectedProject.title}
                     </h3>
                     
                     <div className="w-20 h-2 bg-neo-green border-2 border-black mb-8"></div>

                     <div className="flex flex-wrap gap-2 mb-8">
                        <span className="bg-white border-2 border-black px-3 py-1 text-xs font-bold flex items-center gap-2 shadow-sm uppercase">
                           <Tag size={14} /> {selectedProject.category}
                        </span>
                        <span className="bg-white border-2 border-black px-3 py-1 text-xs font-bold flex items-center gap-2 shadow-sm uppercase">
                           Client Project
                        </span>
                     </div>

                     <div className="prose font-medium text-lg leading-relaxed mb-10 text-gray-800">
                        <p>{selectedProject.description}</p>
                        <p className="mt-4">
                            This project involved a comprehensive approach to {selectedProject.category.toLowerCase()}, focusing on delivering high-impact visuals and engagement. 
                            We utilized a mix of modern design principles and strategic storytelling to achieve the desired outcome.
                        </p>
                     </div>

                     <div className="mt-auto space-y-4">
                         <button className="w-full py-4 bg-black text-white font-black text-xl border-2 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none hover:bg-neo-purple hover:text-black transition-all flex items-center justify-center gap-3 uppercase group">
                            View Case Study <ExternalLink size={20} className="group-hover:rotate-45 transition-transform"/>
                         </button>
                         <button 
                            onClick={() => setSelectedProject(null)}
                            className="w-full py-3 bg-white text-black font-bold border-2 border-black hover:bg-gray-100 transition-colors uppercase"
                         >
                            Close Details
                         </button>
                     </div>
                 </div>
              </div>
           </div>
        </div>
       )}

       {/* Custom Modal for Archive (Existing) */}
       {showConfirm && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setShowConfirm(false)}
        >
           <div 
             className="bg-neo-yellow border-4 border-black p-8 max-w-md w-full shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative transform transition-all scale-100 rotate-1"
             onClick={(e) => e.stopPropagation()}
           >
              <button 
                onClick={() => setShowConfirm(false)}
                className="absolute -top-4 -right-4 bg-red-500 text-white w-10 h-10 border-2 border-black flex items-center justify-center hover:scale-110 transition-transform shadow-neo-sm"
              >
                <X size={24} strokeWidth={3} />
              </button>

              <div className="text-center">
                  <div className="text-6xl mb-4">🚧</div>
                  <h3 className="text-3xl font-black mb-4 uppercase text-stroke-black text-white drop-shadow-[2px_2px_0_black]">Coming Soon</h3>
                  <p className="text-xl font-bold mb-8 text-black">
                     I'm currently updating my full archive. Check back later for more awesomeness!
                  </p>
                  
                  <button 
                    onClick={() => setShowConfirm(false)}
                    className="w-full py-3 border-2 border-black bg-white font-black text-lg shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none hover:bg-neo-green transition-all uppercase"
                  >
                    Got it!
                  </button>
              </div>
           </div>
        </div>
      )}
    </section>
  );
};