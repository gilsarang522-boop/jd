import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import ProcessSection from './components/ProcessSection';
import ClientsSection from './components/ClientsSection';
import VisionSection from './components/VisionSection';
import Footer from './components/Footer';
import { LanguageProvider } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  // Scroll spy to update active section in menu
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'features', 'process', 'clients', 'vision'];
      const scrollPosition = window.scrollY + 300; // Offset

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-jd-dark text-white selection:bg-jd-accent selection:text-black">
      <Navbar activeSection={activeSection} />
      
      <main>
        <div id="hero">
          <HeroSection />
        </div>
        
        <div id="about">
          <AboutSection />
        </div>

        <div id="features">
          <FeaturesSection />
        </div>

        <div id="process">
          <ProcessSection />
        </div>

        <div id="clients">
          <ClientsSection />
        </div>

        <div id="vision">
          <VisionSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;