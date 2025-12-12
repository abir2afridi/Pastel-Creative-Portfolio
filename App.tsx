import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SocialStats } from './components/SocialStats';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { AIChat } from './components/AIChat';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';

function App() {
  return (
    <main className="w-full min-h-screen font-sans selection:bg-purple-200">
      <CustomCursor />
      <Navbar />
      <Hero />
      <div id="about"><About /></div>
      <div id="socials"><SocialStats /></div>
      <div id="projects"><Projects /></div>
      <div id="contact"><Contact /></div>
      <AIChat />
    </main>
  );
}

export default App;