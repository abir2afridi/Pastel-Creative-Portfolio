import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  
  // Enhanced Navbar State
  const [isVisible, setIsVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Smart Visibility Logic
      // Hide if scrolling down more than 100px and mobile menu is not open
      if (!mobileMenuOpen) {
        if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      
      lastScrollY.current = currentScrollY;
      setScrolled(currentScrollY > 20);

      // Scroll Progress Calculation
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPct = (winScroll / height) * 100;
      setScrollProgress(scrolledPct);

      // Active section detection
      const sections = ['about', 'projects', 'socials', 'contact'];
      let current = ''; 
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if section is roughly in the middle of the viewport
          if (rect.top <= 300 && rect.bottom >= 300) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 100; // Offset for fixed navbar
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'projects' },
    { label: 'Socials', id: 'socials' },
  ];

  return (
    <>
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-4 transition-transform duration-300 pointer-events-none ${
        isVisible ? 'translate-y-0' : '-translate-y-[150%]'
      }`}
    >
      <div className={`relative max-w-6xl mx-auto flex justify-between items-center pointer-events-auto transition-all duration-500 ease-in-out ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] p-3 rounded-2xl mt-2 overflow-hidden' 
          : 'bg-transparent p-2 translate-y-2'
      }`}>
        
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => scrollToSection(e, 'top')}
          className="group relative bg-black text-white border-2 border-black px-4 py-1.5 font-black text-xl shadow-sm hover:scale-105 transition-transform skew-x-[-10deg] overflow-hidden"
        >
          <span className="skew-x-[10deg] inline-block relative z-10 group-hover:text-neo-yellow transition-colors">ALSA.</span>
          <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-x-[10deg]"></div>
          <span className="absolute inset-0 skew-x-[10deg] flex items-center justify-center text-black font-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">ALSA.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-2 items-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a 
                key={item.label}
                href={`#${item.id}`} 
                onClick={(e) => scrollToSection(e, item.id)}
                className={`relative px-5 py-2 font-bold text-sm border-2 transition-all duration-300 rounded-lg overflow-hidden group ${
                  isActive 
                    ? 'bg-black text-white border-black shadow-[2px_2px_0_0_rgba(255,255,255,1)] transform -translate-y-1' 
                    : 'bg-transparent border-transparent hover:border-black hover:bg-neo-yellow hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]'
                }`}
              >
                 <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
          
          <div className="w-px h-6 bg-black/20 mx-2"></div>

          <a 
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className={`relative bg-neo-green border-2 border-black px-6 py-2 font-black text-sm shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all rounded-lg overflow-hidden group ${
                activeSection === 'contact' ? 'ring-2 ring-black ring-offset-2' : ''
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
                LET'S TALK
                <span className="group-hover:rotate-45 transition-transform duration-300">➜</span>
            </span>
            <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 origin-left"></div>
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
             <button 
               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
               className={`relative bg-white border-2 border-black p-2 shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all ${mobileMenuOpen ? 'bg-neo-pink' : ''}`}
             >
                {mobileMenuOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
             </button>
        </div>

        {/* Scroll Progress Bar (Only visible when scrolled card is active) */}
        {scrolled && (
          <div 
            className="absolute bottom-0 left-0 h-1 bg-neo-green transition-all duration-100 ease-out" 
            style={{ width: `${scrollProgress}%` }}
          />
        )}
      </div>
    </nav>

    {/* Mobile Menu Overlay */}
    <div className={`fixed inset-0 bg-neo-yellow z-40 transform transition-transform duration-500 ease-in-out flex flex-col ${
      mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #000 1.5px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center gap-6 p-6">
            {navItems.map((item, idx) => (
                <a 
                key={item.label}
                href={`#${item.id}`} 
                onClick={(e) => scrollToSection(e, item.id)}
                className="text-5xl font-black uppercase text-transparent stroke-black tracking-tight hover:text-black transition-all duration-300 relative group"
                style={{ WebkitTextStroke: '2px black' }}
                >
                    <span className={`absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-neo-pink text-3xl`}>★</span>
                    {item.label}
                    <span className={`absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-neo-blue text-3xl`}>★</span>
                </a>
            ))}

            <div className="w-24 h-1 bg-black rounded-full my-4"></div>

             <a 
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="bg-black text-white border-2 border-black px-8 py-4 font-black text-2xl shadow-[6px_6px_0_0_#FFF] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all uppercase"
            >
                Let's Talk!
            </a>
        </div>

        {/* Mobile Footer */}
        <div className="p-8 border-t-4 border-black bg-white flex justify-center gap-6">
             {SOCIAL_LINKS.map((link, idx) => (
                 <a 
                   key={idx}
                   href={link.url}
                   className="w-12 h-12 flex items-center justify-center border-2 border-black bg-neo-green shadow-[2px_2px_0_0_black] hover:scale-110 transition-transform"
                 >
                    <link.icon size={20} />
                 </a>
             ))}
        </div>
    </div>
    </>
  );
};