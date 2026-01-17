
import React, { useState, useRef } from 'react';
import { PRODUCTS } from '../constants';
import { Product, Language } from '../types';
import { tryOnProduct } from '../services/geminiService';

interface VirtualTryOnProps {
  language: Language;
}

const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ language }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = {
    ru: {
      tag: 'Виртуальное Ателье',
      title: 'Мастерство Примерки',
      desc: 'Ощутите безупречность силуэта, используя нашу уникальную систему виртуальной примерки на базе искусственного интеллекта.',
      selection: 'Выбор Модели',
      details: "Детали Изделия",
      upload: 'Загрузите Ваш Портрет',
      start: 'Начать примерку',
      redo: 'Попробовать снова',
      add: 'Добавить в коллекцию',
      expert: 'Для наилучшего результата используйте фото в полный рост при дневном свете.'
    },
    en: {
      tag: 'Virtual Tailoring',
      title: 'Fitting Mastery',
      desc: 'Experience the perfection of the silhouette using our unique AI-powered virtual try-on system.',
      selection: 'Model Selection',
      details: "Item Details",
      upload: 'Upload Your Portrait',
      start: 'Begin Try-On',
      redo: 'Try Again',
      add: 'Add to Collection',
      expert: 'For the best result, use a full-height photo in daylight with a plain background.'
    }
  }[language];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImage(reader.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryOn = async () => {
    if (!userImage || !selectedProduct) return;
    setIsProcessing(true);
    try {
      const base64Data = userImage.split(',')[1];
      const result = await tryOnProduct(base64Data, selectedProduct, language);
      setResultImage(result);
    } catch (error) {
      alert("Error processing try-on. Please try a different photo.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-24">
      <div className="text-center mb-32 space-y-6">
        <span className="text-amber-600 text-[9px] uppercase tracking-[0.8em]">{t.tag}</span>
        <h2 className="text-6xl md:text-8xl font-serif text-stone-900">{t.title}</h2>
        <p className="text-stone-400 max-w-xl mx-auto font-light leading-relaxed">{t.desc}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-stretch">
        <div className="lg:col-span-3 space-y-12">
          <h3 className="text-xs uppercase tracking-[0.4em] font-bold border-b border-stone-100 pb-4">{t.selection}</h3>
          <div className="grid grid-cols-2 gap-4 h-[600px] overflow-y-auto pr-4 custom-scrollbar">
            {PRODUCTS.map(product => (
              <div 
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className={`relative cursor-pointer transition-all ${selectedProduct?.id === product.id ? 'ring-2 ring-amber-600 ring-offset-4' : 'opacity-60'}`}
              >
                <img src={product.image} className="w-full aspect-[3/4] object-cover" alt={product.name[language]} />
                <p className="absolute bottom-2 left-2 text-[8px] text-white font-bold truncate">{product.name[language]}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
           <div className="relative aspect-[3/4] bg-stone-100 shadow-2xl overflow-hidden">
              {isProcessing && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/60 backdrop-blur-md">
                   <div className="w-20 h-20 border-t-2 border-amber-600 rounded-full animate-spin mb-8" />
                </div>
              )}
              {resultImage ? (
                <img src={resultImage} className="w-full h-full object-cover" alt="Result" />
              ) : userImage ? (
                <img src={userImage} className="w-full h-full object-cover" alt="User" />
              ) : (
                <div onClick={() => fileInputRef.current?.click()} className="w-full h-full flex flex-col items-center justify-center cursor-pointer border-4 border-dashed border-stone-200 m-4 rounded-xl">
                   <p className="text-[10px] uppercase tracking-[0.5em] text-stone-400">{t.upload}</p>
                </div>
              )}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-10">
                 <button onClick={() => fileInputRef.current?.click()} className="bg-white/90 p-4 rounded-full shadow-xl">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
                 </button>
                 {userImage && !resultImage && (
                   <button onClick={handleTryOn} className="bg-amber-600 text-white px-12 py-4 rounded-full text-[10px] uppercase font-bold">{t.start}</button>
                 )}
                 {resultImage && (
                    <button onClick={() => setResultImage(null)} className="bg-white text-stone-900 px-12 py-4 rounded-full text-[10px] uppercase font-bold">{t.redo}</button>
                 )}
              </div>
           </div>
           <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
        </div>

        <div className="lg:col-span-3 space-y-12">
           <h3 className="text-xs uppercase tracking-[0.4em] font-bold border-b border-stone-100 pb-4">{t.details}</h3>
           {selectedProduct && (
             <div className="space-y-6">
                <h4 className="text-3xl font-serif">{selectedProduct.name[language]}</h4>
                <p className="text-stone-500 italic text-sm">{selectedProduct.description[language]}</p>
                <p className="text-3xl font-serif text-stone-900">${selectedProduct.price}</p>
                {resultImage && (
                  <button className="w-full bg-stone-900 text-white py-5 text-[10px] uppercase font-bold mt-8">{t.add}</button>
                )}
             </div>
           )}
           <div className="bg-white p-8 border border-stone-50 text-[10px] text-stone-400 leading-relaxed italic">{t.expert}</div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTryOn;
