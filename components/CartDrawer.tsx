
import React from 'react';
import { CartItem, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  language: Language;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, language }) => {
  const t = TRANSLATIONS[language].cart;
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-lg w-full bg-white shadow-2xl flex flex-col transform transition-transform duration-700 translate-x-0">
        <div className="flex items-center justify-between p-12 border-b border-stone-50">
          <div>
            <h2 className="text-3xl font-serif tracking-widest uppercase text-stone-900">{t.title}</h2>
          </div>
          <button onClick={onClose} className="text-stone-300 hover:text-stone-900 transition-colors">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-stone-300 space-y-8 text-center">
              <p className="text-[10px] tracking-[0.5em] uppercase">{t.empty}</p>
              <button onClick={onClose} className="text-[10px] border-b border-stone-300 pb-1">{t.return}</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-8 group">
                <div className="w-32 h-44 flex-shrink-0 overflow-hidden bg-stone-50">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-serif tracking-widest text-stone-800 uppercase">{item.name}</h3>
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <span className="text-lg font-serif text-stone-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-12 bg-stone-50 space-y-8">
          <div className="flex justify-between items-center text-stone-900 pt-6 border-t border-stone-200">
            <span className="text-xs uppercase tracking-[0.6em] font-bold">{t.total}</span>
            <span className="text-4xl font-serif">${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-stone-900 text-white py-6 text-[10px] uppercase tracking-[0.6em] font-bold">
            {t.checkout}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
