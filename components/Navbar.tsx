import React from 'react';

export const Navbar: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'projects' },
    { label: 'Socials', id: 'socials' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pointer-events-none">
      <div className="max-w-6xl mx-auto flex justify-between items-center pointer-events-auto">
        
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, 'top')}
          className="bg-white border-2 border-black px-4 py-2 font-black text-xl shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
        >
          ALSA.
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-4">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={`#${item.id}`} 
              onClick={(e) => scrollToSection(e, item.id)}
              className="bg-white border-2 border-black px-4 py-2 font-bold text-sm shadow-neo hover:bg-neo-blue hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Icon (Placeholder for simplicity) */}
        <div className="md:hidden">
             <a 
               href="#contact" 
               onClick={(e) => scrollToSection(e, 'contact')}
               className="bg-neo-black text-white border-2 border-black px-4 py-2 font-bold text-sm shadow-neo"
             >
                Let's Talk
             </a>
        </div>
      </div>
    </nav>
  );
};