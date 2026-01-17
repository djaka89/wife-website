import React, { useState, useEffect } from 'react';
import { Page, Language } from '../types';
import { NAV_LINKS, TRANSLATIONS } from '../constants';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  cartCount: number;
  toggleCart: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentPage, 
  setCurrentPage, 
  cartCount, 
  toggleCart, 
  language, 
  setLanguage 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  const t = TRANSLATIONS[language].nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-stone-100 py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center">
          
          {/* Desktop Nav Left */}
          <div className="hidden md:flex space-x-10 items-center flex-1">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id as Page)}
                className={`text-[9px] tracking-[0.3em] uppercase transition-all soft-hover ${
                  currentPage === link.id ? 'text-amber-600 font-medium' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {t[link.id as keyof typeof t]}
              </button>
            ))}
          </div>

          {/* Logo Center */}
          <div className="flex-shrink-0 cursor-pointer text-center flex-1" onClick={() => setCurrentPage('home')}>
            <h1 className="text-3xl md:text-5xl font-serif tracking-[0.4em] luxury-gold-text">BIKA</h1>
            <p className="text-[7px] tracking-[0.5em] uppercase text-stone-400 mt-1 hidden md:block">
              {language === 'ru' ? 'Дом Премиальной Моды' : 'Premium Modest Fashion House'}
            </p>
          </div>
          
          {/* Desktop Nav Right */}
          <div className="hidden md:flex space-x-10 items-center justify-end flex-1">
            {/* Language Switcher */}
            <div className="flex items-center space-x-3 mr-6 border-r border-stone-100 pr-6">
              <button 
                onClick={() => setLanguage('ru')}
                className={`text-[9px] tracking-widest transition-colors ${language === 'ru' ? 'text-amber-600 font-bold' : 'text-stone-300 hover:text-stone-600'}`}
              >RU</button>
              <span className="text-stone-200 text-[8px]">/</span>
              <button 
                onClick={() => setLanguage('en')}
                className={`text-[9px] tracking-widest transition-colors ${language === 'en' ? 'text-amber-600 font-bold' : 'text-stone-300 hover:text-stone-600'}`}
              >EN</button>
            </div>

            {NAV_LINKS.slice(3).map((link) => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id as Page)}
                className={`text-[9px] tracking-[0.3em] uppercase transition-all soft-hover ${
                  currentPage === link.id ? 'text-amber-600 font-medium' : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {t[link.id as keyof typeof t]}
              </button>
            ))}
            
            <button onClick={toggleCart} className="relative p-2 group">
              <svg className="w-5 h-5 text-stone-800 group-hover:text-amber-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[7px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile UI */}
          <div className="md:hidden flex items-center space-x-4">
             <button onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')} className="text-[10px] font-bold text-stone-900 border border-stone-200 px-2 py-1 rounded">
                {language.toUpperCase()}
             </button>
             <button onClick={toggleCart} className="relative p-2">
                <svg className="w-6 h-6 text-stone-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;