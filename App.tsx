
import React, { useState, useEffect } from 'react';
import { Product, CartItem, Page, Language } from './types';
import { PRODUCTS, REVIEWS, TRANSLATIONS } from './constants';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import AIStylist from './components/AIStylist';
import CartDrawer from './components/CartDrawer';
import VirtualTryOn from './components/VirtualTryOn';
import StoreMap from './components/StoreMap';
import BoutiqueReservation from './components/BoutiqueReservation';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>('ru');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);

  // Periodic pulse effect for luxury elements
  useEffect(() => {
    const interval = setInterval(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 1400); // Duration of the pulse animation
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = TRANSLATIONS[language];

  const addToCart = (product: Product, color: string) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedColor === color);
      if (existing) {
        return prev.map(item => (item.id === product.id && item.selectedColor === color) 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { 
        ...product, 
        name: product.name[language],
        description: product.description[language],
        quantity: 1, 
        selectedColor: color 
      } as CartItem];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const categories = Object.entries(t.shop.categories).map(([id, label]) => ({ id, label }));

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        const titleParts = t.hero.title.split(' ');
        const firstWord = titleParts[0];
        const restOfTitle = titleParts.slice(1).join(' ');
        const hs = t.heritage_sections;

        return (
          <div className="space-y-0 animate-fade-in bg-white">
            {/* Cinematic Hero */}
            <section className="relative h-screen overflow-hidden flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2400&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover animate-subtle-zoom grayscale-[10%]"
                alt="BIKA Hero"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="relative z-10 text-center px-6 max-w-5xl">
                <span className="text-white/80 text-[10px] uppercase tracking-[1em] mb-8 block">{t.hero.subtitle}</span>
                <h2 className={`text-5xl md:text-9xl font-serif text-white mb-10 leading-none pulse-lux ${isPulsing ? 'is-pulsing' : ''}`}>
                  {firstWord} <br/> <span className="italic font-light">{restOfTitle}</span>
                </h2>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  <button 
                    onClick={() => setCurrentPage('shop')}
                    className="group relative text-white text-[10px] uppercase tracking-[0.4em] px-12 py-5 border border-white/30 backdrop-blur-sm overflow-hidden transition-all duration-700 hover:border-white"
                  >
                    <span className="relative z-10">{t.hero.shopBtn}</span>
                  </button>
                  <button 
                    onClick={() => setCurrentPage('tryon')}
                    className="text-white/60 hover:text-white text-[10px] uppercase tracking-[0.4em] transition-all flex items-center gap-4"
                  >
                    {t.hero.tryBtn} <span className="w-12 h-[1px] bg-white/30" />
                  </button>
                </div>
              </div>
            </section>

            {/* COMPACT TWO-COLUMN GRID SECTIONS — FULLY POPULATED */}
            
            {/* SECTION 1: Art of Silk (Densely Packed) */}
            <section className="bg-white py-12 md:py-20 border-b border-stone-50">
               <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                  <div className="relative overflow-hidden aspect-[4/3] max-h-[400px] border border-stone-100">
                     <img src={hs.silk.img1} className="w-full h-full object-cover grayscale-[10%]" alt="Silk 1" />
                  </div>
                  <div className="relative overflow-hidden aspect-[4/3] max-h-[400px] border border-stone-100 bg-stone-50">
                     <img src={hs.silk.img2} className="w-full h-full object-cover grayscale-[10%] opacity-80" alt="Silk 2" />
                     <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
                        <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-white mb-2">{hs.silk.title}</span>
                        <p className="text-xs md:text-sm font-serif italic text-white/90 max-w-[280px] leading-relaxed">
                          {hs.silk.desc}
                        </p>
                     </div>
                  </div>
               </div>
            </section>

            {/* SECTION 2: Mastery of Details (Populated with Second Image) */}
            <section className="bg-[#F9F8F3] py-12 md:py-20">
               <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                  <div className="md:col-span-5 relative overflow-hidden aspect-[4/5] max-h-[450px] border border-stone-100">
                     <img src={hs.details.img1} className="w-full h-full object-cover grayscale-[5%]" alt="Mastery of Details 1" />
                  </div>
                  <div className="md:col-span-7 flex flex-col justify-between gap-8">
                     <div className="flex flex-col justify-center space-y-4 flex-1">
                        <span className="text-amber-600 text-[10px] uppercase tracking-[0.6em] font-bold">{hs.details.title}</span>
                        <h3 className="text-3xl md:text-4xl font-serif text-stone-900 leading-tight">
                           {language === 'ru' ? <>Искусство <span className="italic text-stone-300">Совершенства</span></> : <>The Art of <span className="italic text-stone-300">Perfection</span></>}
                        </h3>
                        <p className="text-sm md:text-base font-serif italic text-stone-600 leading-relaxed">
                           {hs.details.desc}
                        </p>
                     </div>
                     <div className="h-[180px] relative overflow-hidden border border-stone-200 shadow-sm">
                        <img src={hs.details.img2} className="w-full h-full object-cover grayscale" alt="Mastery of Details 2" />
                        <div className="absolute inset-0 bg-stone-900/10" />
                     </div>
                  </div>
               </div>
            </section>

            {/* SECTION 3: Elegant Silhouette (Compact Balanced) */}
            <section className="bg-white py-12 md:py-20">
               <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                  <div className="md:col-span-6 relative overflow-hidden aspect-[3/4] max-h-[400px] border border-stone-100">
                     <img src={hs.silhouette.img1} className="w-full h-full object-cover grayscale-[10%]" alt="Silhouette 1" />
                  </div>
                  <div className="md:col-span-6 relative overflow-hidden aspect-[3/4] max-h-[400px] border border-stone-100">
                     <img src={hs.silhouette.img2} className="w-full h-full object-cover grayscale-[10%]" alt="Silhouette 2" />
                     <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md p-6 border-t border-stone-100">
                        <span className="text-[9px] uppercase tracking-[0.4em] font-bold block mb-1 text-stone-900">{hs.silhouette.title}</span>
                        <p className="text-[10px] font-serif italic text-stone-500 uppercase tracking-widest leading-relaxed">
                          {hs.silhouette.desc}
                        </p>
                     </div>
                  </div>
               </div>
            </section>

            {/* Bottom Reservation Block - Rich & Complete */}
            <div className="bg-white border-t border-stone-100">
              <BoutiqueReservation language={language} />
            </div>
          </div>
        );

      case 'shop':
        const filteredProducts = PRODUCTS.filter(p => activeCategory === 'All' || p.category === activeCategory);
        return (
          <div className="pt-24 min-h-screen bg-white">
            <div className="relative h-[60vh] overflow-hidden flex items-center justify-center mb-24">
               <img 
                 src={activeCategory === 'Abaya' ? "https://images.unsplash.com/photo-1574015974293-817f0efebb1b?q=80&w=2400" : "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2400"} 
                 className="absolute inset-0 w-full h-full object-cover grayscale-[30%] opacity-80" 
                 alt="Collection Header"
               />
               <div className="absolute inset-0 bg-stone-900/40" />
               <div className="relative z-10 text-center text-white px-6">
                  <span className="text-[10px] uppercase tracking-[1em] mb-4 block">{t.shop.subtitle}</span>
                  <h2 className="text-6xl md:text-8xl font-serif mb-8 italic">
                    {activeCategory === 'All' ? t.shop.title : t.shop.categories[activeCategory as keyof typeof t.shop.categories]}
                  </h2>
               </div>
            </div>

            <div className="max-w-[1600px] mx-auto px-6 pb-40">
              <div className="flex flex-col items-center mb-32">
                <div className="flex flex-wrap justify-center gap-12 border-y border-stone-100 py-8 w-full max-w-5xl">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`text-[9px] uppercase tracking-[0.4em] transition-all relative soft-hover ${
                        activeCategory === cat.id ? 'text-stone-900 font-bold' : 'text-stone-400 hover:text-stone-900'
                      }`}
                    >
                      {cat.label}
                      {activeCategory === cat.id && <div className="absolute -bottom-9 left-0 w-full h-[1px] bg-stone-900" />}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-24">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} language={language} />
                ))}
              </div>
            </div>
          </div>
        );

      case 'tryon':
        return <div className="pt-32 min-h-screen bg-stone-50"><VirtualTryOn language={language} /></div>;
      
      case 'reviews':
        return (
          <div className="max-w-7xl mx-auto px-4 py-40">
            <h2 className="text-6xl font-serif text-center mb-16">{t.nav.reviews}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {REVIEWS.map(r => (
                <div key={r.id} className="bg-white p-12 border border-stone-100 italic text-stone-600 font-serif text-xl">
                  <div className="text-amber-500 mb-6 text-sm tracking-widest">★★★★★</div>
                  <p className="mb-8">"{r.content[language]}"</p>
                  <div className="text-[9px] uppercase tracking-[0.5em] font-bold text-stone-900">{r.author} • {r.location}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contacts':
        const ct = t.contacts_page;
        return (
          <div className="pt-40 min-h-screen bg-white animate-fade-in">
             <div className="max-w-[1600px] mx-auto px-6">
                <div className="text-center space-y-8 mb-24">
                  <span className="text-amber-600 text-[10px] uppercase tracking-[0.6em] font-medium block">Maison BIKA</span>
                  <h2 className="text-7xl md:text-9xl font-serif tracking-tight">{ct.title}</h2>
                  <p className="text-stone-400 font-light max-w-2xl mx-auto leading-relaxed text-lg">{ct.subtitle}</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-24 items-start pb-40 border-b border-stone-100">
                  {/* Left: Location & Visual */}
                  <div className="space-y-12">
                    <div className="aspect-[16/9] overflow-hidden bg-stone-100">
                      <img src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=1200" className="w-full h-full object-cover grayscale" alt="Brooklyn Atelier" />
                    </div>
                    <div className="space-y-6">
                      <h4 className="text-xs uppercase tracking-[0.4em] font-bold text-stone-900">{ct.location}</h4>
                      <p className="text-3xl font-serif text-stone-700 italic">{ct.address}</p>
                      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ct.address)}`} target="_blank" className="inline-block text-[10px] uppercase tracking-[0.5em] text-amber-600 font-bold border-b border-amber-600 pb-2 hover:border-stone-900 hover:text-stone-900 transition-all">
                        {language === 'ru' ? 'Смотреть на картах' : 'View on Google Maps'}
                      </a>
                    </div>
                  </div>

                  {/* Right: Channels */}
                  <div className="space-y-16">
                    <div className="grid sm:grid-cols-2 gap-16">
                      <div className="space-y-6">
                        <h4 className="text-xs uppercase tracking-[0.4em] font-bold text-stone-900">{ct.phone}</h4>
                        <div className="space-y-2">
                           <p className="text-xl font-serif italic text-stone-600">NYC: {ct.nyc_phone}</p>
                           <p className="text-xl font-serif italic text-stone-600">DXB: {ct.dubai_phone}</p>
                        </div>
                      </div>
                      <div className="space-y-6">
                        <h4 className="text-xs uppercase tracking-[0.4em] font-bold text-stone-900">{ct.email}</h4>
                        <p className="text-xl font-serif italic text-stone-600 underline underline-offset-8 decoration-stone-200 hover:decoration-amber-600 transition-all">{ct.general_email}</p>
                      </div>
                    </div>

                    <div className="space-y-8 bg-stone-50 p-12">
                      <h4 className="text-xs uppercase tracking-[0.4em] font-bold text-stone-900">Direct Message</h4>
                      <div className="flex flex-col sm:flex-row gap-8">
                         <a href="#" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold hover:text-amber-600 transition-colors">
                            <span className="w-10 h-10 border border-stone-200 rounded-full flex items-center justify-center group-hover:border-amber-600 transition-all">
                               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                            </span>
                            {ct.whatsapp}
                         </a>
                         <a href="#" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold hover:text-amber-600 transition-colors">
                            <span className="w-10 h-10 border border-stone-200 rounded-full flex items-center justify-center group-hover:border-amber-600 transition-all">
                               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                            </span>
                            Instagram
                         </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="py-24 text-center">
                  <p className="text-[10px] uppercase tracking-[0.6em] text-stone-300">
                    Maison BIKA — {language === 'ru' ? 'Скромная роскошь для каждой женщины.' : 'Modest luxury for every woman.'}
                  </p>
                </div>
             </div>
          </div>
        );
      
      case 'about':
        return (
          <div className="pt-32 pb-40 max-w-7xl mx-auto px-6 space-y-32">
             <div className="grid md:grid-cols-2 gap-24 items-center">
                <img src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=1200" className="w-full aspect-[4/5] object-cover grayscale shadow-2xl" alt="Atelier" />
                <div className="space-y-12">
                   <h2 className="text-6xl font-serif">Maison BIKA</h2>
                   <p className="text-xl font-light text-stone-500 leading-relaxed italic">
                      {language === 'ru' ? '"Скромность — это истинная форма роскоши."' : '"Modesty is the truest form of luxury."'}
                   </p>
                   <p className="text-stone-600 leading-loose">
                      {language === 'ru' 
                        ? 'Мы сочетаем вековые традиции Востока с современными технологиями. Каждое изделие BIKA — это история о достоинстве и красоте.' 
                        : 'We combine the centuries-old traditions of the East with modern technology. Every BIKA piece is a story of dignity and beauty.'}
                   </p>
                </div>
             </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F3]">
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)}
        toggleCart={() => setIsCartOpen(true)}
        language={language}
        setLanguage={setLanguage}
      />
      
      <main className="flex-1">
        {renderContent()}
      </main>

      <footer className="bg-white py-32 border-t border-stone-50 text-center">
         <h2 className={`text-4xl font-serif tracking-[0.3em] luxury-gold-text mb-8 pulse-lux ${isPulsing ? 'is-pulsing' : ''}`}>BIKA</h2>
         <p className="text-[10px] text-stone-300 uppercase tracking-[0.6em]">
           {language === 'ru' ? '© 2024 Дом Высокой Моды BIKA' : '© 2024 BIKA Fashion House'}
         </p>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        language={language}
      />

      {/* Concierge Widget — Direct Message */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-10 right-10 z-[80] w-16 h-16 bg-stone-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {isChatOpen && (
        <div className="fixed inset-0 z-[150] flex items-end justify-end p-0 md:p-10 pointer-events-none">
          <div className="bg-white w-full md:w-[450px] h-full md:h-[750px] shadow-2xl rounded-t-3xl md:rounded-3xl flex flex-col pointer-events-auto border border-stone-100 overflow-hidden">
            <div className="bg-stone-900 p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-lg font-serif tracking-widest">Concierge BIKA</h3>
                <p className="text-[8px] text-stone-400 uppercase tracking-[0.4em]">{language === 'ru' ? 'Персональный стилист' : 'Personal Style Advisor'}</p>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-stone-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
               <AIStylist language={language} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
