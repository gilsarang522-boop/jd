import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { id: 'hero', label: t('nav.home') },
    { id: 'about', label: t('nav.about') },
    { id: 'features', label: t('nav.technology') },
    { id: 'process', label: t('nav.process') },
    { id: 'vision', label: t('nav.vision') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ko' ? 'en' : 'ko');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-jd-dark/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => scrollToSection('hero')}
        >
          <div className="bg-jd-primary p-2 rounded-lg group-hover:bg-jd-accent transition-colors">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tighter">JD TECH</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium transition-all relative px-2 py-1 hover:text-jd-accent ${
                activeSection === item.id ? 'text-jd-accent' : 'text-gray-300'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-jd-accent"
                />
              )}
            </button>
          ))}
          
          <div className="w-px h-6 bg-white/20 mx-2"></div>

          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{language === 'ko' ? 'EN' : 'KR'}</span>
          </button>

          <button 
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-jd-primary to-jd-accent text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-shadow"
          >
            {t('nav.contact')}
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={toggleLanguage}
            className="text-white text-sm font-bold bg-white/10 px-3 py-1 rounded"
          >
            {language === 'ko' ? 'EN' : 'KR'}
          </button>
          <button 
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-jd-surface border-b border-white/10"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-lg font-medium ${
                    activeSection === item.id ? 'text-jd-accent' : 'text-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                  onClick={() => scrollToSection('contact')}
                  className="text-left text-lg font-medium text-jd-accent"
                >
                  {t('nav.contact')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;